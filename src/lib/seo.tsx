import type { Metadata } from "next";
import { defaultLocale, localeInfo, localePath, locales, type Locale } from "@/i18n/config";
import { contact, SITE_NAME, SITE_URL } from "./site";

export const absoluteUrl = (path = "/") => new URL(path, SITE_URL).toString();

/** hreflang map for a page: every language version, plus x-default pointing at English. */
export function languageAlternates(path: string) {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeInfo[l].htmlLang] = localePath(l, path);
  languages["x-default"] = localePath(defaultLocale, path);
  return languages;
}

/**
 * Per-page metadata: title, description, canonical URL, hreflang alternates, and a full Open Graph block.
 * Next.js replaces nested fields like `openGraph` instead of merging them, so every page
 * must set its own; otherwise it would inherit the home page's og:title and og:url.
 * The og:image comes from each route's opengraph-image.tsx.
 */
export function pageMetadata({ locale, title, description, path }: { locale: Locale; title: string; description: string; path: string }): Metadata {
  const url = localePath(locale, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: localeInfo[locale].ogLocale,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeInfo[l].ogLocale),
      url,
      title,
      description,
    },
  };
}

/** Stable id so every page's structured data points at the same business entity. */
export const BUSINESS_ID = `${SITE_URL}/#business`;

export const areaServed = ["New Jersey", "New York", "Pennsylvania"].map((name) => ({ "@type": "State", name }));

export function businessJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": BUSINESS_ID,
        name: SITE_NAME,
        alternateName: "YHWH Carpeting LLC",
        description,
        url: absoluteUrl(localePath(locale, "/")),
        logo: absoluteUrl("/apple-icon.png"),
        image: absoluteUrl("/img/hero.webp"),
        email: contact.email,
        telephone: "+1-478-998-8641",
        contactPoint: [
          { "@type": "ContactPoint", telephone: "+1-478-998-8641", contactType: "customer service", description: "Calls and WhatsApp" },
          { "@type": "ContactPoint", telephone: "+1-347-714-0359", contactType: "customer service", description: "Calls" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: contact.address.street,
          addressLocality: contact.address.city,
          addressRegion: contact.address.region,
          postalCode: contact.address.postalCode,
          addressCountry: contact.address.country,
        },
        areaServed,
        availableLanguage: locales.map((l) => localeInfo[l].english),
        knowsAbout: ["Hardwood flooring", "Luxury vinyl plank", "Tile flooring", "Carpet installation", "Epoxy flooring", "Commercial flooring"],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: locales.map((l) => localeInfo[l].htmlLang),
        publisher: { "@id": BUSINESS_ID },
      },
    ],
  };
}

/** Crumb hrefs and the current path must already include the language prefix. */
export function breadcrumbJsonLd(crumbs: { label: string; href?: string }[], currentPath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href ?? currentPath),
    })),
  };
}

export function faqJsonLd(items: { q: string; a?: string }[]) {
  // Only questions with a real answer: the generic fallback text is not an answer.
  const answered = items.filter((f): f is { q: string; a: string } => Boolean(f.a));
  if (!answered.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: answered.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Renders structured data, escaping `<` so content can never close the script tag. */
export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
