export interface ChatMessage {
  role: "system" | "user";
  content: string;
}

export interface OpenAiCompatibleRequest {
  baseUrl: string;
  apiKey?: string;
  model: string;
  messages: ChatMessage[];
  timeoutMs?: number;
}

export class ProviderError extends Error {
  constructor(
    message: string,
    public status: number = 502,
  ) {
    super(message);
  }
}

export async function callOpenAiCompatibleChat({
  baseUrl,
  apiKey,
  model,
  messages,
  timeoutMs = 60_000,
}: OpenAiCompatibleRequest): Promise<string> {
  const url = `${baseUrl.replace(/\/+$/, "")}/chat/completions`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(apiKey ? { Authorization: `Bearer ${apiKey}` } : {}),
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.2,
        stream: false,
      }),
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new ProviderError(`Провайдер не ответил за ${timeoutMs}ms (${url})`, 504);
    }
    throw new ProviderError(
      `Не удалось подключиться к ${url}: ${err instanceof Error ? err.message : String(err)}`,
      502,
    );
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new ProviderError(`Провайдер вернул ${response.status}: ${body.slice(0, 500)}`, 502);
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new ProviderError("Провайдер вернул пустой ответ", 502);
  }
  return content;
}
