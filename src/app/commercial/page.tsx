import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BeforeAfter } from "@/components/BeforeAfter";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { Icon, type IconName } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { IncludedItems } from "@/components/service/ServiceSections";
import { ArrowButton, ArrowChip, Eyebrow } from "@/components/ui";
import { ESTIMATE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Commercial Flooring for Property Managers & Contractors | YHWH TRUERISE",
  description:
    "Coordinated flooring installation, replacement, and repair for offices, retail, and multifamily properties in NJ, NY & PA, with written scopes and practical scheduling.",
};

const audiences = [
  {
    image: "commercial-comm-pm",
    title: "Property managers",
    tagline: "Get units ready. Keep operations running.",
    tags: ["Unit turnovers", "Common areas", "Repeat work", "Tenant-aware access"],
  },
  {
    image: "commercial-comm-gc",
    title: "General contractors",
    tagline: "A flooring partner you can build on.",
    tags: ["Scopes from your plans", "Your timeline", "Site-lead updates", "Clean handoff"],
  },
  {
    image: "commercial-comm-biz",
    title: "Business owners",
    tagline: "A refreshed space with less disruption.",
    tags: ["Offices", "Retail", "Planned scheduling", "Phased work"],
  },
];

const propertyTypes: { icon: IconName; title: string; text: string }[] = [
  { icon: "building", title: "Offices", text: "Carpet tile, LVP, and VCT for workspaces and suites." },
  { icon: "box", title: "Retail spaces", text: "Durable floors for customer-facing areas." },
  { icon: "layers", title: "Multifamily units", text: "Turnovers and replacements, unit by unit." },
  { icon: "person", title: "Common areas & corridors", text: "Lobbies, hallways, and shared spaces." },
  { icon: "tools", title: "Build-outs & renovations", text: "Flooring scopes within a larger project." },
  { icon: "chat", title: "Other commercial", text: "Tell us about the space and we’ll confirm the fit." },
];

const process = [
  { icon: "ruler", title: "Site walk and plan review", text: "We review the space, your plans, and access before quoting." },
  { icon: "document", title: "Written scope", text: "Inclusions, exclusions, material, and labor itemized." },
  { icon: "calendar", title: "Schedule around operations", text: "Phasing and access planned with your team." },
  { icon: "camera-alt", title: "Walkthrough and photos", text: "Final walkthrough and before-and-after documentation." },
] as const;

// Only the first answer exists in Figma.
const faqs = [
  {
    q: "Do you work with property managers and general contractors?",
    a: "Yes. We work on unit turnovers, common areas, and flooring scopes within larger projects.",
  },
  { q: "Can you work from our plans and timeline?" },
  { q: "Can you work in occupied buildings?" },
  { q: "Do you handle repeat work across multiple units?" },
];

