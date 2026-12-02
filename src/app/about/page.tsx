import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Comparison } from "@/components/home/Comparison";
import { Reels } from "@/components/home/Reels";
import { Icon, type IconName } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowButton, Eyebrow } from "@/components/ui";
import { ESTIMATE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | YHWH TRUERISE Flooring",
  description:
    "YHWH TRUERISE is a flooring installation company serving New Jersey, New York, and Pennsylvania. Built on faith, finished with precision.",
};

const principles = [
  {
    label: "Our mission",
    text: "Deliver precise, dependable flooring and surface solutions through skilled craftsmanship, efficient execution, and transparent communication.",
  },
  { label: "Our vision", text: "To become a trusted name in flooring, surface solutions, and construction across the United States." },
  {
    label: "Our purpose",
    text: "To build confidence through craftsmanship, so every client feels sure about the work before, during, and after the job.",
  },
];

const values = [
  { title: "Integrity", text: "Clear proposals, honest communication, and ownership when something goes wrong." },
  { title: "Precision", text: "We assess conditions, prep correctly, and inspect before we call a job done." },
  { title: "Excellence", text: "Professional standards, the right techniques, and clean, careful work." },
  { title: "Efficiency", text: "Good planning and coordinated crews, so projects move without avoidable delays." },
  { title: "Purpose", text: "Long-term relationships, respect for people, and responsible decisions." },
];

