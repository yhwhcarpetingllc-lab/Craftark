import Image from "next/image";
import Link from "@/i18n/Link";
import { getContent } from "@/i18n/server";
import { fmt } from "@/i18n/text";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton, Eyebrow } from "../ui";

export async function Process() {
  const { c } = await getContent();
  const p = c.home.process;
  return (
    <section id="process" data-pin-steps className="scroll-mt-6 bg-ink pt-18 pb-18 lg:flex lg:min-h-svh lg:flex-col lg:justify-center lg:py-20">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow tone="dark">{p.eyebrow}</Eyebrow>
            <h2 className="h-section mt-4 max-w-[360px] text-line">{p.title}</h2>
            <p className="mt-4 max-w-[560px] text-[18px] leading-[27.9px] text-muted-dark">
              {p.intro}{" "}
              <Link href="/process" className="text-white hover:underline">
                {p.link}
              </Link>
            </p>
          </div>
          <ArrowButton href={ESTIMATE_HREF} variant="sage" className="self-start lg:mb-[56px] lg:self-auto">
            {c.common.buttons.startProject}
          </ArrowButton>
        </div>

        <div aria-hidden className="mt-[58px] hidden h-0.5 overflow-hidden rounded-full bg-line-dark lg:block">
          <div data-pin-bar className="h-full origin-left scale-x-0 bg-sage" />
        </div>
        <ol className="mobile-rail mt-10 grid gap-x-3.5 gap-y-12 sm:grid-cols-2 lg:mt-8 lg:grid-cols-5">
          {p.steps.map((s, i) => (
            <li key={s.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-forest-2">
                <Image
                  src={`/img/step-${i + 1}.webp`}
                  alt={fmt(c.common.stepAlt, { n: i + 1, title: s.title })}
                  fill
                  sizes="(min-width: 1024px) 231px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3.5 inline-block rounded-[3px] bg-sage px-2.5 py-[5px] text-[12px] leading-[18.6px] font-semibold tracking-[1px] text-ink">
                {fmt(c.common.stepBadge, { n: i + 1 })}
              </p>
              <h3 className="mt-3.5 text-[22px] leading-[23px] font-bold tracking-[-0.6px] text-white">{s.title}</h3>
              <p className="mt-3.5 max-w-[232px] text-[15px] leading-[23.2px] text-muted-dark">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
