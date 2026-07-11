import { callOpenAiCompatibleChat, ProviderError, type ChatMessage } from "./openaiCompatible.js";

const DEEPSEEK_BASE_URL = "https://api.deepseek.com/v1";

export function generateWithDeepSeek(params: {
  apiKey?: string;
  model: string;
  messages: ChatMessage[];
}): Promise<string> {
  if (!params.apiKey?.trim()) {
    throw new ProviderError("Для DeepSeek нужен API-ключ", 400);
  }
  return callOpenAiCompatibleChat({
    baseUrl: DEEPSEEK_BASE_URL,
    apiKey: params.apiKey,
    model: params.model || "deepseek-chat",
    messages: params.messages,
  });
}
