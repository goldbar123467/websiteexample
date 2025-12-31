"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Language } from "@/lib/i18n";

interface LanguageState {
  language: Language;
  hasSelectedLanguage: boolean;
  setLanguage: (language: Language) => void;
  setHasSelectedLanguage: (value: boolean) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: "en",
      hasSelectedLanguage: false,
      setLanguage: (language) => set({ language, hasSelectedLanguage: true }),
      setHasSelectedLanguage: (value) => set({ hasSelectedLanguage: value }),
    }),
    {
      name: "gerardos-language",
    }
  )
);
