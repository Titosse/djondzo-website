import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { route } from "@/i18n/routing";

export function CTA({ locale }: { locale: Locale }) {
  const t = getMessages(locale).cta;

  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-text)] py-12 text-white sm:py-16">
      <div className="container-djondzo text-center">
        <div className="mx-auto max-w-[760px]">
          <h2 className="ui-h2 !text-white">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-[68ch] text-lg leading-[1.6] text-[var(--color-on-dark)]">{t.description}</p>
          <p className="mt-4 text-base text-[var(--color-on-dark-muted)]">{t.details}</p>
          <Link href={route(locale, "contact")} className="btn-primary link-arrow mt-7 w-full sm:w-auto">
            {t.button}<ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
