import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

export function FAQ({ locale }: { locale: Locale }) {
  const faqs = getMessages(locale).faq.map(([q, a]) => ({ q, a }));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="border-y border-[var(--color-border)]">
        {faqs.map((item, index) => (
          <details key={item.q} className={`group ${index ? "border-t border-[var(--color-border)]" : ""}`}>
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-base font-medium text-[var(--color-text)] [&::-webkit-details-marker]:hidden">
              {item.q}
              <span className="text-xl font-normal text-[var(--color-text-muted)] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="max-w-[72ch] pb-5 pr-10 text-base leading-7 text-[var(--color-text-secondary)]">{item.a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
