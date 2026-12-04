import Link from "@/i18n/Link";
import { getContent } from "@/i18n/server";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton, CheckItem, Eyebrow } from "../ui";

export async function HowWeWork() {
  const { c } = await getContent();
  const h = c.home.howWeWork;
  return (
    <section id="how-we-work" className="scroll-mt-6 bg-ink pt-18 lg:pt-[120px] pb-18 lg:pb-[120px]">
      <div className="wrap">
        <Eyebrow tone="dark">{h.eyebrow}</Eyebrow>
        <h2 className="h-section mt-4 text-line">
          {h.titleLines.map((line) => (
            <span key={line}>
              {line}
              <br />
            </span>
          ))}
          <span className="text-khaki">{h.titleAccent}</span>
        </h2>
        <p className="mt-4 max-w-[582px] text-[18px] leading-[27.9px] text-muted-dark">{h.intro}</p>

        <WorkOptionCards className="mt-10 lg:mt-[61px]" />

        <p className="mt-[22px] flex flex-wrap gap-x-6 gap-y-2 text-[14px] leading-[21.7px] text-khaki">
          <Link href="/supply-install" className="-my-2 py-2 text-white/90 hover:text-white">
            {h.compare}
          </Link>
          <span>{h.note}</span>
        </p>
      </div>
    </section>
  );
}

/** The three ways to work with us (home page and /supply-install). */
export async function WorkOptionCards({ className = "" }: { className?: string }) {
  const { c } = await getContent();
  const { install, supply, unsure } = c.home.workOptions;
  return (
        <div className={`mobile-rail grid gap-4 lg:grid-cols-3 ${className}`}>
          {/* Installation only */}
          <article className="flex flex-col rounded-[4px] bg-forest p-6 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="text-[12px] leading-[18.6px] font-semibold tracking-[1.2px] text-khaki uppercase">{install.eyebrow}</p>
              <span className="rounded-[3px] bg-sage px-2.5 py-[5px] text-[12px] leading-[18.6px] font-semibold text-ink">{install.badge}</span>
            </div>
            <h3 className="mt-[13px] text-[clamp(30px,2.6vw,37.4px)] leading-[1.04] font-bold tracking-[-0.9px] text-white">{install.title}</h3>
            <p className="mt-4 max-w-[295px] text-[16px] leading-[24.8px] text-muted-dark">{install.text}</p>
            <ul className="mt-5 flex flex-col gap-3 border-t border-line-dark pt-5 text-[15.5px] leading-[24px] text-line">
              {install.items.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <ArrowButton href={ESTIMATE_HREF} variant="sage">
                {install.cta}
              </ArrowButton>
            </div>
          </article>

          {/* Supply & install */}
          <article className="flex flex-col rounded-[4px] border border-sage bg-white p-6 sm:p-9 sm:pt-[34px]">
            <p className="text-[12px] leading-[18.6px] font-semibold tracking-[1.2px] text-muted uppercase">{supply.eyebrow}</p>
            <h3 className="mt-[18px] text-[clamp(30px,2.6vw,37.4px)] leading-[1.04] font-bold tracking-[-0.9px]">{supply.title}</h3>
            <p className="mt-4 max-w-[310px] text-[16px] leading-[24.8px] text-muted">{supply.text}</p>
            <ul className="mt-5 flex flex-col gap-3 border-t border-line pt-5 text-[15.5px] leading-[24px]">
              {supply.items.map((item) => (
                <CheckItem key={item} tone="dark">
                  {item}
                </CheckItem>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <ArrowButton href={ESTIMATE_HREF}>{supply.cta}</ArrowButton>
            </div>
          </article>

          {/* Not sure yet */}
          <article className="flex flex-col rounded-[4px] bg-forest p-6 sm:p-9 sm:pt-[34px]">
            <p className="text-[12px] leading-[18.6px] font-semibold tracking-[1.2px] text-khaki uppercase">{unsure.eyebrow}</p>
            <h3 className="mt-[18px] text-[clamp(30px,2.6vw,37.4px)] leading-[1.04] font-bold tracking-[-0.9px] text-white">{unsure.title}</h3>
            <p className="mt-4 max-w-[300px] text-[16px] leading-[24.8px] text-muted-dark">{unsure.text}</p>
            <ul className="mt-5 flex flex-col gap-3 border-t border-line-dark pt-5 text-[15.5px] leading-[24px] text-line">
              {unsure.items.map((item) => (
                <CheckItem key={item}>{item}</CheckItem>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <ArrowButton href={ESTIMATE_HREF} variant="ghost">
                {unsure.cta}
              </ArrowButton>
            </div>
          </article>
        </div>
  );
}
