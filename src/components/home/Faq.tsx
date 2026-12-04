import { getContent } from "@/i18n/server";
import { contact, ESTIMATE_HREF } from "@/lib/site";
import { FaqList } from "../FaqList";
import { ArrowButton, Eyebrow } from "../ui";

export async function Faq() {
  const { c } = await getContent();
  const t = c.home.faq;
  return (
    <section id="faq" className="scroll-mt-6 bg-stone py-16 lg:py-[88px]">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_682px] lg:gap-10">
        {/* Sticks beside the long question list on desktop until the section ends */}
        <div className="pt-1 lg:sticky lg:top-28 lg:self-start">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          {/* Wide enough that longer translations ("Preguntas y respuestas.") wrap between words, not mid-word */}
          <h2 className="h-section-sm mt-4 max-w-[480px] text-balance">{t.title}</h2>
          <p className="mt-[14px] max-w-[444px] text-[17px] leading-[26.4px] text-muted">
            {t.text}
          </p>
          <div className="mt-[25px] flex flex-wrap gap-2.5">
            <ArrowButton href={ESTIMATE_HREF}>{c.common.buttons.askAboutProject}</ArrowButton>
            {/* Every FAQ is already listed here, so the second action is a direct line instead of "All FAQs" */}
            <ArrowButton href={contact.whatsappHref} variant="outline">
              {t.whatsapp}
            </ArrowButton>
          </div>
        </div>

        <FaqList items={Object.values(c.faq)} />
      </div>
    </section>
  );
}
