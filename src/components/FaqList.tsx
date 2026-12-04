import { getContent } from "@/i18n/server";
import { faqJsonLd, JsonLd } from "@/lib/seo";
import { FaqAccordion, type FaqItem } from "./FaqAccordion";

export type { FaqItem };

/** FAQ accordion plus its FAQPage structured data. Items arrive already in the page's language. */
export async function FaqList({ items }: { items: FaqItem[] }) {
  const { c } = await getContent();
  const f = c.common.faq;
  return (
    <>
      <JsonLd data={faqJsonLd(items)} />
      <FaqAccordion items={items} fallback={{ before: f.fallbackBefore, link: f.fallbackLink, after: f.fallbackAfter }} />
    </>
  );
}
