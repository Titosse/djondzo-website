import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Mail,
  MessageCircle,
  MapPin,
} from "lucide-react";
import { CTA } from "@/components/cta";
import { FAQ } from "@/components/faq";
import { PriceCalculator } from "@/components/price-calculator";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { SolutionProductPreview } from "@/components/djondzo-previews";
import { MobileAppShowcase } from "@/components/mobile-app-showcase";
import { getSolutions, getSolutionBySlug } from "@/data/solutions";
import { localizedSite, siteConfig } from "@/config/site";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getStaticSegment, route, solutionPath } from "@/i18n/routing";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

function staticKind(locale: Locale, slug: string) {
  if (slug === getStaticSegment(locale, "features")) return "features";
  if (slug === getStaticSegment(locale, "pricing")) return "pricing";
  if (slug === getStaticSegment(locale, "contact")) return "contact";
  return null;
}

export function generateStaticParams() {
  return locales.flatMap((locale) => [
    { locale, slug: getStaticSegment(locale, "features") },
    { locale, slug: getStaticSegment(locale, "pricing") },
    { locale, slug: getStaticSegment(locale, "contact") },
    ...getSolutions(locale).map((solution) => ({
      locale,
      slug: solution.slug,
    })),
  ]);
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale as Locale;
  const t = getMessages(locale);
  const kind = staticKind(locale, slug);
  const localSite = localizedSite(locale);

  if (kind === "features") {
    return {
      title: t.nav.features,
      description: t.features.description,
      alternates: {
        canonical: `${siteConfig.url}${route(locale, "features")}`,
        languages: {
          "pt-MZ": `${siteConfig.url}${route("pt", "features")}`,
          en: `${siteConfig.url}${route("en", "features")}`,
          "x-default": `${siteConfig.url}${route("pt", "features")}`,
        },
      },
    };
  }

  if (kind === "pricing") {
    return {
      title: t.nav.pricing,
      description: t.price.pageDescription,
      alternates: {
        canonical: `${siteConfig.url}${route(locale, "pricing")}`,
        languages: {
          "pt-MZ": `${siteConfig.url}${route("pt", "pricing")}`,
          en: `${siteConfig.url}${route("en", "pricing")}`,
          "x-default": `${siteConfig.url}${route("pt", "pricing")}`,
        },
      },
    };
  }

  if (kind === "contact") {
    return {
      title: t.nav.contact,
      description: t.contact.description,
      alternates: {
        canonical: `${siteConfig.url}${route(locale, "contact")}`,
        languages: {
          "pt-MZ": `${siteConfig.url}${route("pt", "contact")}`,
          en: `${siteConfig.url}${route("en", "contact")}`,
          "x-default": `${siteConfig.url}${route("pt", "contact")}`,
        },
      },
    };
  }

  const solution = getSolutionBySlug(locale, slug);
  if (!solution) return {};

  return {
    title: solution.eyebrow,
    description: solution.description,
    keywords: solution.keywords,
    alternates: {
      canonical: `${siteConfig.url}${solutionPath(locale, solution.id)}`,
      languages: {
        "pt-MZ": `${siteConfig.url}${solutionPath("pt", solution.id)}`,
        en: `${siteConfig.url}${solutionPath("en", solution.id)}`,
        "x-default": `${siteConfig.url}${solutionPath("pt", solution.id)}`,
      },
    },
    openGraph: {
      title: `${solution.eyebrow} | ${siteConfig.name}`,
      description: solution.description,
      url: `${siteConfig.url}${solutionPath(locale, solution.id)}`,
      locale: localSite.locale,
    },
  };
}

