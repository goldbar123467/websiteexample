"use client";

import { useLanguageStore } from "@/lib/store";
import { translations, type TranslationKeys } from "@/lib/i18n";

export function useTranslation() {
  const { language, setLanguage, hasSelectedLanguage } = useLanguageStore();
  const t = translations[language];

  return {
    t,
    language,
    setLanguage,
    hasSelectedLanguage,
  };
}

// Type-safe translation getter with dot notation
type NestedKeyOf<T> = T extends object
  ? {
      [K in keyof T]: K extends string
        ? T[K] extends object
          ? `${K}` | `${K}.${NestedKeyOf<T[K]>}`
          : `${K}`
        : never;
    }[keyof T]
  : never;

export type TranslationKey = NestedKeyOf<TranslationKeys>;
