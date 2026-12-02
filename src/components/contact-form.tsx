"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export function ContactForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const t = getMessages(locale).contact;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const school = String(form.get("school") || "");
    const phone = String(form.get("phone") || "");
    const message = String(form.get("message") || "");

    const subject = encodeURIComponent(`${t.emailSubject} — ${school || name}`);
    const body = encodeURIComponent(
      `${t.emailName}: ${name}\n${t.emailSchool}: ${school}\n${t.emailPhone}: ${phone}\n\n${t.emailMessage}:\n${message}`,
    );

    setSent(true);
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="surface p-6 sm:p-8">
      <div className="mb-6 border-b border-[var(--color-border)] pb-5">
        <h2 className="ui-h2">{t.formTitle}</h2>
        <p className="ui-body mt-2">{t.formDescription}</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-label">
          {t.name}
          <input name="name" required autoComplete="name" className="form-control mt-2" placeholder={t.namePlaceholder} />
        </label>
        <label className="form-label">
          {t.school}
          <input name="school" required autoComplete="organization" className="form-control mt-2" placeholder={t.schoolPlaceholder} />
        </label>
        <label className="form-label sm:col-span-2">
          {t.phone}
          <input name="phone" type="tel" autoComplete="tel" className="form-control mt-2" placeholder="+258 84 000 0000" />
        </label>
        <label className="form-label sm:col-span-2">
          {t.needs}
          <textarea name="message" rows={5} className="form-control mt-2 min-h-[128px] py-3" placeholder={t.needsPlaceholder} />
        </label>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        {t.prepareEmail}<ArrowRight size={16} />
      </button>

      <div aria-live="polite">
        {sent && (
          <p className="mt-4 flex items-start gap-2 text-base leading-6 text-[var(--color-text-secondary)]">
            <CheckCircle2 size={16} className="mt-1 shrink-0 text-[var(--color-success)]" />
            {t.emailReady}
          </p>
        )}
      </div>
    </form>
  );
}
