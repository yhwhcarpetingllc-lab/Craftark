// Contact details are placeholders copied from the Figma file. Replace before launch.
export const contact = {
  phone: "(000) 000-0000",
  phoneHref: "tel:+10000000000",
  email: "email@yhwhtruerise.com",
  location: "New Jersey, USA",
};

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Supply & Install", href: "/supply-install" },
  { label: "Commercial", href: "/commercial" },
  // There is no "Our Work" page in Figma yet; it points to the project videos on the home page.
  { label: "Our Work", href: "/#work" },
  { label: "About", href: "/about" },
];

export const ESTIMATE_HREF = "/#estimate";

export const serviceHref = (slug: string) => `/services/${slug}`;

/** Production URL, used for canonical links, the sitemap, and social previews. Set NEXT_PUBLIC_SITE_URL when deploying. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yhwhtruerise.com";
