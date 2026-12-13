export interface GeminiImageRequest {
  prompt: string;
  model?: string;
  aspectRatio?: string;
  size?: string;
  n?: number;
  responseFormat?: "b64_json" | "url";
  endpoint?: string;
  signal?: AbortSignal;
}

export interface GeminiImageItem {
  b64Json?: string;
  url?: string;
  mimeType: string;
}

export interface GeminiImageResponse {
  model: string;
  images: GeminiImageItem[];
  raw: unknown;
}

export const geminiApiBaseUrl = "https://neuravibemmo.dpdns.org";
const defaultEndpoint = `${geminiApiBaseUrl}/api/gemini2api/generate-image`;
const defaultModel = "gemini-flash";
const defaultAspectRatio = "9:16";
const defaultSize = "1K";

/**
 * Gọi API tạo ảnh Gemini bên thứ 3 và chuẩn hóa danh sách ảnh trả về.
 */
export async function generateGeminiImage(options: GeminiImageRequest): Promise<GeminiImageResponse> {
  const prompt = options.prompt.trim();
  if (!prompt) throw new Error("Prompt tạo ảnh không được để trống");

  const model = options.model?.trim() || defaultModel;
  const endpoint = options.endpoint?.trim() || defaultEndpoint;
  const responseFormat = options.responseFormat ?? "b64_json";

  const payload = {
    model,
    prompt,
    aspect_ratio: options.aspectRatio?.trim() || defaultAspectRatio,
    size: options.size?.trim() || defaultSize,
    n: options.n ?? 1,
    response_format: responseFormat,
  };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: options.signal,
  });

  const rawText = await response.text();
  let parsed: unknown = null;
  if (rawText) {
    try {
      parsed = JSON.parse(rawText);
    } catch {
      if (!response.ok) throw new Error(`API tạo ảnh lỗi (HTTP ${response.status}): ${rawText.slice(0, 200)}`);
      throw new Error("Phản hồi từ API tạo ảnh không phải JSON hợp lệ");
    }
  }

  if (!response.ok) {
    const message = typeof (parsed as { message?: unknown; error?: { message?: unknown } } | null)?.error?.message === "string"
      ? (parsed as { error: { message: string } }).error.message
      : typeof (parsed as { message?: unknown } | null)?.message === "string"
        ? (parsed as { message: string }).message
        : `HTTP ${response.status}`;
    throw new Error(`API tạo ảnh thất bại: ${message}`);
  }

  const dataList = Array.isArray((parsed as { data?: unknown } | null)?.data)
    ? (parsed as { data: Array<{ b64_json?: unknown; url?: unknown; mime_type?: unknown }> }).data
    : [];

  const images: GeminiImageItem[] = dataList
    .map((item): GeminiImageItem | null => {
      const b64Json = typeof item.b64_json === "string" ? item.b64_json : undefined;
      const url = typeof item.url === "string" ? item.url : undefined;
      if (!b64Json && !url) return null;
      const mimeType = typeof item.mime_type === "string" && item.mime_type.trim() ? item.mime_type : "image/png";
      return { b64Json, url, mimeType };
    })
    .filter((item): item is GeminiImageItem => item !== null);

  if (!images.length) throw new Error("API tạo ảnh không trả về dữ liệu hình ảnh nào");

  return { model, images, raw: parsed };
}
