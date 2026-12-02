import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ProductPreview } from "@/components/product-preview";
import { SectionHeading } from "@/components/section-heading";
import { PriceCalculator } from "@/components/price-calculator";
import { MobileAppShowcase } from "@/components/mobile-app-showcase";
import { FAQ } from "@/components/faq";
import { CTA } from "@/components/cta";
import { Reveal } from "@/components/reveal";
import { SchoolFlow } from "@/components/school-flow";
import { ProductTour } from "@/components/product-tour";
import {
  FinancePreview,
  MediatecaPreview,
  PautasPreview,
} from "@/components/djondzo-previews";
import { getPosts } from "@/data/posts";
import { getSolutions } from "@/data/solutions";
import { siteConfig } from "@/config/site";
import { isLocale, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { postPath, route, solutionPath } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "pt";
  const t = getMessages(locale).home;
  const posts = getPosts(locale);
  const solutions = getSolutions(locale);

  const capabilityIds = [
    "for-schools",
    "academic-management",
    "attendance",
    "financial-management",
    "library",
    "whatsapp",
  ] as const;

  const capabilities = capabilityIds.map(
    (id) => solutions.find((solution) => solution.id === id)!,
  );

  return (
    <main id="main-content">
      <section className="home-hero border-b border-[var(--color-border)] bg-white">
        <div className="container-djondzo-wide py-14 text-center lg:py-20">
          <div className="hero-copy mx-auto max-w-[760px]">
            <p className="context-label p-2">{t.heroKicker}</p>
            <h1 className="ui-h1 mt-4 p-2">
              {t.heroTitleA}
              <span className="hero-accent-line">{t.heroTitleB}</span>
            </h1>
            <p className="ui-body mx-auto mt-6 max-w-[64ch]">{t.heroBody}</p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={route(locale, "contact")}
                className="btn-primary link-arrow"
              >
                {t.demo}
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href={route(locale, "features")} className="btn-secondary">
                {t.explore}
              </Link>
            </div>

            <div className="mx-auto mt-8 max-w-[680px] border-t border-[var(--color-border)] pt-5">
              <p className="text-base font-medium text-[var(--color-text)]">
                {t.profileLine}
              </p>
            </div>
          </div>

          <div className="hero-preview mx-auto mt-12 max-w-[980px] lg:mt-14">
            <div className="home-product-stage home-product-stage-centered">
              <ProductPreview />
            </div>
          </div>
        </div>
      </section>

      <section className="home-context-strip bg-white">
        <div className="container-djondzo-reading py-7 text-center">
          <p className="text-base font-semibold text-[var(--color-text)]">
            {t.sameData}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-x-7 gap-y-2 text-base text-[var(--color-text-secondary)]">
            {t.flowWords.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
        <section className="section-space bg-[var(--color-canvas)]">
          <div className="container-djondzo">
            <SectionHeading
              centered
              title={t.flowTitle}
              description={t.flowDescription}
            />
            <div className="mx-auto mt-10 max-w-[920px]">
              <SchoolFlow locale={locale} />
            </div>
          </div>
        </section>
      </Reveal>

      <section className="section-space border-y border-[var(--color-border)] bg-white">
        <div className="container-djondzo">
          <div className="mx-auto max-w-[760px] text-center">
            <p className="context-label">{t.productKicker}</p>
            <h2 className="ui-h2 mt-3">{t.productTitle}</h2>
            <p className="ui-body mx-auto mt-4 max-w-[64ch]">
              {t.productDescription}
            </p>
          </div>

          <Reveal className="mt-10" delay={70}>
            <div className="home-tour-stage">
              <ProductTour locale={locale} />
            </div>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <section className="section-space bg-white">
          <div className="container-djondzo">
            <div className="home-centered-copy">
              <p className="context-label">{t.academicKicker}</p>
              <h2 className="ui-h2 mt-3">{t.academicTitle}</h2>
              <p className="ui-body mx-auto mt-5">{t.academicBody}</p>
              <ul className="home-check-list home-check-list-centered mt-6">
                {t.academicBullets.map((item) => (
                  <li key={item}>
                    <Check size={15} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={solutionPath(locale, "academic-management")}
                className="btn-tertiary link-arrow mt-4"
              >
                {t.academicLink}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="home-showcase-center mt-10">
              <PautasPreview />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section-space home-blue-stage">
          <div className="container-djondzo">
            <div className="home-centered-copy">
              <p className="context-label">{t.financeKicker}</p>
              <h2 className="ui-h2 mt-3">{t.financeTitle}</h2>
              <p className="ui-body mx-auto mt-5">{t.financeBody}</p>
              <Link
                href={solutionPath(locale, "financial-management")}
                className="btn-tertiary link-arrow mt-5"
              >
                {t.financeLink}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="home-showcase-center mt-10">
              <FinancePreview />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section-space home-dark-stage text-white">
          <div className="container-djondzo">
            <div className="home-centered-copy">
              <p className="text-base font-semibold text-[var(--color-brand-pale)]">
                {t.libraryKicker}
              </p>
              <h2 className="ui-h2 mt-3 !text-white">{t.libraryTitle}</h2>
              <p className="mx-auto mt-5 max-w-[64ch] text-lg leading-[1.6] text-[var(--color-on-dark)]">
                {t.libraryBody}
              </p>
              <Link
                href={solutionPath(locale, "library")}
                className="home-dark-link mt-5 inline-flex items-center gap-2 text-base font-semibold"
              >
                {t.libraryLink}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="home-showcase-center mt-10">
              <MediatecaPreview />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="section-space bg-white">
          <div className="container-djondzo">
            <div className="home-centered-copy">
              <p className="context-label">{t.mobileKicker}</p>
              <h2 className="ui-h2 mt-3">{t.mobileTitle}</h2>
              <p className="ui-body mx-auto mt-5">{t.mobileBody}</p>
              <Link
                href={solutionPath(locale, "mobile-app")}
                className="btn-tertiary link-arrow mt-5"
              >
                {t.mobileLink}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="mx-auto mt-10 max-w-[900px]">
              <MobileAppShowcase locale={locale} />
            </div>
          </div>
        </section>
      </Reveal>

      <section className="section-space border-y border-[var(--color-border)] bg-[var(--color-canvas)]">
        <div className="container-djondzo">
          <SectionHeading
            centered
            title={t.capabilitiesTitle}
            description={t.capabilitiesDescription}
          />
          <div className="mx-auto mt-10 max-w-[900px]">
            <div className="capability-index">
              {capabilities.map(({ id, icon: Icon, eyebrow, description }) => (
                <Link
                  key={id}
                  href={solutionPath(locale, id)}
                  className="capability-row group"
                >
                  <Icon size={18} aria-hidden="true" />
                  <div>
                    <h3 className="ui-h3">{eyebrow}</h3>
                    <p>{description}</p>
                  </div>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-djondzo">
          <div className="price-spotlight">
            <div className="price-spotlight-top">
              <p className="context-label">{t.priceKicker}</p>
              <div
                className="price-display"
                aria-label={`${siteConfig.pricePerStudent} MT`}
              >
                <span className="price-display-value">
                  {siteConfig.pricePerStudent}
                </span>
                <span className="price-display-currency">MT</span>
              </div>
              <p className="price-display-unit">{t.priceUnit}</p>
              <p className="ui-body price-spotlight-description">
                {t.priceDescription}
              </p>

              <ul className="home-check-list home-check-list-centered price-spotlight-includes">
                {t.priceItems.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href={route(locale, "pricing")}
                className="btn-tertiary link-arrow mt-5"
              >
                {t.priceLink}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="price-calculator-feature">
              <PriceCalculator locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-space border-y border-[var(--color-border)] bg-[var(--color-canvas)]">
        <div className="container-djondzo">
          <SectionHeading
            centered
            title={t.faqTitle}
            description={t.faqDescription}
          />
          <div className="mx-auto mt-10 max-w-[820px]">
            <FAQ locale={locale} />
          </div>
        </div>
      </section>

      <section className="section-space bg-white">
        <div className="container-djondzo">
          <div className="text-center">
            <SectionHeading
              centered
              title={t.blogTitle}
              description={t.blogDescription}
            />
            <Link
              href={route(locale, "blog")}
              className="btn-tertiary link-arrow mt-4"
            >
              {t.seeAll}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mx-auto mt-8 max-w-[920px] border-t border-[var(--color-border)]">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                href={postPath(locale, post.id)}
                className="group grid gap-3 border-b border-[var(--color-border)] py-5 transition-colors duration-150 hover:bg-[var(--color-canvas)] sm:grid-cols-[140px_1fr_auto] sm:items-start sm:px-3"
              >
                <div>
                  <p className="text-base font-medium text-[var(--color-action)]">
                    {post.category}
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {post.readingTime}
                  </p>
                </div>
                <div>
                  <h3 className="ui-h3">{post.title}</h3>
                  <p className="mt-2 max-w-[64ch] text-base leading-7 text-[var(--color-text-secondary)]">
                    {post.description}
                  </p>
                </div>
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
