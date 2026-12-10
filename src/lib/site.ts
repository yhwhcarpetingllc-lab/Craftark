export const contact = {
  phone: "(478) 998-8641",
  phoneHref: "tel:+14789988641",
  /** Second call-only line (not on WhatsApp) */
  phone2: "(347) 714-0359",
  phone2Href: "tel:+13477140359",
  /** WhatsApp is on the main number, (478) 998-8641 */
  whatsappHref: "https://wa.me/14789988641",
  email: "yhwhcarpetingllc@gmail.com",
  /** Mailing address (mailbox, not a storefront). Shown in the footer and in the business schema. */
  address: {
    street: "1077 North Avenue #6081",
    city: "Elizabeth",
    region: "NJ",
    postalCode: "07201",
    country: "US",
  },
  /** Opens the mailing address in Google Maps (the app on phones) */
  mapsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("1077 North Avenue #6081, Elizabeth, NJ 07201")}`,
};

/** Main menu. Labels come from content/common.ts (nav), in the visitor's language. */
export const navLinks = [
  { key: "services", href: "/services" },
  { key: "supplyInstall", href: "/supply-install" },
  { key: "commercial", href: "/commercial" },
  { key: "ourWork", href: "/our-work" },
  { key: "about", href: "/about" },
] as const;

/** Internal paths are written without a language prefix; components/i18n Link adds it. */
export const ESTIMATE_HREF = "/#estimate";

export const serviceHref = (slug: string) => `/services/${slug}`;

/** Production URL, used for canonical links, the sitemap, and social previews. Set NEXT_PUBLIC_SITE_URL when deploying. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://yhwhtruerise.com").replace(/\/$/, "");

export const SITE_NAME = "YHWH TRUERISE";

/** Shown as <lastmod> in the sitemap. Update it when page content changes so search engines recrawl. */
export const CONTENT_UPDATED = "2026-12-08";
