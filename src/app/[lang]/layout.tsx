import type { Metadata, Viewport } from "next";
import { Archivo, Inter_Tight } from "next/font/google";
import { Interactions } from "@/components/motion/Interactions";
import { SmoothScroll } from "@/components/motion/MotionProvider";
import { INTRO_KEY, LANG_SWITCH_KEY } from "@/components/motion/constants";
import { Preloader } from "@/components/motion/Preloader";
import { localeInfo, locales } from "@/i18n/config";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { getContent } from "@/i18n/server";
import { businessJsonLd, JsonLd } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "../globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Archivo has no Cyrillic. Russian and Ukrainian letters fall through to Inter Tight, a close grotesque;
// its unicode-range limits it to Cyrillic, so pages in other languages never download it.
const cyrillic = Inter_Tight({
  variable: "--font-cyrillic",
  subsets: ["cyrillic"],
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Site-wide fallbacks only. Each page sets its own title, description, canonical URL, and Open Graph
// block through pageMetadata(); a canonical here would leak into pages that don't (e.g. the 404).
export async function generateMetadata(): Promise<Metadata> {
  const { locale, c } = await getContent();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: c.common.meta.defaultTitle, template: "%s" },
    description: c.common.meta.homeDescription,
    applicationName: SITE_NAME,
    openGraph: { type: "website", siteName: SITE_NAME, locale: localeInfo[locale].ogLocale },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export const viewport: Viewport = {
  themeColor: "#263028",
  // Lets the mobile CTA bar pad itself clear of the iPhone home indicator (env(safe-area-inset-bottom))
  viewportFit: "cover",
};

// Runs before first paint: enables JS-only start states and decides whether the intro plays.
// After a language switch (a full page load) the page starts under the curtain, which lifts once the
// choreography is ready, so the hero never sits frozen while the new page's scripts load.
const bootScript = `(function(){var d=document.documentElement;d.classList.add("js","no-curtain");try{var s=sessionStorage,m=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=s.getItem("${LANG_SWITCH_KEY}");s.removeItem("${LANG_SWITCH_KEY}");if(m)return;if(!s.getItem("${INTRO_KEY}"))d.classList.add("is-loading");else if(l)d.classList.add("lang-switch");}catch(e){}})();`;

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const { locale, c } = await getContent();
  return (
    <html
      lang={localeInfo[locale].htmlLang}
      className={`${archivo.variable} ${cyrillic.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before React hydrates */}
      <body className="min-h-full font-sans" suppressHydrationWarning>
        <LocaleProvider locale={locale}>
          <Preloader tagline={c.common.preloader} />
          {/* Business + website entities; page-level data (breadcrumbs, services, FAQs) references them by @id */}
          <JsonLd data={businessJsonLd(locale, c.common.meta.businessDescription)} />
          <SmoothScroll />
          <Interactions />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
