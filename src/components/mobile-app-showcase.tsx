"use client";

import Image from "next/image";
import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";

const ids = ["inicio", "calendario", "tarefas", "notas", "financeiro", "mediateca"] as const;

export function MobileAppShowcase({ locale }: { locale: Locale }) {
  const t = getMessages(locale).mobile;
  const screens = t.screens.map(([label, title, text], index) => ({
    id: ids[index],
    label,
    title,
    text,
    image: `/product/mobile/${ids[index]}.webp`,
  }));

  const [activeId, setActiveId] = useState("inicio");
  const active = screens.find((item) => item.id === activeId) ?? screens[0];

  return (
    <div className="mobile-app-showcase">
      <div className="mobile-app-tabs" aria-label={t.aria}>
        {screens.map((screen) => (
          <button
            key={screen.id}
            type="button"
            className="mobile-app-tab"
            aria-pressed={active.id === screen.id}
            onClick={() => setActiveId(screen.id)}
          >
            {screen.label}
          </button>
        ))}
      </div>

      <div className="mobile-app-stage">
        <div className="mobile-app-device-wrap">
          <div className="mobile-app-device">
            <Image
              key={active.id}
              src={active.image}
              alt={`Djondzo student app — ${active.label}`}
              width={560}
              height={1276}
              sizes="(max-width: 720px) 86vw, 355px"
              priority={active.id === "inicio"}
            />
          </div>
        </div>

        <div className="mobile-app-copy">
          <p className="context-label">Djondzo Mobile · {active.label}</p>
          <h3 className="mt-3">{active.title}</h3>
          <p>{active.text}</p>
          <div className="mt-6 border-t border-[var(--color-border)] pt-5">
            <p className="text-base font-medium text-[var(--color-text)]">{t.common}</p>
            {locale === "en" && (
              <p className="mt-2 text-sm leading-6 text-[var(--color-text-muted)]">{t.screenshotNote}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