export default function CommercialPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/img/pages/commercial-hero.webp"
          crumbs={[{ label: "Home", href: "/" }, { label: "Commercial" }]}
          eyebrow="Commercial flooring"
          title={[
            { text: "Flooring solutions\nthat keep\nproperties ", accent: false },
            { text: "moving.", accent: true },
          ]}
          lede="Coordinated installation, replacement, and repair for offices, retail spaces, multifamily properties, and other commercial projects."
          cta={{ label: "Request a Commercial Estimate", href: ESTIMATE_HREF }}
          checks={["Written scope with inclusions and exclusions", "Material and labor itemized", "A named point of contact", "Final walkthrough with photos"]}
        />

        {/* Who we work with */}
        <section className="pt-18 lg:pt-[124px] pb-18 lg:pb-[122px]">
          <div className="wrap">
            <SectionHeader
              eyebrow="Who we work with"
              title={"Built around how\nyour property runs."}
              intro="Different teams need different things from a flooring partner. Here’s what each one gets."
            />
            <ul className="mobile-rail mt-10 grid gap-[18px] sm:grid-cols-2 lg:mt-[46px] lg:grid-cols-3">
              {audiences.map((a) => (
                <li key={a.title} className="hover-card flex flex-col sm:min-h-[520px] rounded-[4px] bg-white p-2.5">
                  <div className="relative aspect-[371/278] overflow-hidden rounded-[4px] bg-placeholder">
                    <Image
                      src={`/img/pages/${a.image}.webp`}
                      alt={a.title}
                      fill
                      sizes="(min-width: 1024px) 371px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pt-5 pb-3.5">
                    <h3 className="text-[24px] leading-[25px] font-bold tracking-[-0.4px] text-text">{a.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-[23.2px] font-semibold text-gray">{a.tagline}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {a.tags.map((t) => (
                        <li key={t} className="rounded-[3px] bg-cream px-2.5 py-[6px] text-[13.5px] leading-[20.9px] text-text">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <Link href={ESTIMATE_HREF} className="group mt-auto inline-flex items-center gap-2 self-start pt-6 text-[15px] font-semibold text-text">
                      Request an estimate
                      <ArrowChip className="size-6 bg-text text-[12px] text-white" />
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Property types */}
        <section className="bg-ink pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader tone="dark" eyebrow="Property types" title="Where we install." intro="From a single unit turnover to full common-area replacements." />
            <ul className="mt-10 lg:mt-[57px] grid gap-px overflow-hidden rounded-[4px] border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-3">
              {propertyTypes.map((p) => (
                <li key={p.title} className="flex gap-4 bg-ink px-5 py-6 sm:px-[26px] sm:py-7">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[3px] bg-forest-2 text-sage">
                    <Icon name={p.icon} size={22} />
                  </span>
                  <div>
                    <h3 className="text-[19px] leading-[29.5px] font-bold text-white">{p.title}</h3>
                    <p className="mt-1 max-w-[290px] text-[14.5px] leading-[22.5px] text-muted-dark">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* How commercial projects run */}
        <section className="py-18 lg:py-[120px]">
          <div className="wrap grid gap-12 lg:grid-cols-[568px_1fr] lg:gap-[70px]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-placeholder lg:aspect-auto lg:min-h-[420px]">
              <Image
                src="/img/pages/commercial-comm-process.webp"
                alt="Commercial flooring project in progress"
                fill
                sizes="(min-width: 1024px) 568px, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <Eyebrow>How commercial projects run</Eyebrow>
              <h2 className="h-section-sm mt-4">
                Clear scopes. <br className="max-sm:hidden" />
                Practical scheduling.
              </h2>
              <p className="mt-4 max-w-[468px] text-[17px] leading-[26.4px] text-muted">
                Commercial work has more people involved. We keep the scope, the schedule, and the updates in one place.
              </p>
              <div className="mt-[27px]">
                <IncludedItems items={[...process]} />
              </div>
            </div>
          </div>
        </section>

        {/* Featured project */}
        <section className="bg-stone pt-[66px] pb-16 lg:pb-[84px]">
          <div className="wrap">
            <SectionHeader eyebrow="Featured project" title={"Commercial\nbefore and after."} intro="Drag the slider to compare." />
            {/* TODO: placeholder project from Figma. Replace name, details, and photos with a real commercial job. */}
            <div className="mt-10 lg:mt-[57px] grid gap-4 lg:grid-cols-[824fr_366fr]">
              <div className="rounded-[4px] bg-white p-2.5">
                <BeforeAfter before="/img/pages/commercial-comm-before-1.webp" after="/img/pages/commercial-comm-after-1.webp" alt="Office floor" />
                <div className="flex flex-wrap items-end justify-between gap-2 px-2 pt-4 pb-3">
                  <div>
                    <p className="text-[17px] leading-[26.4px] font-bold tracking-[-0.2px] text-text">Project name</p>
                    <p className="text-[14px] leading-[21.7px] text-gray">Office · Carpet tile</p>
                  </div>
                  <p className="text-[14px] leading-[21.7px] text-gray">City, NJ · timeline</p>
                </div>
              </div>
              <aside className="flex flex-col rounded-[4px] bg-ink p-6 sm:p-9">
                <Eyebrow tone="dark">Project summary</Eyebrow>
                <h3 className="mt-4 text-[28px] leading-[29px] font-bold tracking-[-0.7px] text-white">Project name</h3>
                <p className="mt-4 text-[15.5px] leading-[24px] text-muted-dark">
                  Short summary of the scope, the challenge, and the result. Replace with a real commercial project.
                </p>
                <dl className="mt-6 flex flex-col gap-3 border-y border-line-dark py-[18px]">
                  {[
                    ["Property", "Office · City, NJ"],
                    ["Scope", "Removal, prep, carpet tile installation"],
                    ["Timeline", "— weeks"],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-khaki uppercase">{k}</dt>
                      <dd className="text-[15px] leading-[23.3px] text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ArrowButton href={ESTIMATE_HREF} variant="sage" className="mt-auto w-full max-lg:mt-8">
                  Request a Commercial Estimate
                </ArrowButton>
              </aside>
            </div>
          </div>
        </section>

        {/* Commercial quote band */}
        <section className="pt-[52px] pb-[68px]">
          <div className="wrap">
            <div className="flex flex-col gap-8 rounded-[4px] bg-ink px-6 py-10 sm:px-[52px] sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:py-14">
              <div>
                <Eyebrow tone="dark">Commercial quote</Eyebrow>
                <h2 className="mt-3.5 text-[clamp(32px,3vw,42px)] leading-[1.04] font-bold tracking-[-1px] text-white">
                  Need a price for your property?
                </h2>
                <p className="mt-3 max-w-[506px] text-[17px] leading-[26.4px] text-muted-dark">
                  Send us your project details and we’ll reply with a written scope and price.{" "}
                  <span className="text-sage">Multi-unit and recurring work can qualify for contract rates after a site walk.</span>
                </p>
              </div>
              <ArrowButton href={ESTIMATE_HREF} variant="sage">
                Request a Commercial Quote
              </ArrowButton>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-18 lg:pb-[120px]">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_682px] lg:gap-10">
            <div>
              <Eyebrow>Commercial questions</Eyebrow>
              <h2 className="h-section-sm mt-4">
                For property and <br className="max-sm:hidden" />
                project teams.
              </h2>
              <p className="mt-4 max-w-[454px] text-[17px] leading-[26.4px] text-muted">
                Send us your plans or a unit list and we’ll put together a written scope.
              </p>
              <ArrowButton href="/#faq" className="mt-6">
                All FAQs
              </ArrowButton>
            </div>
            <FaqList items={faqs} />
          </div>
        </section>
      </main>
      <Footer
        cta={{
          title: "Have a\ncommercial\nproject\ncoming up?",
          text: "Send us the property type, the scope, and your timeline. We’ll come back with a written scope and estimate.",
          cta: "Request a Commercial Estimate",
        }}
      />
    </>
  );
}
