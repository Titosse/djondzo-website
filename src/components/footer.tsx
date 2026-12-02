import Link from "next/link";
import { Brand } from "@/components/brand";
import { getSolutions } from "@/data/solutions";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { route, solutionPath } from "@/i18n/routing";

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  const t = getMessages(locale).footer;
  const nav = getMessages(locale).nav;
  const topSolutions = getSolutions(locale).slice(0, 5);

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-text)] text-white">
      <div className="container-djondzo grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Brand inverse href={route(locale, "home")} />
          <p className="mt-4 max-w-[46ch] text-base leading-7 text-[var(--color-on-dark)]">{t.description}</p>
          <p className="mt-4 text-base text-[var(--color-on-dark-muted)]">{locale === "pt" ? siteConfig.location : "Mozambique"}</p>
        </div>
        <div>
          <p className="text-base font-semibold">{t.product}</p>
          <div className="mt-4 grid gap-2 text-base text-[var(--color-on-dark)]">
            <Link className="hover:text-white" href={route(locale, "features")}>{nav.features}</Link>
            <Link className="hover:text-white" href={route(locale, "pricing")}>{nav.pricing}</Link>
            <Link className="hover:text-white" href={solutionPath(locale, "mobile-app")}>{t.mobileApp}</Link>
            <Link className="hover:text-white" href={route(locale, "blog")}>{nav.resources}</Link>
          </div>
        </div>
        <div>
          <p className="text-base font-semibold">{t.solutions}</p>
          <div className="mt-4 grid gap-2 text-base text-[var(--color-on-dark)]">
            {topSolutions.map((solution) => (
              <Link className="hover:text-white" href={solutionPath(locale, solution.id)} key={solution.id}>
                {solution.eyebrow}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-base font-semibold">{t.contacts}</p>
          <div className="mt-4 grid gap-2 text-base text-[var(--color-on-dark)]">
            <Link className="hover:text-white" href={route(locale, "contact")}>{t.demo}</Link>
            <a className="break-all hover:text-white" href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
            <a className="hover:text-white" href={siteConfig.appUrl}>{t.login}</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-djondzo flex flex-col gap-2 py-5 text-sm text-[var(--color-on-dark-muted)] sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Djondzo. {t.rights}</span>
          <span>{t.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
