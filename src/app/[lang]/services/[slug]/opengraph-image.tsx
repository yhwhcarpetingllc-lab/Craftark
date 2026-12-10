import { contentFor } from "@/i18n/content";
import { ogContentType, ogImage, ogLocale, ogSize } from "@/lib/og";
import { services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export const alt = "YHWH TRUERISE";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const locale = await ogLocale(params);
  const { slug } = await params;
  const c = contentFor(locale);
  return ogImage({ locale, eyebrow: c.common.og.serviceEyebrow, title: c.services[slug]?.title ?? c.common.og.servicesFallback, image: `/img/services/${slug}-hero.webp` });
}
