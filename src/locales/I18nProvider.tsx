import { useCallback, useEffect, useState, type ReactNode } from "react";
import { en } from "./en";
import { fr, type TranslationKey } from "./fr";
import { I18nContext, type Lang } from "./I18nContext";

const dictionaries: Record<Lang, Record<TranslationKey, string>> = {
  fr,
  en,
};

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "fr" || saved === "en") {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return "fr";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
    try {
      localStorage.setItem("lang", nextLang);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const t = useCallback(
    (key: TranslationKey): string => {
      return dictionaries[lang][key] ?? key;
    },
    [lang]
  );

  return (
    <I18nContext.Provider value={{ lang, t, setLang }}>
      {children}
    </I18nContext.Provider>
  );
}
