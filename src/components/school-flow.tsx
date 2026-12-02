import type { CSSProperties } from "react";
import {
  BadgeDollarSign,
  CalendarCheck2,
  GraduationCap,
  Smartphone,
  UserRoundCheck,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

const icons = [UserRoundCheck, GraduationCap, CalendarCheck2, BadgeDollarSign, Smartphone];

export function SchoolFlow({ locale }: { locale: Locale }) {
  const t = getMessages(locale).schoolFlow;
  const steps = t.steps.map(([label, text], index) => ({
    label,
    text,
    icon: icons[index],
  }));

  return (
    <div className="school-flow" aria-label={t.aria}>
      <div className="school-flow-line" aria-hidden="true" />
      <ol className="school-flow-grid">
        {steps.map(({ icon: Icon, label, text }, index) => (
          <li
            key={label}
            className="school-flow-step"
            style={{ "--flow-delay": `${index * 70}ms` } as CSSProperties}
          >
            <div className="school-flow-node" aria-hidden="true"><Icon size={18} /></div>
            <h3 className="ui-h3 mt-4">{label}</h3>
            <p className="mt-2 max-w-[32ch] text-base leading-7 text-[var(--color-text-secondary)]">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
