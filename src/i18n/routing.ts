import type { Locale } from "@/i18n/config";

export type StaticRoute = "home" | "features" | "pricing" | "contact" | "blog";

const staticPaths: Record<Locale, Record<StaticRoute, string>> = {
  pt: {
    home: "",
    features: "/funcionalidades",
    pricing: "/precos",
    contact: "/contactos",
    blog: "/blog",
  },
  en: {
    home: "",
    features: "/features",
    pricing: "/pricing",
    contact: "/contact",
    blog: "/blog",
  },
};

export const solutionSlugs = {
  "for-schools": { pt: "para-escolas", en: "for-schools" },
  "academic-management": { pt: "gestao-academica", en: "academic-management" },
  "financial-management": { pt: "gestao-financeira", en: "financial-management" },
  attendance: { pt: "assiduidade", en: "attendance" },
  library: { pt: "mediateca", en: "library" },
  teachers: { pt: "professores", en: "teachers" },
  students: { pt: "alunos", en: "students" },
  "mobile-app": { pt: "app-mobile", en: "mobile-app" },
  whatsapp: { pt: "whatsapp", en: "whatsapp" },
} as const;

export type SolutionId = keyof typeof solutionSlugs;

export const postSlugs = {
  "organize-school-fees": {
    pt: "como-organizar-mensalidades-escolares",
    en: "how-to-organize-school-fees",
  },
  "track-school-attendance": {
    pt: "como-acompanhar-assiduidade-escolar",
    en: "how-to-track-school-attendance",
  },
  "school-system-centralization": {
    pt: "o-que-um-sistema-de-gestao-escolar-deve-centralizar",
    en: "what-a-school-management-system-should-centralize",
  },
  "digital-school-library": {
    pt: "como-funciona-uma-mediateca-escolar-digital",
    en: "how-a-digital-school-library-works",
  },
} as const;

export type PostId = keyof typeof postSlugs;

export function route(locale: Locale, name: StaticRoute) {
  return `/${locale}${staticPaths[locale][name]}`;
}

export function solutionPath(locale: Locale, id: SolutionId) {
  return `/${locale}/${solutionSlugs[id][locale]}`;
}

export function postPath(locale: Locale, id: PostId) {
  return `/${locale}/blog/${postSlugs[id][locale]}`;
}

export function getStaticSegment(
  locale: Locale,
  name: Exclude<StaticRoute, "home" | "blog">,
) {
  return staticPaths[locale][name].slice(1);
}

export function getSolutionIdBySlug(locale: Locale, slug: string): SolutionId | null {
  for (const [id, values] of Object.entries(solutionSlugs)) {
    if (values[locale] === slug) return id as SolutionId;
  }
  return null;
}

export function getPostIdBySlug(locale: Locale, slug: string): PostId | null {
  for (const [id, values] of Object.entries(postSlugs)) {
    if (values[locale] === slug) return id as PostId;
  }
  return null;
}

export function isSolutionPath(pathname: string, locale: Locale) {
  return Object.keys(solutionSlugs).some(
    (id) => pathname === solutionPath(locale, id as SolutionId),
  );
}

export function translatePath(pathname: string, targetLocale: Locale) {
  const sourceLocale: Locale = pathname.startsWith("/en") ? "en" : "pt";
  const withoutLocale = pathname.replace(/^\/(pt|en)(?=\/|$)/, "") || "/";

  for (const name of ["home", "features", "pricing", "contact", "blog"] as StaticRoute[]) {
    const source = staticPaths[sourceLocale][name] || "/";
    if (withoutLocale === (source || "/")) return route(targetLocale, name);
  }

  for (const id of Object.keys(solutionSlugs) as SolutionId[]) {
    if (withoutLocale === `/${solutionSlugs[id][sourceLocale]}`) {
      return solutionPath(targetLocale, id);
    }
  }

  if (withoutLocale.startsWith("/blog/")) {
    const slug = withoutLocale.slice("/blog/".length);
    const postId = getPostIdBySlug(sourceLocale, slug);
    if (postId) return postPath(targetLocale, postId);
  }

  return route(targetLocale, "home");
}
