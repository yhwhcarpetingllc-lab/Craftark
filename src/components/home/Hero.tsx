import Image from "next/image";
import { getContent } from "@/i18n/server";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton } from "../ui";

// Entrance choreography lives in components/motion/Animations.tsx (data-hero-* hooks).
export async function Hero() {
  const { c } = await getContent();
  const h = c.home.hero;
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-ink">
      <div data-hero-media className="absolute inset-0 -z-10 overflow-hidden">
        <div data-hero-parallax className="absolute -inset-[6%]">
          <Image src="/img/hero.webp" alt={h.imageAlt} fill preload sizes="100vw" className="object-cover" />
        </div>
      </div>
      {/* Extra shade so copy stays readable when the photo is cropped on small screens */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/40 via-ink/10 to-ink/80 lg:hidden" />
      {/* Desktop: the job-site photo is bright (white walls, a window behind the headline), so shade the copy side */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-t from-ink/85 via-ink/35 to-ink/30 lg:block" />
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ink/55 via-ink/20 to-transparent lg:block" />

      <div className="wrap pt-28 sm:pt-36">
        <div className="grid items-end gap-7 sm:gap-10 lg:grid-cols-[1fr_432px] lg:gap-16">
          <h1 data-hero-title className="text-[clamp(42px,6.6vw,95px)] leading-[0.98] font-bold tracking-[-0.035em] text-white">
            <span className="block">{h.titleLine1}</span>
            <span className="block text-sage">{h.titleLine2}</span>
          </h1>

          <div className="lg:pb-2">
            <p data-hero-fade className="text-[17px] leading-[24px] text-white sm:text-[18px] sm:leading-[23px]">
              {h.lede}
            </p>
            <div data-hero-fade>
              <ArrowButton href={ESTIMATE_HREF} variant="sage" className="mt-6">
                {h.cta}
              </ArrowButton>
            </div>
            <p data-hero-fade className="mt-3 max-w-[310px] text-[12px] leading-[21px] text-khaki">
              {h.note}
            </p>
          </div>
        </div>

        <ul
          data-hero-rule
          className="mt-10 grid gap-x-8 gap-y-2.5 border-t border-white/18 py-5 text-[14px] sm:mt-12 sm:flex sm:flex-wrap sm:gap-y-3 sm:text-[15px] leading-[23px] text-[#edf0e4] lg:mt-11 lg:justify-between lg:pb-6"
        >
          {h.highlights.map((item) => (
            <li key={item} data-hero-fade className="flex items-center gap-2.5">
              <Image src="/icons/check.svg" alt="" width={18} height={18} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