export default async function LocalizedSlugPage({ params }: PageProps) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  const t = getMessages(locale);
  const kind = staticKind(locale, slug);

  if (kind === "features") {
    const solutions = getSolutions(locale);
    return (
      <main id="main-content">
        <section className="section-space bg-white">
          <div className="container-djondzo">
            <SectionHeading
              title={t.features.title}
              description={t.features.description}
            />
            <div className="mt-8 border-t border-[var(--color-border)]">
              {solutions.map(({ id, eyebrow, description, icon: Icon }) => (
                <Link
                  key={id}
                  href={solutionPath(locale, id)}
                  className="group grid gap-4 border-b border-[var(--color-border)] py-6 transition-colors duration-150 hover:bg-[var(--color-canvas)] md:grid-cols-[36px_220px_1fr_auto] md:items-start md:px-3"
                >
                  <Icon
                    size={20}
                    className="mt-1 text-[var(--color-action)]"
                    aria-hidden="true"
                  />
                  <h2 className="ui-h3">{eyebrow}</h2>
                  <p className="max-w-[62ch] text-base leading-7 text-[var(--color-text-secondary)]">
                    {description}
                  </p>
                  <ArrowRight
                    size={17}
                    className="mt-1 text-[var(--color-text-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--color-action)]"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
        <CTA locale={locale} />
      </main>
    );
  }

  if (kind === "pricing") {
    return (
      <main id="main-content">
        <section className="section-space bg-white">
          <div className="container-djondzo">
            <div className="pricing-page-intro">
              <p className="context-label">{t.price.pageKicker}</p>
              <h1 className="ui-h1 mt-3">{t.price.pageTitle}</h1>
              <p className="ui-body">{t.price.pageDescription}</p>
            </div>

            <div className="pricing-page-grid">
              <section
                className="pricing-plan-primary"
                aria-labelledby="price-plan-title"
              >
                <p className="pricing-kicker">{t.price.planName}</p>
                <h2 id="price-plan-title" className="pricing-main-value">
                  {siteConfig.pricePerStudent} MT
                </h2>
                <p className="pricing-unit">{t.price.unit}</p>
                <ul className="pricing-plan-list">
                  {t.price.inclusions.map((item) => (
                    <li key={item}>
                      <Check
                        size={17}
                        className="shrink-0 text-[#C7D2FE]"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={route(locale, "contact")}
                  className="btn-primary mt-7 w-full sm:w-auto"
                >
                  {t.price.demo}
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <p className="pricing-plan-note">{t.price.note}</p>
              </section>
              <div className="pricing-calculator-pane">
                <PriceCalculator locale={locale} />
              </div>
            </div>
          </div>
        </section>

        <section className="section-space border-t border-[var(--color-border)] bg-[var(--color-canvas)]">
          <div className="container-djondzo grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="context-label">{t.price.faqKicker}</p>
              <h2 className="ui-h2 mt-2">{t.price.faqTitle}</h2>
            </div>
            <div className="lg:col-span-7">
              <FAQ locale={locale} />
            </div>
          </div>
        </section>
      </main>
    );
  }

  if (kind === "contact") {
    const whatsappLink = siteConfig.whatsapp
      ? `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`
      : null;

    return (
      <main id="main-content" className="section-space bg-white">
        <div className="container-djondzo grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h1 className="ui-h1 max-w-[18ch]">{t.contact.title}</h1>
            <p className="ui-body mt-5">{t.contact.description}</p>

            <dl className="mt-8 border-y border-[var(--color-border)]">
              <div className="grid grid-cols-[28px_1fr] gap-3 py-4">
                <Mail
                  size={18}
                  className="mt-1 text-[var(--color-action)]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-base font-medium text-[var(--color-text)]">
                    {t.contact.email}
                  </dt>
                  <dd className="mt-1 text-base text-[var(--color-text-secondary)]">
                    <a href={`mailto:${siteConfig.contactEmail}`}>
                      {siteConfig.contactEmail}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-[28px_1fr] gap-3 border-t border-[var(--color-border)] py-4">
                <MessageCircle
                  size={18}
                  className="mt-1 text-[var(--color-action)]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-base font-medium text-[var(--color-text)]">
                    {t.contact.whatsapp}
                  </dt>
                  <dd className="mt-1 text-base text-[var(--color-text-secondary)]">
                    {whatsappLink ? (
                      <a href={whatsappLink}>{t.contact.whatsappAction}</a>
                    ) : (
                      t.contact.notConfigured
                    )}
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-[28px_1fr] gap-3 border-t border-[var(--color-border)] py-4">
                <MapPin
                  size={18}
                  className="mt-1 text-[var(--color-action)]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-base font-medium text-[var(--color-text)]">
                    {t.contact.market}
                  </dt>
                  <dd className="mt-1 text-base text-[var(--color-text-secondary)]">
                    {locale === "pt" ? siteConfig.location : "Mozambique"}
                  </dd>
                </div>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7">
            <ContactForm locale={locale} />
          </div>
        </div>
      </main>
    );
  }

  const maybeSolution = getSolutionBySlug(locale, slug);
  if (!maybeSolution) notFound();
  const solution = maybeSolution!;

  const previewSlug =
    solution.id === "library"
      ? "mediateca"
      : solution.id === "financial-management"
        ? "gestao-financeira"
        : solution.id === "academic-management"
          ? "gestao-academica"
          : solution.id === "attendance"
            ? "assiduidade"
            : solution.id === "whatsapp"
              ? "whatsapp"
              : solution.slug;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: solution.eyebrow,
    description: solution.description,
    url: `${siteConfig.url}${solutionPath(locale, solution.id)}`,
    inLanguage: locale === "pt" ? "pt-MZ" : "en",
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="section-space bg-white">
        <div className="container-djondzo">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 text-base text-[var(--color-text-muted)]"
          >
            <Link
              href={route(locale, "features")}
              className="hover:text-[var(--color-action)]"
            >
              {t.solution.breadcrumb}
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span
              aria-current="page"
              className="text-[var(--color-text-secondary)]"
            >
              {solution.eyebrow}
            </span>
          </nav>

          <div className="grid grid-cols-4 gap-8 lg:grid-cols-12 lg:gap-12 lg:items-start">
            <div className="col-span-4 lg:col-span-7">
              <h1 className="ui-h1 max-w-[20ch]">{solution.title}</h1>
              <p className="ui-body mt-5">{solution.description}</p>
              <Link
                href={route(locale, "contact")}
                className="btn-primary mt-7"
              >
                {t.solution.demo}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <aside
              className="col-span-4 border-l-2 border-[var(--color-action)] pl-5 lg:col-span-5"
              aria-label={t.solution.context}
            >
              <h2 className="ui-h3">{t.solution.context}</h2>
              <p className="mt-3 text-base leading-7 text-[var(--color-text-secondary)]">
                {solution.intro}
              </p>
              <dl className="mt-5 border-t border-[var(--color-border)] pt-4">
                <dt className="text-base font-medium text-[var(--color-text-muted)]">
                  {t.solution.relatedProfiles}
                </dt>
                <dd className="mt-1 text-base text-[var(--color-text)]">
                  {solution.audience}
                </dd>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--color-border)] bg-[var(--color-canvas)] py-10 sm:py-14">
        <div className="container-djondzo">
          <div className="mb-6 grid gap-3 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <p className="context-label">{t.solution.inProduct}</p>
              <h2 className="ui-h2 mt-2">{t.solution.productTitle}</h2>
            </div>
            <p className="text-base leading-7 text-[var(--color-text-secondary)] lg:col-span-7">
              {t.solution.productDescription}
            </p>
          </div>
          {solution.id === "mobile-app" || solution.id === "students" ? (
            <MobileAppShowcase locale={locale} />
          ) : (
            <SolutionProductPreview slug={previewSlug} />
          )}
        </div>
      </section>

      <section className="section-space border-y border-[var(--color-border)] bg-[var(--color-canvas)]">
        <div className="container-djondzo grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className="ui-h2">{t.solution.dailyFlow}</h2>
          </div>
          <ul className="border-y border-[var(--color-border)] lg:col-span-8">
            {solution.features.map((feature, index) => (
              <li
                key={feature.title}
                className={`grid gap-3 py-5 sm:grid-cols-[190px_1fr] ${index ? "border-t border-[var(--color-border)]" : ""}`}
              >
                <h3 className="ui-h3">{feature.title}</h3>
                <p className="text-base leading-7 text-[var(--color-text-secondary)]">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-space bg-[var(--color-text)] text-white">
        <div className="container-djondzo grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="ui-h2 !text-white">{t.solution.outcomes}</h2>
          </div>
          <ul className="border-y border-white/15 lg:col-span-7">
            {solution.outcomes.map((outcome, index) => (
              <li
                key={outcome}
                className={`flex items-start gap-3 py-4 text-base leading-7 text-[var(--color-on-dark)] ${index ? "border-t border-white/15" : ""}`}
              >
                <Check
                  size={16}
                  className="mt-1 shrink-0 text-[var(--color-brand-pale)]"
                  aria-hidden="true"
                />
                {outcome}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA locale={locale} />
    </main>
  );
}
