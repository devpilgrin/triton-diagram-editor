import { Modal } from "./Modal";
import { useAiStore } from "../store/useAiStore";

interface AiSettingsModalProps {
  onClose: () => void;
}

export function AiSettingsModal({ onClose }: AiSettingsModalProps) {
  const provider = useAiStore((s) => s.provider);
  const serverUrl = useAiStore((s) => s.serverUrl);
  const lmStudioBaseUrl = useAiStore((s) => s.lmStudioBaseUrl);
  const lmStudioModel = useAiStore((s) => s.lmStudioModel);
  const deepseekApiKey = useAiStore((s) => s.deepseekApiKey);
  const deepseekModel = useAiStore((s) => s.deepseekModel);

  const setProvider = useAiStore((s) => s.setProvider);
  const setServerUrl = useAiStore((s) => s.setServerUrl);
  const setLmStudioBaseUrl = useAiStore((s) => s.setLmStudioBaseUrl);
  const setLmStudioModel = useAiStore((s) => s.setLmStudioModel);
  const setDeepseekApiKey = useAiStore((s) => s.setDeepseekApiKey);
  const setDeepseekModel = useAiStore((s) => s.setDeepseekModel);

  return (
    <Modal title="⚙️ Настройки AI-агента" onClose={onClose}>
      <label className="triton-control triton-ai-field">
        Провайдер
        <select value={provider} onChange={(e) => setProvider(e.target.value as typeof provider)}>
          <option value="lmstudio">LM Studio (локально)</option>
          <option value="deepseek">DeepSeek (облако)</option>
        </select>
      </label>

      {provider === "lmstudio" ? (
        <>
          <label className="triton-control triton-ai-field">
            Base URL
            <input
              value={lmStudioBaseUrl}
              onChange={(e) => setLmStudioBaseUrl(e.target.value)}
              placeholder="http://localhost:1234/v1"
            />
          </label>
          <label className="triton-control triton-ai-field">
            Модель
            <input
              value={lmStudioModel}
              onChange={(e) => setLmStudioModel(e.target.value)}
              placeholder="local-model"
            />
          </label>
        </>
      ) : (
        <>
          <label className="triton-control triton-ai-field">
            API-ключ DeepSeek
            <input
              type="password"
              value={deepseekApiKey}
              onChange={(e) => setDeepseekApiKey(e.target.value)}
              placeholder="sk-..."
            />
          </label>
          <label className="triton-control triton-ai-field">
            Модель
            <input
              value={deepseekModel}
              onChange={(e) => setDeepseekModel(e.target.value)}
              placeholder="deepseek-chat"
            />
          </label>
        </>
      )}

      <label className="triton-control triton-ai-field">
        Адрес backend-прокси
        <input value={serverUrl} onChange={(e) => setServerUrl(e.target.value)} />
      </label>
    </Modal>
  );
}
