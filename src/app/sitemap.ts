import type { MetadataRoute } from "next";
import { localePath, locales } from "@/i18n/config";
import { servicePages } from "@/lib/service-pages";
import { languageAlternates } from "@/lib/seo";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";

/** Every page in every language, each entry listing its translations (hreflang) for search engines. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED;
  const absolute = (map: Record<string, string>) => Object.fromEntries(Object.entries(map).map(([k, v]) => [k, `${SITE_URL}${v}`]));
  const pages = [
    ...["/", "/services", "/supply-install", "/commercial", "/process", "/about", "/our-work"].map((path) => ({
      path,
      priority: path === "/" ? 1 : 0.8,
      images: undefined as string[] | undefined,
    })),
    ...servicePages.map((s) => ({
      path: `/services/${s.slug}`,
      priority: 0.7,
      images: [`${SITE_URL}/img/services/${s.slug}-hero.webp`],
    })),
  ];
  return pages.flatMap(({ path, priority, images }) =>
    locales.map((locale) => ({
      url: `${SITE_URL}${localePath(locale, path) === "/" ? "" : localePath(locale, path)}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: absolute(languageAlternates(path)) },
      ...(images ? { images } : {}),
    })),
  );
}
