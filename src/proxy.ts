import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, type Locale } from "./i18n/config";

/** Best match between the browser's Accept-Language list and our languages ("pt-BR" → pt, "uk-UA" → uk). */
function preferredLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { base: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  const match = ranked.find((r) => isLocale(r.base));
  return match ? (match.base as Locale) : defaultLocale;
}

/**
 * English keeps the original URLs (/about is served from /en/about behind the scenes);
 * other languages use a prefix (/es/about). Visitors on an English URL who chose, or whose
 * browser prefers, another language are sent to that language's version.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];
  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;

  // English og:image URLs keep the /en prefix (metadata routes can't drop it); serve them as-is,
  // since some social crawlers won't follow a redirect for the preview image.
  if (first === defaultLocale && pathname.endsWith("/opengraph-image")) return NextResponse.next();

  // /en/... is the internal path behind English pages: send visitors to the clean URL.
  // The language switcher links here to pick English, so remember that choice on the way.
  // 307, not 308: a cached permanent redirect would skip this proxy and never update the cookie.
  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return remember(NextResponse.redirect(url, 307), defaultLocale, chosen);
  }

  // A prefixed URL is an explicit language: remember it, so unprefixed links later stay in it
  if (isLocale(first)) return remember(NextResponse.next(), first, chosen);

  const locale = isLocale(chosen) ? chosen : preferredLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  if (locale !== defaultLocale) {
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url, 307);
  }
  url.pathname = `/${defaultLocale}${pathname}`;
  return NextResponse.rewrite(url);
}

function remember(response: NextResponse, locale: Locale, current: string | undefined) {
  if (current !== locale) {
    response.cookies.set(LOCALE_COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  }
  return response;
}

export const config = {
  // Pages only: skip Next internals, the API, and files (anything with an extension: icons, sitemap.xml…)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
