import Link from "next/link";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton, CheckItem, Eyebrow } from "../ui";

export function HowWeWork() {
  return (
    <section id="how-we-work" className="scroll-mt-6 bg-ink pt-18 lg:pt-[120px] pb-18 lg:pb-[120px]">
      <div className="wrap">
        <Eyebrow tone="dark">How we work with you</Eyebrow>
        <h2 className="h-section mt-4 text-line">
          Install only, or
          <br />
          supply and install.
          <br />
          <span className="text-khaki">You choose.</span>
        </h2>
        <p className="mt-4 max-w-[582px] text-[18px] leading-[27.9px] text-muted-dark">
          Installation is our core. When you also need the material, we source it at discounted trade pricing, including exclusive
          lines, and install it under one estimate, so one team is responsible from start to finish.
        </p>

        <WorkOptionCards className="mt-10 lg:mt-[61px]" />

        <p className="mt-[22px] flex flex-wrap gap-x-6 gap-y-2 text-[14px] leading-[21.7px] text-khaki">
          <Link href="/supply-install" className="-my-2 py-2 text-white/90 hover:text-white">
            Compare both options in detail →
          </Link>
          <span>Material availability, lead times, and warranties depend on the manufacturer and are confirmed on each estimate.</span>
        </p>
      </div>
    </section>
  );
}

/** The three ways to work with us (home page and /supply-install). */
export function WorkOptionCards({ className = "" }: { className?: string }) {
  return (
        <div className={`mobile-rail grid gap-4 lg:grid-cols-3 ${className}`}>
          {/* Installation only */}
          <article className="flex flex-col rounded-[4px] bg-forest p-6 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="text-[12px] leading-[18.6px] font-semibold tracking-[1.2px] text-khaki uppercase">You have the flooring</p>
              <span className="rounded-[3px] bg-sage px-2.5 py-[5px] text-[12px] leading-[18.6px] font-semibold text-ink">
                Our core service
              </span>
            </div>
            <h3 className="mt-[13px] text-[clamp(30px,2.6vw,37.4px)] leading-[1.04] font-bold tracking-[-0.9px] text-white">
              Installation Only
            </h3>
            <p className="mt-4 max-w-[295px] text-[16px] leading-[24.8px] text-muted-dark">
              We handle removal, surface prep, and installation, and confirm quantities before we start.
            </p>
            <ul className="mt-5 flex flex-col gap-3 border-t border-line-dark pt-5 text-[15.5px] leading-[24px] text-line">
              <CheckItem>Removal and haul-away of the old floor</CheckItem>
              <CheckItem>Subfloor check and surface preparation</CheckItem>
              <CheckItem>Installation to manufacturer specs</CheckItem>
              <CheckItem>Final walkthrough and cleanup</CheckItem>
            </ul>
            <div className="mt-auto pt-7">
              <ArrowButton href={ESTIMATE_HREF} variant="sage">
                Get an Installation Estimate
              </ArrowButton>
            </div>
          </article>

          {/* Supply & install */}
          <article className="flex flex-col rounded-[4px] border border-sage bg-white p-6 sm:p-9 sm:pt-[34px]">
            <p className="text-[12px] leading-[18.6px] font-semibold tracking-[1.2px] text-muted uppercase">Material + labor</p>
            <h3 className="mt-[18px] text-[clamp(30px,2.6vw,37.4px)] leading-[1.04] font-bold tracking-[-0.9px]">Supply &amp; Install</h3>
            <p className="mt-4 max-w-[310px] text-[16px] leading-[24.8px] text-muted">
              We help you choose the material for the space, budget, and use, then order the right quantity and install it.
            </p>
            <ul className="mt-5 flex flex-col gap-3 border-t border-line pt-5 text-[15.5px] leading-[24px]">
              <CheckItem tone="dark">Everything in Installation Only</CheckItem>
              <CheckItem tone="dark">Material recommendations for your space</CheckItem>
              <CheckItem tone="dark">Measured, ordered, and delivered for you</CheckItem>
              <CheckItem tone="dark">Material and labor itemized on one estimate</CheckItem>
            </ul>
            <div className="mt-auto pt-7">
              <ArrowButton href={ESTIMATE_HREF}>
                Get a Supply + Install Quote
              </ArrowButton>
            </div>
          </article>

          {/* Not sure yet */}
          <article className="flex flex-col rounded-[4px] bg-forest p-6 sm:p-9 sm:pt-[34px]">
            <p className="text-[12px] leading-[18.6px] font-semibold tracking-[1.2px] text-khaki uppercase">Still deciding</p>
            <h3 className="mt-[18px] text-[clamp(30px,2.6vw,37.4px)] leading-[1.04] font-bold tracking-[-0.9px] text-white">
              Not Sure Yet
            </h3>
            <p className="mt-4 max-w-[300px] text-[16px] leading-[24.8px] text-muted-dark">
              Tell us about the space, how it’s used, and your timeline. We’ll recommend the right option and material.
            </p>
            <ul className="mt-5 flex flex-col gap-3 border-t border-line-dark pt-5 text-[15.5px] leading-[24px] text-line">
              <CheckItem>Site visit and measurements</CheckItem>
              <CheckItem>Options for your budget and use</CheckItem>
              <CheckItem>Both options quoted if you want to compare</CheckItem>
              <CheckItem>No obligation</CheckItem>
            </ul>
            <div className="mt-auto pt-7">
              <ArrowButton href={ESTIMATE_HREF} variant="ghost">
                Describe Your Project
              </ArrowButton>
            </div>
          </article>
        </div>
  );
}
