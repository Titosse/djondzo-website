import type { Locale } from "@/i18n/config";
import { openGraphLocale, languageTag } from "@/i18n/config";

export const siteConfig = {
  name: "Djondzo Escolar",
  shortName: "Djondzo",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://djondzo.co.mz",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://app.djondzo.co.mz",
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "comercial@djondzo.co.mz",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  pricePerStudent: 15,
  currency: "MZN",
  location: "Moçambique",
};

export function localizedSite(locale: Locale) {
  const description =
    locale === "pt"
      ? "Sistema de gestão escolar para organizar alunos, professores, turmas, notas, assiduidade, mensalidades, mediateca e gestão administrativa."
      : "School management software for students, teachers, classes, grades, attendance, school fees, library and administration.";

  return {
    ...siteConfig,
    description,
    locale: openGraphLocale(locale),
    language: languageTag(locale),
  };
}
