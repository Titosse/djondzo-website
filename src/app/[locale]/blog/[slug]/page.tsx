import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPostBySlug, getPosts } from "@/data/posts";
import { CTA } from "@/components/cta";
import { siteConfig } from "@/config/site";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { postPath, route } from "@/i18n/routing";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getPosts(locale).map((post) => ({ locale, slug: post.slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale as Locale;
  const post = getPostBySlug(locale, slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `${siteConfig.url}${postPath(locale, post.id)}`,
      languages: {
        "pt-MZ": `${siteConfig.url}${postPath("pt", post.id)}`,
        en: `${siteConfig.url}${postPath("en", post.id)}`,
        "x-default": `${siteConfig.url}${postPath("pt", post.id)}`,
      },
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${siteConfig.url}${postPath(locale, post.id)}`,
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const maybePost = getPostBySlug(locale, slug);
  if (!maybePost) notFound();
  const post = maybePost!;

  const t = getMessages(locale).blog;
  const dateLocale = locale === "pt" ? "pt-MZ" : "en-US";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: locale === "pt" ? "pt-MZ" : "en",
    mainEntityOfPage: `${siteConfig.url}${postPath(locale, post.id)}`,
    publisher: { "@type": "Organization", name: siteConfig.shortName, url: siteConfig.url },
  };

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="section-space bg-white">
        <div className="container-djondzo">
          <div className="mx-auto max-w-[72ch]">
            <Link href={route(locale, "blog")} className="btn-tertiary -ml-2">
              <ArrowLeft size={14} />{t.back}
            </Link>

            <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-base text-[var(--color-text-muted)]">
              <span className="font-medium text-[var(--color-action)]">{post.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>
                {new Intl.DateTimeFormat(dateLocale, {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                }).format(new Date(`${post.publishedAt}T00:00:00Z`))}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
            </div>

            <h1 className="ui-h1 mt-4">{post.title}</h1>
            <p className="ui-body mt-5">{post.description}</p>

            <div className="article-copy mt-10 border-t border-[var(--color-border)] pt-1">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && (
                    <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>
      <CTA locale={locale} />
    </main>
  );
}
