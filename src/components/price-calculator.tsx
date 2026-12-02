"use client";

import { useMemo, useState } from "react";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

const presets = [100, 300, 500, 1000];

export function PriceCalculator({ locale }: { locale: Locale }) {
  const [students, setStudents] = useState(300);
  const t = getMessages(locale).price;
  const numberLocale = locale === "pt" ? "pt-MZ" : "en-US";
  const total = useMemo(
    () => Math.max(0, students) * siteConfig.pricePerStudent,
    [students],
  );

  return (
    <section className="surface p-0" aria-labelledby="price-calculator-title">
      <div className="price-test-heading">
        <p className="context-label">{t.quickTest}</p>
        <h3 id="price-calculator-title" className="ui-h2 mt-2">{t.calculatorTitle}</h3>
        <p className="ui-body mt-3">{t.calculatorDescription}</p>
      </div>

      <div className="price-preset-grid" aria-label={t.studentsExamples}>
        {presets.map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setStudents(preset)}
            aria-pressed={students === preset}
            className="price-preset"
          >
            {preset.toLocaleString(numberLocale)} {t.students}
          </button>
        ))}
      </div>

      <div className="price-calculator-grid">
        <div>
          <label className="form-label" htmlFor="students">{t.studentCount}</label>
          <input
            id="students"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={students}
            onChange={(event: { target: { value: string } }) => setStudents(Number(event.target.value) || 0)}
            className="form-control mt-2"
          />
        </div>

        <dl className="price-total-panel">
          <dt className="text-base font-medium text-[var(--color-text-secondary)]">{t.monthlyEstimate}</dt>
          <dd className="price-total-value">{new Intl.NumberFormat(numberLocale).format(total)} MT</dd>
          <dd className="mt-2 text-base leading-6 text-[var(--color-text-muted)]">
            {students.toLocaleString(numberLocale)} {t.students} × {siteConfig.pricePerStudent} MT
          </dd>
        </dl>
      </div>

      <p className="mt-5 text-center text-[0.9375rem] leading-6 text-[var(--color-text-muted)]">{t.estimateNote}</p>
    </section>
  );
}
