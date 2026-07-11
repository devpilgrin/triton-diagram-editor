import { callOpenAiCompatibleChat, type ChatMessage } from "./openaiCompatible.js";

const DEFAULT_BASE_URL = "http://localhost:1234/v1";

export function generateWithLmStudio(params: {
  baseUrl?: string;
  model: string;
  messages: ChatMessage[];
}): Promise<string> {
  return callOpenAiCompatibleChat({
    baseUrl: params.baseUrl?.trim() || DEFAULT_BASE_URL,
    model: params.model,
    messages: params.messages,
  });
}
