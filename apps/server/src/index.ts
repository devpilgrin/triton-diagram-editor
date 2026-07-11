import express from "express";
import cors from "cors";
import { SYSTEM_PROMPT, buildUserPrompt, extractMermaidCode } from "./prompt.js";
import { generateWithLmStudio } from "./providers/lmstudio.js";
import { generateWithDeepSeek } from "./providers/deepseek.js";
import { ProviderError } from "./providers/openaiCompatible.js";

const PORT = Number(process.env.PORT) || 8787;

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

interface GenerateBody {
  provider: "lmstudio" | "deepseek";
  prompt: string;
  model?: string;
  baseUrl?: string;
  apiKey?: string;
  currentDiagram?: string;
}

app.post("/api/generate", async (req, res) => {
  const body = req.body as Partial<GenerateBody>;

  if (!body.provider || (body.provider !== "lmstudio" && body.provider !== "deepseek")) {
    res.status(400).json({ error: "Поле provider должно быть 'lmstudio' или 'deepseek'" });
    return;
  }
  if (!body.prompt?.trim()) {
    res.status(400).json({ error: "Поле prompt обязательно" });
    return;
  }

  const messages = [
    { role: "system" as const, content: SYSTEM_PROMPT },
    { role: "user" as const, content: buildUserPrompt(body.prompt, body.currentDiagram) },
  ];

  try {
    const raw =
      body.provider === "lmstudio"
        ? await generateWithLmStudio({
            baseUrl: body.baseUrl,
            model: body.model || "local-model",
            messages,
          })
        : await generateWithDeepSeek({
            apiKey: body.apiKey,
            model: body.model || "deepseek-chat",
            messages,
          });

    const text = extractMermaidCode(raw);
    res.json({ text });
  } catch (err) {
    if (err instanceof ProviderError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    res.status(500).json({ error: err instanceof Error ? err.message : "Неизвестная ошибка" });
  }
});

app.listen(PORT, () => {
  console.log(`Triton server listening on http://localhost:${PORT}`);
});
