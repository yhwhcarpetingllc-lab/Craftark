import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { isLocale, type Locale } from "@/i18n/config";
import { contentFor } from "@/i18n/content";

/**
 * Social preview card (1200×630 PNG) shared by every route's opengraph-image.tsx.
 * PNG rather than the site's WebP photos, which some apps (LinkedIn, older WhatsApp) won't show.
 */
const logo = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), "public/icons/logo-sage.svg")).toString("base64")}`;

// The built-in font has no Cyrillic; Inter Tight (the site's Cyrillic fallback) covers Russian and Ukrainian.
const font = (weight: 400 | 700) => readFileSync(join(process.cwd(), `src/assets/fonts/InterTight-${weight}.ttf`));
const cyrillicFonts = () => [
  { name: "Inter Tight", data: font(400), weight: 400 as const, style: "normal" as const },
  { name: "Inter Tight", data: font(700), weight: 700 as const, style: "normal" as const },
];

export const ogSize = { width: 1200, height: 630 };

/** The [lang] segment of an opengraph-image route (Route Handlers can't read root params directly). */
export async function ogLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  return isLocale(lang) ? lang : "en";
}

export function ogImage({ locale, eyebrow, title }: { locale: Locale; eyebrow: string; title: string }) {
  const og = contentFor(locale).common.og;
  const cyrillic = locale === "ru" || locale === "uk";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#263028",
          borderLeft: "16px solid #a8c686",
          padding: "64px 80px",
          color: "#ffffff",
          ...(cyrillic ? { fontFamily: "Inter Tight" } : {}),
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only renders plain <img> */}
        <img src={logo} width={285} height={55} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#a8c686" }}>{eyebrow}</div>
          <div style={{ marginTop: 18, fontSize: title.length > 40 ? 64 : 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#b8bca7" }}>
          <span>{og.states}</span>
          <span>{og.freeEstimate}</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: cyrillic ? cyrillicFonts() : undefined },
  );
}
