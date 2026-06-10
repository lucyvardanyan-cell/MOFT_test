import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { TRANSLATIONS, type TranslationKey } from "../data/translations";

/* ----------------------------------------------------------------------------
 * LanguageContext — single source of truth for the UI language (en | ar).
 *
 * Persists to localStorage, and keeps `<html>`'s `lang` and `dir` attributes
 * in sync so the whole document flips to RTL when Arabic is active.
 * ------------------------------------------------------------------------- */

export type Lang = "en" | "ar";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** True when the active language is RTL. */
  isRTL: boolean;
  /** Translate a key with optional `{var}` substitutions. Falls back to the key if missing. */
  t: (key: TranslationKey, vars?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "moft.lang";

function readInitial(): Lang {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  return stored === "ar" || stored === "en" ? stored : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitial);

  // Sync <html lang> + <html dir> + persist whenever lang changes.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage failures (private mode, quota, etc.)
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => {
    return {
      lang,
      setLang: setLangState,
      isRTL: lang === "ar",
      t: (key, vars) => {
        const entry = TRANSLATIONS[key];
        const raw = entry ? entry[lang] : (key as string);
        if (!vars) return raw;
        return raw.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
      },
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Access the active language + setter + translator. Must be under LanguageProvider. */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}

/** Translator-only convenience hook (the most common use). */
export function useT() {
  return useLanguage().t;
}
