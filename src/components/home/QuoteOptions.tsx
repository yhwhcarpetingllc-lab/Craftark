import Link from "@/i18n/Link";
import { getContent } from "@/i18n/server";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton, ArrowChip, Eyebrow } from "../ui";

export async function QuoteOptions() {
  const { c } = await getContent();
  const q = c.home.quote;
  return (
    <section className="bg-stone py-[74px]">
      <div className="wrap">
        <div className="grid gap-12 rounded-[4px] bg-white px-6 py-10 sm:px-14 sm:py-[60px] lg:grid-cols-[1fr_520px] lg:gap-16">
          <div>
            <Eyebrow>{q.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-[498px] text-[clamp(36px,3.6vw,52px)] leading-[1.04] font-bold tracking-[-0.025em]">
              {q.title}
            </h2>
            <p className="mt-5 max-w-[451px] text-[17px] leading-[26.4px] text-muted">
              {q.text}
            </p>
            <div className="mt-9 flex flex-wrap gap-2.5">
              <ArrowButton href={ESTIMATE_HREF}>{q.primary}</ArrowButton>
              <ArrowButton href={ESTIMATE_HREF} variant="outline">
                {q.secondary}
              </ArrowButton>
            </div>
          </div>

          <ul className="self-start lg:pt-2.5">
            {c.home.quoteOptions.map((o) => (
              <li key={o.title} className="border-b border-line">
                <Link href={ESTIMATE_HREF} className="group flex items-center justify-between gap-6 py-[14px]">
                  <span>
                    <span className="block text-[17.5px] leading-[27px] font-bold tracking-[-0.2px]">{o.title}</span>
                    <span className="mt-0.5 block text-[14px] leading-[21.7px] text-muted">{o.text}</span>
                  </span>
                  <ArrowChip className="size-[34px] shrink-0 bg-ink text-[16px] text-white" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
