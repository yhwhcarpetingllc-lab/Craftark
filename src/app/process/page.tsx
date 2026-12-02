import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Icon, type IconName } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowButton, CheckItem } from "@/components/ui";
import { ESTIMATE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Flooring Process | YHWH TRUERISE",
  description: "Assess, define, prepare, execute, and verify: the same five steps on every flooring job, so you always know where your project stands.",
};

const steps = [
  {
    title: "Assess",
    text: "We visit the space, measure, and inspect the existing floor and subfloor before recommending anything.",
    checks: ["Measurements and photos", "Existing floor and subfloor check", "Your goals, budget, and timing", "Conditions that affect the install flagged"],
  },
  {
    title: "Define",
    text: "You get a written estimate with the scope, materials, budget, and estimated dates before any work starts.",
    checks: ["Scope with inclusions and exclusions", "Material and labor itemized", "Estimated dates", "Install only or supply & install"],
  },
  {
    title: "Prepare",
    text: "Crew, materials, access, and prep are coordinated before day one, so installation starts on schedule.",
    checks: ["Material ordered and delivered", "Crew and schedule confirmed", "Access and protection planned", "Removal and surface prep"],
  },
  {
    title: "Execute",
    text: "Professional installation to manufacturer specs, with updates when something needs your attention.",
    checks: ["Installation to manufacturer specs", "Clean transitions and trim", "Updates when decisions are needed", "A tidy work area each day"],
  },
  {
    title: "Verify",
    text: "We inspect the work, clean up, document the result, and walk the finished space with you.",
    checks: ["Final inspection", "Cleanup", "Before-and-after photos", "Walkthrough with you"],
  },
];

const commitments: { icon: IconName; title: string; text: string }[] = [
  { icon: "document", title: "A clear estimate", text: "Scope, materials, prep, and dates in writing before we start." },
  { icon: "person", title: "One point of contact", text: "You always know who to call and what happens next." },
  { icon: "layers", title: "Prep before install", text: "We check conditions first, so the floor lasts." },
  { icon: "camera-alt", title: "A documented finish", text: "Final walkthrough, cleanup, and before-and-after photos." },
];

export default function ProcessPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/img/pages/process-hero.webp"
          crumbs={[{ label: "Home", href: "/" }, { label: "Process" }]}
          eyebrow="Our process"
          title={[
            { text: "Simple, start\n", accent: false },
            { text: "to finish.", accent: true },
          ]}
          lede="Five steps, the same on every job, so you always know where your project stands and what happens next."
          cta={{ label: "Start Your Project", href: ESTIMATE_HREF }}
          stats={[
            { value: "01", label: "Assess" },
            { value: "02", label: "Define" },
            { value: "03", label: "Prepare" },
            { value: "04 · 05", label: "Execute and verify" },
          ]}
        />

        <section className="pt-18 lg:pt-[120px] pb-18 lg:pb-[120px]" aria-label="The five steps">
          <ol className="wrap">
            {steps.map((s, i) => {
              const imageFirst = i % 2 === 0;
              return (
                <li
                  key={s.title}
                  id={s.title.toLowerCase()}
                  className={`grid scroll-mt-6 items-center gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-[72px] ${
                    i > 0 ? "mt-12 border-t border-muted-dark pt-12 sm:mt-16 sm:pt-16" : ""
                  }`}
                >
                  <div className={`relative aspect-[568/454] overflow-hidden rounded-[4px] bg-placeholder ${imageFirst ? "" : "lg:order-2"}`}>
                    <Image
                      src={`/img/pages/process-step-${i + 1}.webp`}
                      alt={`Step ${i + 1}: ${s.title}`}
                      fill
                      sizes="(min-width: 1024px) 568px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p aria-hidden data-step-num className="text-[clamp(64px,8vw,115px)] leading-[0.85] font-bold tracking-[-5.8px] text-[#35523d]">
                      0{i + 1}
                    </p>
                    <h2 className="mt-2.5 text-[clamp(34px,3.8vw,54px)] leading-[1.04] font-bold tracking-[-1.4px]">
                      <span className="sr-only">Step {i + 1}: </span>
                      {s.title}
                    </h2>
                    <p className="mt-3 max-w-[478px] text-[18px] leading-[27.9px] text-gray">{s.text}</p>
                    <ul className="mt-6 grid gap-x-[50px] gap-y-2.5 text-[15.5px] leading-[24px] text-text sm:grid-cols-2">
                      {s.checks.map((c) => (
                        <CheckItem key={c} tone="dark">
                          {c}
                        </CheckItem>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="bg-stone pt-18 lg:pt-[124px] pb-16 lg:pb-[92px]">
          <div className="wrap">
            <SectionHeader
              eyebrow="What you can expect"
              title={"Our commitments\non every job."}
              intro="No guesswork and no surprises: a flooring experience built on clear commitments and dependable execution."
              action={
                <ArrowButton href={ESTIMATE_HREF} variant="sage">
                  Start Your Project
                </ArrowButton>
              }
            />
            <ul className="mt-10 lg:mt-[57px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {commitments.map((c) => (
                <li key={c.title} className="hover-card rounded-[4px] bg-forest-2 p-5 max-sm:flex max-sm:gap-4 sm:min-h-[194px] sm:p-[26px]">
                  <span className="grid size-[42px] shrink-0 place-items-center rounded-[3px] bg-sage text-ink">
                    <Icon name={c.icon} size={20} />
                  </span>
                  <h3 className="text-[19px] leading-[29.5px] font-bold text-white sm:mt-[18px]">{c.title}</h3>
                  <p className="mt-1.5 max-w-[240px] text-[15px] leading-[23.3px] text-muted-dark">{c.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer
        backdrop="bg-stone"
        cta={{
          title: "Ready for\nstep one?",
          text: "Send us the details and a few photos. We’ll schedule the assessment and put the plan in writing.",
        }}
      />
    </>
  );
}
