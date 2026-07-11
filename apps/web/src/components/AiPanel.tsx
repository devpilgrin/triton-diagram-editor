import { useState } from "react";
import { useAiStore } from "../store/useAiStore";
import { AiSettingsModal } from "./AiSettingsModal";

export function AiPanel() {
  const panelOpen = useAiStore((s) => s.panelOpen);
  const prompt = useAiStore((s) => s.prompt);
  const isGenerating = useAiStore((s) => s.isGenerating);
  const error = useAiStore((s) => s.error);

  const setPanelOpen = useAiStore((s) => s.setPanelOpen);
  const setPrompt = useAiStore((s) => s.setPrompt);
  const generate = useAiStore((s) => s.generate);

  const [settingsOpen, setSettingsOpen] = useState(false);

  if (!panelOpen) return null;

  return (
    <aside className="triton-ai-panel">
      <div className="triton-panel-title triton-ai-panel-header">
        AI-агент
        <div className="triton-ai-panel-actions">
          <button
            className="triton-icon-button"
            onClick={() => setSettingsOpen(true)}
            title="Настройки AI-агента"
          >
            ⚙️
          </button>
          <button className="triton-ai-close" onClick={() => setPanelOpen(false)} title="Закрыть">
            ✕
          </button>
        </div>
      </div>

      <div className="triton-ai-body">
        <label className="triton-control triton-ai-field triton-ai-prompt">
          Опишите диаграмму
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Например: процесс оформления заказа в интернет-магазине"
            rows={6}
          />
        </label>

        <button
          className="triton-button"
          onClick={() => generate()}
          disabled={isGenerating || !prompt.trim()}
        >
          {isGenerating ? "Генерирую…" : "Сгенерировать диаграмму"}
        </button>

        {error && <div className="triton-ai-error">{error}</div>}
      </div>

      {settingsOpen && <AiSettingsModal onClose={() => setSettingsOpen(false)} />}
    </aside>
  );
}
