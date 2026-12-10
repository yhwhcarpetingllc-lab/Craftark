import { contentFor } from "@/i18n/content";
import { ogContentType, ogImage, ogLocale, ogSize } from "@/lib/og";

export const alt = "YHWH TRUERISE";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const locale = await ogLocale(params);
  const og = contentFor(locale).servicesPage.og;
  return ogImage({ locale, eyebrow: og.eyebrow, title: og.title, image: "/img/pages/services-hero.webp" });
}
