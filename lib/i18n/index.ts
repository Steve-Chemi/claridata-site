import { fr, type Dictionary } from "./fr";
import { en } from "./en";
import type { Locale } from "./config";

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
export { locales, defaultLocale, isLocale, externalLinks } from "./config";
export type { Locale } from "./config";
