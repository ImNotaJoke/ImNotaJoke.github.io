import { createContext, useContext } from "react";
import type { TranslationKey } from "./fr";

export type Lang = "fr" | "en";

export interface I18nContextValue {
  lang: Lang;
  t: (key: TranslationKey) => string;
  setLang: (lang: Lang) => void;
}

export const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function useTranslation(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useTranslation must be used within an I18nProvider");
  }
  return ctx;
}
