import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { mkdir, readFile, stat, writeAtomic } from "@toonflow/file";
import conf from "@/utils/conf";

const coverIdPattern = /^[a-f0-9]{32}$/;
const maxCoverBytes = 20 * 1024 * 1024;
const maxSourceEntries = 2000;
const maxThumbnailWidth = 960;
const jpegQuality = 82;
const fetchTimeoutMs = 30000;

interface CachedCover {
  filePath: string;
  contentType: string;
}

const sourceUrls = new Map<string, string>();
const inFlight = new Map<string, Promise<CachedCover>>();

function getCacheDirectory() {
  return resolve(dirname(conf.path), "cache", "exploreCovers");
}

function stableCoverId(rawUrl: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
  return createHash("sha256").update(`${parsed.origin}${parsed.pathname}`).digest("hex").slice(0, 32);
}

export function registerExploreCoverUrl(rawUrl: string): string {
  if (!rawUrl) return rawUrl;
  const id = stableCoverId(rawUrl);
  if (!id) return rawUrl;
  // ACT: 进程内映射按插入顺序淘汰最旧项，防止长期运行内存无限增长；磁盘缓存按稳定路径哈希独立生效。
  if (sourceUrls.has(id)) sourceUrls.delete(id);
  sourceUrls.set(id, rawUrl);
  if (sourceUrls.size > maxSourceEntries) {
    const oldest = sourceUrls.keys().next().value;
    if (oldest) sourceUrls.delete(oldest);
  }
  return `/api/channel/community/exploreCover?id=${id}`;
}

async function fileExists(path: string): Promise<boolean> {
  try {
    return (await stat(path)).isFile();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return false;
    throw error;
  }
}

async function readDiskCache(id: string): Promise<CachedCover | null> {
  const dir = getCacheDirectory();
  const jpgPath = resolve(dir, `${id}.jpg`);
  if (await fileExists(jpgPath)) return { filePath: jpgPath, contentType: "image/jpeg" };
  const rawPath = resolve(dir, `${id}.raw`);
  const metaPath = resolve(dir, `${id}.type`);
  if (await fileExists(rawPath) && await fileExists(metaPath)) {
    const contentType = (await readFile(metaPath, "utf8")).trim();
    if (contentType.startsWith("image/")) return { filePath: rawPath, contentType };
  }
  return null;
}

async function compressToJpeg(bytes: Uint8Array): Promise<Uint8Array | null> {
  try {
    const { PhotonImage, SamplingFilter, resize } = await import("@silvia-odwyer/photon-node");
    const decoded = PhotonImage.new_from_byteslice(bytes);
    try {
      const width = decoded.get_width();
      const height = decoded.get_height();
      if (!width || !height) return null;
      if (width > maxThumbnailWidth) {
        const targetHeight = Math.max(1, Math.round((height * maxThumbnailWidth) / width));
        const resized = resize(decoded, maxThumbnailWidth, targetHeight, SamplingFilter.Lanczos3);
        try {
          return resized.get_bytes_jpeg(jpegQuality);
        } finally {
          resized.free();
        }
      }
      return decoded.get_bytes_jpeg(jpegQuality);
    } finally {
      decoded.free();
    }
  } catch {
    return null;
  }
}

async function downloadAndCache(id: string, sourceUrl: string): Promise<CachedCover> {
  const response = await fetch(sourceUrl, {
    redirect: "follow",
    signal: AbortSignal.timeout(fetchTimeoutMs),
  });
  if (!response.ok) throw Object.assign(new Error(`封面加载失败（HTTP ${response.status}）`), { status: 502 });
  const contentType = (response.headers.get("content-type") ?? "").split(";")[0]!.trim().toLowerCase();
  if (!contentType.startsWith("image/")) throw Object.assign(new Error("封面响应不是有效图片"), { status: 502 });
  const declaredLength = Number(response.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > maxCoverBytes) {
    throw Object.assign(new Error("封面图片超过大小限制"), { status: 502 });
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (!bytes.byteLength || bytes.byteLength > maxCoverBytes) {
    throw Object.assign(new Error("封面图片大小无效"), { status: 502 });
  }

  const dir = getCacheDirectory();
  await mkdir(dir, { recursive: true });
  const compressed = await compressToJpeg(bytes);
  if (compressed && compressed.byteLength > 0) {
    const jpgPath = resolve(dir, `${id}.jpg`);
    await writeAtomic(jpgPath, compressed);
    return { filePath: jpgPath, contentType: "image/jpeg" };
  }

  const rawPath = resolve(dir, `${id}.raw`);
  const metaPath = resolve(dir, `${id}.type`);
  await writeAtomic(rawPath, bytes);
  await writeAtomic(metaPath, contentType);
  return { filePath: rawPath, contentType };
}

export async function getExploreCover(id: string): Promise<CachedCover> {
  if (!coverIdPattern.test(id)) throw Object.assign(new Error("封面标识无效"), { status: 400 });
  const cached = await readDiskCache(id);
  if (cached) return cached;

  const existing = inFlight.get(id);
  if (existing) return existing;

  const sourceUrl = sourceUrls.get(id);
  if (!sourceUrl) throw Object.assign(new Error("封面不存在或已过期，请刷新列表"), { status: 404 });

  const task = downloadAndCache(id, sourceUrl).finally(() => {
    inFlight.delete(id);
  });
  inFlight.set(id, task);
  return task;
}
