import { localizedSite, siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";
import { route } from "@/i18n/routing";

export function JsonLd({ locale }: { locale: Locale }) {
  const local = localizedSite(locale);
  const homeUrl = `${siteConfig.url}${route(locale, "home")}`;
  const offerDescription =
    locale === "pt"
      ? "Preço base por aluno cadastrado por mês."
      : "Base price per registered student per month.";

  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteConfig.shortName,
      url: homeUrl,
      description: local.description,
      logo: `${siteConfig.url}/icon.svg`,
      areaServed: { "@type": "Country", name: "Mozambique" },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: siteConfig.name,
      url: homeUrl,
      inLanguage: local.language,
      description: local.description,
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: siteConfig.name,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web, Android",
      url: homeUrl,
      description: local.description,
      offers: {
        "@type": "Offer",
        priceCurrency: siteConfig.currency,
        price: String(siteConfig.pricePerStudent),
        description: offerDescription,
      },
    },
  ];

  return <>{data.map((item, index) => (
    <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
  ))}</>;
}
