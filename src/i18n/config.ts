export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function languageTag(locale: Locale) {
  return locale === "pt" ? "pt-MZ" : "en";
}

export function openGraphLocale(locale: Locale) {
  return locale === "pt" ? "pt_MZ" : "en_US";
}
