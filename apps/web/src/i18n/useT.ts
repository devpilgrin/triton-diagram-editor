import { useLocaleStore } from "../store/useLocaleStore";
import { translations, type TranslationKey } from "./translations";

export function useT() {
  const language = useLocaleStore((s) => s.language);
  return (key: TranslationKey): string => translations[language][key];
}
