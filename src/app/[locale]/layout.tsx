import type { Metadata, Viewport } from "next";
import { Sora, DM_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { localizedSite, siteConfig } from "@/config/site";
import { isLocale, locales, type Locale } from "@/i18n/config";
import { route } from "@/i18n/routing";

const headingFont = Sora({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const locale = rawLocale as Locale;
  const local = localizedSite(locale);
  const home = `${siteConfig.url}${route(locale, "home")}`;
  const title =
    locale === "pt"
      ? "Djondzo Escolar — Sistema de Gestão Escolar em Moçambique"
      : "Djondzo School — School Management System in Mozambique";

  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: "%s | Djondzo" },
    description: local.description,
    applicationName: siteConfig.name,
    authors: [{ name: "Djondzo" }],
    creator: "Djondzo",
    publisher: "Djondzo",
    category: "education",
    alternates: {
      canonical: home,
      languages: {
        "pt-MZ": `${siteConfig.url}${route("pt", "home")}`,
        en: `${siteConfig.url}${route("en", "home")}`,
        "x-default": `${siteConfig.url}${route("pt", "home")}`,
      },
    },
    openGraph: {
      type: "website",
      locale: local.locale,
      url: home,
      siteName: siteConfig.name,
      title,
      description: local.description,
    },
    twitter: { card: "summary_large_image", title, description: local.description },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#155DFC",
  colorScheme: "light",
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;

  return (
    <html
      lang={locale === "pt" ? "pt-MZ" : "en"}
      className={`${headingFont.variable} ${bodyFont.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          {locale === "pt" ? "Saltar para o conteúdo" : "Skip to content"}
        </a>
        <JsonLd locale={locale} />
        <Header locale={locale} />
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  );
}
