import { en, type TranslationKeys } from "./en";
import { es } from "./es";

export type Language = "en" | "es";

export const translations = {
  en,
  es,
} as const;

export { en, es, type TranslationKeys };

// Helper function to get nested translation value
export function getTranslation(
  lang: Language,
  path: string
): string {
  const keys = path.split(".");
  let value: unknown = translations[lang];

  for (const key of keys) {
    if (value && typeof value === "object" && key in value) {
      value = (value as Record<string, unknown>)[key];
    } else {
      console.warn(`Translation not found: ${path}`);
      return path;
    }
  }

  return typeof value === "string" ? value : path;
}
