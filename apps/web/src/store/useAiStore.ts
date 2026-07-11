import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useDiagramStore } from "./useDiagramStore";

export type AiProvider = "lmstudio" | "deepseek";

interface AiState {
  panelOpen: boolean;
  provider: AiProvider;
  serverUrl: string;
  lmStudioBaseUrl: string;
  lmStudioModel: string;
  deepseekApiKey: string;
  deepseekModel: string;
  prompt: string;
  isGenerating: boolean;
  error: string | null;

  setPanelOpen: (open: boolean) => void;
  setProvider: (provider: AiProvider) => void;
  setServerUrl: (url: string) => void;
  setLmStudioBaseUrl: (url: string) => void;
  setLmStudioModel: (model: string) => void;
  setDeepseekApiKey: (key: string) => void;
  setDeepseekModel: (model: string) => void;
  setPrompt: (prompt: string) => void;
  generate: () => Promise<void>;
}

export const useAiStore = create<AiState>()(
  persist(
    (set, get) => ({
      panelOpen: false,
      provider: "lmstudio",
      serverUrl: "http://localhost:8787",
      lmStudioBaseUrl: "http://localhost:1234/v1",
      lmStudioModel: "local-model",
      deepseekApiKey: "",
      deepseekModel: "deepseek-chat",
      prompt: "",
      isGenerating: false,
      error: null,

      setPanelOpen: (panelOpen) => set({ panelOpen }),
      setProvider: (provider) => set({ provider }),
      setServerUrl: (serverUrl) => set({ serverUrl }),
      setLmStudioBaseUrl: (lmStudioBaseUrl) => set({ lmStudioBaseUrl }),
      setLmStudioModel: (lmStudioModel) => set({ lmStudioModel }),
      setDeepseekApiKey: (deepseekApiKey) => set({ deepseekApiKey }),
      setDeepseekModel: (deepseekModel) => set({ deepseekModel }),
      setPrompt: (prompt) => set({ prompt }),

      generate: async () => {
        const state = get();
        if (!state.prompt.trim() || state.isGenerating) return;

        set({ isGenerating: true, error: null });
        try {
          const body =
            state.provider === "lmstudio"
              ? {
                  provider: "lmstudio",
                  prompt: state.prompt,
                  baseUrl: state.lmStudioBaseUrl,
                  model: state.lmStudioModel,
                  currentDiagram: useDiagramStore.getState().text,
                }
              : {
                  provider: "deepseek",
                  prompt: state.prompt,
                  apiKey: state.deepseekApiKey,
                  model: state.deepseekModel,
                  currentDiagram: useDiagramStore.getState().text,
                };

          const res = await fetch(`${state.serverUrl.replace(/\/+$/, "")}/api/generate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
          });

          const data = (await res.json()) as { text?: string; error?: string };
          if (!res.ok || !data.text) {
            throw new Error(data.error || `Сервер вернул ${res.status}`);
          }

          useDiagramStore.getState().setText(data.text);
          set({ isGenerating: false, prompt: "" });
        } catch (err) {
          set({
            isGenerating: false,
            error: err instanceof Error ? err.message : "Неизвестная ошибка",
          });
        }
      },
    }),
    {
      name: "triton-ai-settings",
      partialize: (state) => ({
        provider: state.provider,
        serverUrl: state.serverUrl,
        lmStudioBaseUrl: state.lmStudioBaseUrl,
        lmStudioModel: state.lmStudioModel,
        deepseekApiKey: state.deepseekApiKey,
        deepseekModel: state.deepseekModel,
      }),
    },
  ),
);
