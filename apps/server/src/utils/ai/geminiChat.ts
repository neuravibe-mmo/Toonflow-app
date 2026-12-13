import { geminiApiBaseUrl } from "@/utils/media/geminiImage";

const defaultEndpoint = `${geminiApiBaseUrl}/api/gemini2api/chat`;
const defaultModel = "gemini-2.5-flash";

export interface GeminiChatFile {
  name: string;
  content: string;
}

export interface GeminiChatRequest {
  prompt: string;
  model?: string;
  images?: string[];
  files?: GeminiChatFile[];
  endpoint?: string;
  signal?: AbortSignal;
}

export interface GeminiChatResponse {
  model: string;
  text: string;
  raw: unknown;
}

function extractChatText(data: unknown): string {
  if (typeof data === "string") {
    return data;
  }
  if (!data || typeof data !== "object") {
    return "";
  }

  const record = data as Record<string, unknown>;
  for (const key of ["text", "content", "reply", "message"]) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) {
      return value;
    }
  }

  const choices = record.choices;
  if (Array.isArray(choices) && choices.length > 0) {
    const first = choices[0] as Record<string, unknown> | undefined;
    const message = first?.message as Record<string, unknown> | undefined;
    if (typeof message?.content === "string") {
      return message.content;
    }
  }

  const candidates = record.candidates;
  if (Array.isArray(candidates) && candidates.length > 0) {
    const first = candidates[0] as Record<string, unknown> | undefined;
    const content = first?.content as Record<string, unknown> | undefined;
    const parts = content?.parts;
    if (Array.isArray(parts) && parts.length > 0) {
      const part = parts[0] as Record<string, unknown> | undefined;
      if (typeof part?.text === "string") {
        return part.text;
      }
    }
  }

  return "";
}

/** Gọi API chat Gemini của bên thứ ba với prompt, ảnh base64 và file đính kèm. */
export async function generateGeminiChat(options: GeminiChatRequest): Promise<GeminiChatResponse> {
  const endpoint = options.endpoint || defaultEndpoint;
  const model = options.model || defaultModel;

  const payload: Record<string, unknown> = {
    prompt: options.prompt,
    model,
  };

  if (options.images && options.images.length > 0) {
    payload.images = options.images;
  }
  if (options.files && options.files.length > 0) {
    payload.files = options.files;
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: options.signal,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(`Gemini chat API failed (${response.status}): ${errorText || response.statusText}`);
  }

  const raw = await response.json();
  return {
    model,
    text: extractChatText(raw),
    raw,
  };
}
