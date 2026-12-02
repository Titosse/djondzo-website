import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { locales } from "@/i18n/config";
import { getSolutions } from "@/data/solutions";
import { getPosts } from "@/data/posts";
import { postPath, route, solutionPath } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const rows: MetadataRoute.Sitemap = [];
  const now = new Date();

  for (const locale of locales) {
    const staticRoutes = [
      { name: "home" as const, priority: 1, changeFrequency: "weekly" as const },
      { name: "features" as const, priority: 0.9, changeFrequency: "monthly" as const },
      { name: "pricing" as const, priority: 0.8, changeFrequency: "monthly" as const },
      { name: "contact" as const, priority: 0.8, changeFrequency: "monthly" as const },
      { name: "blog" as const, priority: 0.8, changeFrequency: "weekly" as const },
    ];

    for (const item of staticRoutes) {
      rows.push({
        url: `${siteConfig.url}${route(locale, item.name)}`,
        lastModified: now,
        changeFrequency: item.changeFrequency,
        priority: item.priority,
        alternates: {
          languages: {
            "pt-MZ": `${siteConfig.url}${route("pt", item.name)}`,
            en: `${siteConfig.url}${route("en", item.name)}`,
          },
        },
      });
    }

    for (const solution of getSolutions(locale)) {
      rows.push({
        url: `${siteConfig.url}${solutionPath(locale, solution.id)}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.82,
        alternates: {
          languages: {
            "pt-MZ": `${siteConfig.url}${solutionPath("pt", solution.id)}`,
            en: `${siteConfig.url}${solutionPath("en", solution.id)}`,
          },
        },
      });
    }

    for (const post of getPosts(locale)) {
      rows.push({
        url: `${siteConfig.url}${postPath(locale, post.id)}`,
        lastModified: new Date(`${post.publishedAt}T00:00:00Z`),
        changeFrequency: "monthly",
        priority: 0.72,
        alternates: {
          languages: {
            "pt-MZ": `${siteConfig.url}${postPath("pt", post.id)}`,
            en: `${siteConfig.url}${postPath("en", post.id)}`,
          },
        },
      });
    }
  }

  return rows;
}
