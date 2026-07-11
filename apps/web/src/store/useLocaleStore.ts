import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Language } from "../i18n/translations";

interface LocaleState {
  language: Language;
  setLanguage: (language: Language) => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    (set) => ({
      language: "ru",
      setLanguage: (language) => set({ language }),
    }),
    { name: "triton-locale" },
  ),
);
