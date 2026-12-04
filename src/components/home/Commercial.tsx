import Image from "next/image";
import { getContent } from "@/i18n/server";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton, CheckItem, Eyebrow } from "../ui";

export async function Commercial() {
  const { c } = await getContent();
  const t = c.home.commercial;
  const audiences = [c.home.audiences.pm, c.home.audiences.gc];
  return (
    <section id="commercial" className="scroll-mt-6 py-16 lg:py-[87px]">
      <div className="wrap grid gap-12 lg:grid-cols-[604px_1fr] lg:gap-[57px]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-placeholder lg:aspect-auto lg:min-h-[420px]">
          <Image
            src="/img/commercial.webp"
            alt={t.imageAlt}
            fill
            sizes="(min-width: 1024px) 604px, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="h-section-sm mt-4 max-w-[481px]">{t.title}</h2>
          <p className="mt-6 max-w-[519px] text-[18px] leading-[27.9px] text-muted">
            {t.text}
          </p>

          <div className="mt-7 flex flex-col gap-3">
            {audiences.map((a) => (
              <article key={a.title} className="rounded-[4px] bg-white px-6 pt-5 pb-6">
                <h3 className="text-[20px] leading-[31px] font-bold tracking-[-0.2px]">{a.title}</h3>
                <p className="mt-1 text-[15px] leading-[23.2px] font-semibold text-muted">{a.tagline}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {a.tags.map((t) => (
                    <li key={t} className="rounded-[3px] bg-cream px-2.5 py-[6px] text-[13.5px] leading-[20.9px]">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <ul className="mt-6 grid gap-x-8 gap-y-4 text-[15px] leading-[23.2px] sm:grid-cols-2">
            {c.home.commercialChecks.map((item) => (
              <CheckItem key={item} tone="dark">
                {item}
              </CheckItem>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <ArrowButton href={ESTIMATE_HREF}>{c.common.buttons.requestCommercialEstimate}</ArrowButton>
            <ArrowButton href="/commercial" variant="outline">
              {t.button}
            </ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}
