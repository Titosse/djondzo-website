import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPosts } from "@/data/posts";
import { siteConfig } from "@/config/site";
import { isLocale, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { postPath, route } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale as Locale;
  const t = getMessages(locale).blog;

  return {
    title: locale === "pt" ? "Recursos sobre gestão escolar" : "School management resources",
    description: t.description,
    alternates: {
      canonical: `${siteConfig.url}${route(locale, "blog")}`,
      languages: {
        "pt-MZ": `${siteConfig.url}${route("pt", "blog")}`,
        en: `${siteConfig.url}${route("en", "blog")}`,
        "x-default": `${siteConfig.url}${route("pt", "blog")}`,
      },
    },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  const t = getMessages(locale).blog;
  const posts = getPosts(locale);

  return (
    <main id="main-content" className="section-space bg-white">
      <div className="container-djondzo">
        <div className="max-w-3xl">
          <h1 className="ui-h1">{t.title}</h1>
          <p className="ui-body mt-5">{t.description}</p>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)]">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={postPath(locale, post.id)}
              className="group grid gap-3 border-b border-[var(--color-border)] py-6 transition-colors duration-150 hover:bg-[var(--color-canvas)] md:grid-cols-[150px_1fr_auto] md:px-3"
            >
              <div>
                <p className="text-base font-medium text-[var(--color-action)]">{post.category}</p>
                <p className="mt-1 text-sm text-[var(--color-text-muted)]">{post.readingTime}</p>
              </div>
              <div>
                <h2 className="ui-h3">{post.title}</h2>
                <p className="mt-2 max-w-[68ch] text-base leading-7 text-[var(--color-text-secondary)]">{post.description}</p>
              </div>
              <ArrowRight size={17} className="mt-1 text-[var(--color-text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-action)]" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
