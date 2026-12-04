/**
 * Languages the site is published in. English is the default and keeps the original, unprefixed URLs
 * (/about); every other language lives under its own prefix (/es/about, /ru/about…).
 * Safe to import from the proxy, server, and client code: no Node or React APIs here.
 */
export const locales = ["en", "es", "pt", "ru", "uk"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string | undefined | null): value is Locale => locales.includes(value as Locale);

/**
 * Remembers the visitor's choice; the proxy reads it on unprefixed URLs and sets it on prefixed ones.
 * A site-specific name: the common "NEXT_LOCALE" can collide with a cookie another app left on the same host
 * (an HttpOnly one can't be overwritten from the page), which pinned visitors to the wrong language.
 */
export const LOCALE_COOKIE = "yt_locale";

export const localeInfo: Record<
  Locale,
  {
    /** Name in the language itself, as shown in the switcher. */
    native: string;
    /** Name in English, a small hint under the native name. */
    english: string;
    /** Short badge text (Ukrainian shows the familiar "UA" instead of its ISO code "uk"). */
    badge: string;
    /** <html lang> and hreflang. */
    htmlLang: string;
    /** og:locale */
    ogLocale: string;
  }
> = {
  en: { native: "English", english: "English", badge: "EN", htmlLang: "en-US", ogLocale: "en_US" },
  es: { native: "Español", english: "Spanish", badge: "ES", htmlLang: "es", ogLocale: "es_US" },
  pt: { native: "Português", english: "Portuguese", badge: "PT", htmlLang: "pt-BR", ogLocale: "pt_BR" },
  ru: { native: "Русский", english: "Russian", badge: "RU", htmlLang: "ru", ogLocale: "ru_RU" },
  uk: { native: "Українська", english: "Ukrainian", badge: "UA", htmlLang: "uk", ogLocale: "uk_UA" },
};

/**
 * Adds the language prefix to an internal path: ("es", "/about") → "/es/about", ("es", "/#faq") → "/es#faq".
 * External links, mailto/tel, and in-page anchors are returned unchanged.
 */
export function localePath(locale: Locale, path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#") || path.startsWith("/?")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** Splits "/es/about" into { locale: "es", path: "/about" }; unprefixed paths are English. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const first = pathname.split("/")[1];
  if (isLocale(first) && first !== defaultLocale) {
    return { locale: first, path: pathname.slice(first.length + 1) || "/" };
  }
  return { locale: defaultLocale, path: pathname };
}