const reasons: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "spark",
    title: "Instant installation price",
    text: "Individual clients see their installation-only price online in seconds. No waiting for a callback.",
  },
  {
    icon: "box",
    title: "Exclusive materials, trade prices",
    text: "Lines from our supplier network that big-box stores don’t carry, at discounted trade pricing.",
  },
  {
    icon: "calendar",
    title: "Same-day or next-day starts",
    text: "When crew and material are available, we can start fast, for rentals, turnovers, and urgent jobs.",
  },
  {
    icon: "document",
    title: "Everything in writing",
    text: "Free measurement and a written, itemized estimate before any work starts. No surprises.",
  },
  { icon: "level", title: "Prep done right", text: "We check and prepare the subfloor first, because that’s what makes a floor last." },
  {
    icon: "person",
    title: "One point of contact",
    text: "One person keeps you informed from the estimate to the final walkthrough and photos.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/img/pages/about-hero.webp"
          crumbs={[{ label: "Home", href: "/" }, { label: "About us" }]}
          eyebrow="About us"
          title={[
            { text: "Built on faith.\n", accent: false },
            { text: "Finished with\nprecision.", accent: true },
          ]}
          lede="YHWH TRUERISE is a flooring installation company serving New Jersey, New York, and Pennsylvania. We started as YHWH Carpeting LLC, and the name still carries the faith our company was founded on: do the work right and honor every commitment."
          cta={{ label: "Request an Estimate", href: ESTIMATE_HREF }}
          stats={[
            { value: "NJ · NY · PA", label: "States we serve" },
            { value: "11", label: "Flooring and renovation services" },
            { value: "Same-day", label: "or next-day installation, when available" },
            { value: "1", label: "Point of contact per project" },
          ]}
        />

        {/* Our story */}
        <section className="bg-stone pt-18 lg:pt-[120px] pb-[69px]">
          <div className="wrap grid gap-12 lg:grid-cols-[568px_1fr] lg:gap-[72px]">
            <div className="relative aspect-[568/560] overflow-hidden rounded-[4px] bg-placeholder">
              <Image src="/img/pages/about-story.webp" alt="YHWH TRUERISE crew at work" fill sizes="(min-width: 1024px) 568px, 100vw" className="object-cover" />
            </div>
            <div className="lg:pt-[21px]">
              <Eyebrow>Our story</Eyebrow>
              <h2 className="h-section-sm mt-4">
                From one crew <br className="max-sm:hidden" />
                to a team you <br className="max-sm:hidden" />
                can count on.
              </h2>
              <p className="mt-4 max-w-[468px] text-[17px] leading-[26.4px] text-muted">
                We began as a small installation crew doing carpet and flooring work, one job at a time, for property managers,
                contractors, and homeowners who needed a crew they could rely on.
              </p>
              <p className="mt-6 max-w-[468px] text-[17px] leading-[26.4px] text-muted">
                Today we install, remove, and repair floors for homes, rentals, offices, and commercial properties, and we supply the
                material too, at trade pricing. The goal hasn’t changed: make every project easier for the people who hired us.
              </p>
              <div className="mt-[26px] flex flex-wrap gap-2.5">
                <ArrowButton href="#why-us">Why Choose Us</ArrowButton>
                <ArrowButton href="/process" variant="outline">
                  Our Process
                </ArrowButton>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, vision & purpose */}
        <section className="pt-18 lg:pt-[124px] pb-18 lg:pb-[125px]">
          <div className="wrap">
            <SectionHeader
              eyebrow="Mission, vision & purpose"
              title={"What drives\nour work."}
              intro="The principles behind every estimate we write and every floor we install."
            />
            <ul className="mt-9 grid gap-[14px] lg:grid-cols-3">
              {principles.map((p) => (
                <li key={p.label} className="rounded-[4px] border-t-[3px] border-sage bg-ink px-6 py-7 sm:min-h-[266px] sm:px-9 sm:pt-[33px] sm:pb-9">
                  <p className="text-[12px] leading-[18.6px] font-semibold tracking-[1.7px] text-sage uppercase">{p.label}</p>
                  <p className="mt-[13px] text-[clamp(20px,1.7vw,23px)] leading-[1.4] tracking-[-0.2px] text-white">{p.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-[29px] flex flex-col gap-4 rounded-[4px] bg-forest px-6 py-7 sm:p-[34px] lg:flex-row lg:items-center lg:justify-between">
              <p className="text-[clamp(24px,2.3vw,32px)] leading-[1.4] font-bold tracking-[-0.6px] text-white">
                Precision in every detail. <span className="text-sage">Integrity in every commitment.</span>
              </p>
              <p className="shrink-0 text-[13px] leading-[20.2px] font-semibold tracking-[1.8px] text-sage uppercase">Our promise</p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-ink pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              tone="dark"
              eyebrow="Our values"
              title={"Five values,\non every job."}
              intro="Values only matter if you can see them on site. Here’s what each one looks like in practice."
            />
            <ol className="mobile-rail mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[57px] lg:grid-cols-5">
              {values.map((v, i) => (
                <li key={v.title} className="hover-card min-h-[211px] rounded-[4px] bg-forest p-6">
                  <span className="text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-sage">0{i + 1}</span>
                  <h3 className="mt-[9px] text-[22px] leading-[34px] font-bold tracking-[-0.3px] text-white">{v.title}</h3>
                  <p className="mt-[9px] text-[14.5px] leading-[22.5px] text-[#c9cebb]">{v.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why choose us */}
        <section id="why-us" className="scroll-mt-6 pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              eyebrow="Why choose us"
              title={"Why choose\nYHWH TRUERISE?"}
              intro="Six reasons homeowners, property managers, and contractors choose us over other flooring companies."
            />
            <ul className="mt-10 lg:mt-[57px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-3">
              {reasons.map((r) => (
                <li key={r.title} className="hover-card rounded-[4px] bg-white p-5 max-sm:flex max-sm:gap-4 sm:min-h-[204px] sm:p-[26px]">
                  <span className="grid size-[46px] shrink-0 place-items-center rounded-[3px] bg-ink text-sage">
                    <Icon name={r.icon} size={22} />
                  </span>
                  <h3 className="text-[20px] leading-[31px] font-bold tracking-[-0.2px] sm:mt-5">{r.title}</h3>
                  <p className="mt-1.5 max-w-[341px] text-[15px] leading-[23.3px] text-muted">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Comparison
          eyebrow="Side by side"
          title={"YHWH TRUERISE\nvs. other flooring\ncompanies."}
          intro="Plenty of companies can put a floor down. Here’s what you get with us that you usually don’t."
        />

        <Reels
          id="crew"
          eyebrow="Meet the crew"
          title={"The people\nbehind your floor."}
          intro="Real footage from our job sites. Short videos build more trust than any sentence we could write."
          className="pt-[124px] pb-[121px]"
        />
      </main>
      <Footer
        cta={{
          title: "Let’s talk about\nyour project.",
          text: "Tell us about the space and your timeline. We’ll put the scope and price in writing.",
        }}
      />
    </>
  );
}
