import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { isLocale, type Locale } from "@/i18n/config";
import { contentFor } from "@/i18n/content";

/**
 * Social preview card (1200×630) shared by every route's opengraph-image.tsx:
 * the page's photo under a dark green wash, with the logo, eyebrow and title centered.
 * Centered so WhatsApp's square thumbnail (the middle 630×630) still shows the logo and title.
 * Served as JPEG, not WebP (which some apps, like LinkedIn and older WhatsApp, won't show) nor PNG
 * (over 1 MB with a photo; WhatsApp skips previews above roughly 600 KB).
 */
const logo = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), "public/icons/logo-sage.svg")).toString("base64")}`;

// Inter Tight in every language: the built-in font has no bold and no Cyrillic.
const font = (weight: 400 | 700) => readFileSync(join(process.cwd(), `src/assets/fonts/InterTight-${weight}.ttf`));
const fonts = () => [
  { name: "Inter Tight", data: font(400), weight: 400 as const, style: "normal" as const },
  { name: "Inter Tight", data: font(700), weight: 700 as const, style: "normal" as const },
];

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/jpeg";

/** The [lang] segment of an opengraph-image route (Route Handlers can't read root params directly). */
export async function ogLocale(params: Promise<{ lang: string }>): Promise<Locale> {
  const { lang } = await params;
  return isLocale(lang) ? lang : "en";
}

/** The card renderer can't read WebP, so the photo is cropped to the card and re-encoded as JPEG. */
async function photoDataUrl(publicPath: string) {
  try {
    const jpeg = await sharp(join(process.cwd(), "public", publicPath))
      .resize(ogSize.width, ogSize.height, { fit: "cover" })
      .jpeg({ quality: 82 })
      .toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null; // a missing photo falls back to the plain green card
  }
}

const SAGE = "#a8c686";

export async function ogImage({ locale, eyebrow, title, image = "/img/hero.webp" }: { locale: Locale; eyebrow: string; title: string; image?: string }) {
  const jpeg = await renderCard(locale, eyebrow, title, image);
  return new Response(jpeg, {
    headers: { "Content-Type": ogContentType, "Cache-Control": "public, max-age=0, must-revalidate" },
  });
}

/**
 * Cached so prerendered routes (services/[slug]) may run sharp: with cacheComponents, uncached
 * async IO during prerendering fails the route. The card only changes when the code or photos do.
 */
async function renderCard(locale: Locale, eyebrow: string, title: string, image: string): Promise<Uint8Array<ArrayBuffer>> {
  "use cache";
  const og = contentFor(locale).common.og;
  const photo = await photoDataUrl(image);
  const titleSize = title.length > 48 ? 58 : title.length > 32 ? 66 : 76;
  const card = new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#263028",
          color: "#ffffff",
          fontFamily: "Inter Tight",
        }}
      >
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element -- ImageResponse only renders plain <img>
          <img src={photo} width={ogSize.width} height={ogSize.height} alt="" style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        )}
        {/* Dark wash so white text stays readable on light photos */}
        <div
          style={{
            position: "absolute",
            top: 0, left: 0, width: "100%", height: "100%",
            display: "flex",
            background: "linear-gradient(180deg, rgba(22,29,24,0.58) 0%, rgba(22,29,24,0.76) 45%, rgba(22,29,24,0.84) 100%)",
          }}
        />
        {/* Sage frame */}
        <div style={{ position: "absolute", top: 28, left: 28, right: 28, bottom: 28, display: "flex", border: "2px solid rgba(168,198,134,0.45)", borderRadius: 18 }} />

        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "76px 110px 70px",
            textAlign: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only renders plain <img> */}
          <img src={logo} width={300} height={58} alt="" />

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                padding: "9px 22px",
                borderRadius: 999,
                background: "rgba(168,198,134,0.16)",
                border: `1.5px solid ${SAGE}`,
                fontSize: 22,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: SAGE,
              }}
            >
              {eyebrow}
            </div>
            <div style={{ marginTop: 26, fontSize: titleSize, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2, maxWidth: 960, textAlign: "center" }}>
              {title}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", fontSize: 24, color: "#dfe3d3" }}>
            <span>{og.states}</span>
            <span style={{ display: "flex", width: 8, height: 8, borderRadius: 999, background: SAGE, margin: "0 22px" }} />
            <span style={{ color: SAGE, fontWeight: 700 }}>{og.freeEstimate}</span>
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: fonts() },
  );
  const jpeg = await sharp(Buffer.from(await card.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
  return new Uint8Array(jpeg);
}
