import Image from "next/image";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton } from "../ui";

const highlights = [
  "Residential & commercial",
  "Install only or supply & install",
  "Exclusive materials at trade prices",
  "New Jersey · New York · Pennsylvania",
];

// Entrance choreography lives in components/motion/Animations.tsx (data-hero-* hooks).
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[760px] flex-col justify-end overflow-hidden bg-ink lg:min-h-[860px]">
      <div data-hero-media className="absolute inset-0 -z-10 overflow-hidden">
        <div data-hero-parallax className="absolute -inset-[6%]">
          <Image src="/img/hero.webp" alt="" fill preload sizes="100vw" className="object-cover" />
        </div>
      </div>
      {/* Extra shade so copy stays readable when the photo is cropped on small screens */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/40 via-transparent to-ink/60 lg:hidden" />

      <div className="wrap pt-36">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_432px] lg:gap-16">
          <h1 data-hero-title className="text-[clamp(52px,6.6vw,95px)] leading-[0.98] font-bold tracking-[-0.035em] text-white">
            <span className="block">We don’t just install floors.</span>
            <span className="block text-sage">We keep projects moving.</span>
          </h1>

          <div className="lg:pb-2">
            <p data-hero-fade className="text-[18px] leading-[23px] text-white">
              Professional flooring installation, removal, and repair for property managers, contractors, and homeowners. Have
              the flooring? We install it. Need materials too? We’ll supply and install.
            </p>
            <div data-hero-fade>
              <ArrowButton href={ESTIMATE_HREF} variant="sage" className="mt-6">
                Get my Installation Quote
              </ArrowButton>
            </div>
            <p data-hero-fade className="mt-3 max-w-[310px] text-[12px] leading-[21px] text-khaki">
              Free estimate · Same-day / next-day installation available · Material and labor itemized
            </p>
          </div>
        </div>

        <ul
          data-hero-rule
          className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/18 py-5 text-[15px] leading-[23px] text-[#edf0e4] lg:mt-11 lg:justify-between lg:pb-6"
        >
          {highlights.map((h) => (
            <li key={h} data-hero-fade className="flex items-center gap-2.5">
              <Image src="/icons/check.svg" alt="" width={18} height={18} />
              {h}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
