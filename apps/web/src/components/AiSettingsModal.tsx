import { Modal } from "./Modal";
import { useAiStore } from "../store/useAiStore";
import { useT } from "../i18n/useT";

interface AiSettingsModalProps {
  onClose: () => void;
}

export function AiSettingsModal({ onClose }: AiSettingsModalProps) {
  const t = useT();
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
    <Modal title={`⚙️ ${t("aiSettingsTitle")}`} onClose={onClose}>
      <label className="triton-control triton-ai-field">
        {t("providerLabel")}
        <select value={provider} onChange={(e) => setProvider(e.target.value as typeof provider)}>
          <option value="lmstudio">{t("providerLmStudio")}</option>
          <option value="deepseek">{t("providerDeepSeek")}</option>
        </select>
      </label>

      {provider === "lmstudio" ? (
        <>
          <label className="triton-control triton-ai-field">
            {t("baseUrlLabel")}
            <input
              value={lmStudioBaseUrl}
              onChange={(e) => setLmStudioBaseUrl(e.target.value)}
              placeholder="http://localhost:1234/v1"
            />
          </label>
          <label className="triton-control triton-ai-field">
            {t("modelLabel")}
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
            {t("apiKeyLabel")}
            <input
              type="password"
              value={deepseekApiKey}
              onChange={(e) => setDeepseekApiKey(e.target.value)}
              placeholder="sk-..."
            />
          </label>
          <label className="triton-control triton-ai-field">
            {t("modelLabel")}
            <input
              value={deepseekModel}
              onChange={(e) => setDeepseekModel(e.target.value)}
              placeholder="deepseek-chat"
            />
          </label>
        </>
      )}

      <label className="triton-control triton-ai-field">
        {t("serverUrlLabel")}
        <input value={serverUrl} onChange={(e) => setServerUrl(e.target.value)} />
      </label>
    </Modal>
  );
}
