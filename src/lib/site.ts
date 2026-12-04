export const contact = {
  phone: "(478) 998-8641",
  phoneHref: "tel:+14789988641",
  /** Same number on WhatsApp */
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
};

/** Main menu. Labels come from content/common.ts (nav), in the visitor's language. */
export const navLinks = [
  { key: "services", href: "/services" },
  { key: "supplyInstall", href: "/supply-install" },
  { key: "commercial", href: "/commercial" },
  // There is no "Our Work" page in Figma yet; it points to the project videos on the home page.
  { key: "ourWork", href: "/#work" },
  { key: "about", href: "/about" },
] as const;

/** Internal paths are written without a language prefix; components/i18n Link adds it. */
export const ESTIMATE_HREF = "/#estimate";

export const serviceHref = (slug: string) => `/services/${slug}`;

/** Production URL, used for canonical links, the sitemap, and social previews. Set NEXT_PUBLIC_SITE_URL when deploying. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://yhwhtruerise.com").replace(/\/$/, "");

export const SITE_NAME = "YHWH TRUERISE";

/** Shown as <lastmod> in the sitemap. Update it when page content changes so search engines recrawl. */
export const CONTENT_UPDATED = "2026-12-03";
