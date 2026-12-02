"use client";

import Link from "next/link";
import { Languages, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Brand } from "@/components/brand";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import {
  isSolutionPath,
  route,
  solutionPath,
  translatePath,
} from "@/i18n/routing";

export function Header({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const t = getMessages(locale).nav;
  const targetLocale: Locale = locale === "pt" ? "en" : "pt";

  const navigation = [
    { href: route(locale, "features"), label: t.features, features: true },
    { href: solutionPath(locale, "for-schools"), label: t.forSchools },
    { href: route(locale, "pricing"), label: t.pricing },
    { href: route(locale, "blog"), label: t.resources },
  ];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string, features = false) => {
    if (features && isSolutionPath(pathname, locale)) return true;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const languageHref = translatePath(pathname, targetLocale);

  return (
    <header className="site-header-glass sticky top-0 z-50">
      <div className="site-header-inner container-djondzo flex items-center justify-between gap-4">
        <Brand compact href={route(locale, "home")} />

        <nav className="hidden items-stretch lg:flex" aria-label={t.mainNav}>
          {navigation.map((item) => {
            const active = isActive(item.href, item.features);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-11 items-center px-3 text-base font-medium transition-colors duration-150 ${
                  active
                    ? "text-[var(--color-action)] after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-[var(--color-action)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={route(locale, "contact")}
            aria-current={
              isActive(route(locale, "contact")) ? "page" : undefined
            }
            className={`relative flex min-h-11 items-center px-3 text-base font-medium transition-colors duration-150 ${
              isActive(route(locale, "contact"))
                ? "text-[var(--color-action)] after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-[var(--color-action)]"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
            }`}
          >
            {t.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={languageHref}
            hrefLang={targetLocale === "pt" ? "pt-MZ" : "en"}
            aria-label={t.switchLanguage}
            className="inline-flex min-h-11 items-center gap-2 rounded-[10px] px-3 text-sm font-semibold text-[var(--color-text-secondary)] transition-colors hover:bg-white/70 hover:text-[var(--color-text)]"
          >
            <Languages size={17} aria-hidden="true" />
            {targetLocale.toUpperCase()}
          </Link>
          <a
            href={siteConfig.appUrl}
            className="btn-tertiary hidden md:inline-flex"
          >
            {t.login}
          </a>
          <Link
            href={route(locale, "contact")}
            className="btn-secondary hidden sm:inline-flex"
          >
            {t.demo}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((value: boolean) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px]  bg-white/70 text-[var(--color-text)] transition-colors duration-150 hover:border-[var(--color-border-strong)] hover:bg-white lg:hidden"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-navigation"
          className="site-header-mobile-glass mobile-menu-enter border-t border-[var(--color-border)] lg:hidden"
        >
          <div className="container-djondzo py-3">
            <nav
              className="divide-y divide-[var(--color-border)]"
              aria-label={t.mobileNav}
            >
              {[
                ...navigation,
                {
                  href: route(locale, "contact"),
                  label: t.contact,
                  features: false,
                },
              ].map((item) => {
                const active = isActive(item.href, Boolean(item.features));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center justify-between py-3 text-base font-medium ${
                      active
                        ? "text-[var(--color-action)]"
                        : "text-[var(--color-text)]"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span className="ui-caption text-[var(--color-action)]">
                        {t.current}
                      </span>
                    )}
                  </Link>
                );
              })}
              <Link
                href={languageHref}
                hrefLang={targetLocale === "pt" ? "pt-MZ" : "en"}
                className="flex min-h-12 items-center justify-between py-3 text-base font-medium text-[var(--color-text)]"
              >
                {targetLocale === "en" ? "English" : "Português"}
                <Languages size={18} aria-hidden="true" />
              </Link>
              <a
                href={siteConfig.appUrl}
                className="flex min-h-12 items-center py-3 text-base font-medium text-[var(--color-text)]"
              >
                {t.loginMobile}
              </a>
            </nav>
            <Link
              href={route(locale, "contact")}
              className="btn-primary mt-3 w-full"
            >
              {t.demo}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
