import type { Metadata } from "next";
import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { ServicesCatalog } from "@/components/home/Services";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { IncludedItems } from "@/components/service/ServiceSections";
import { ArrowButton, Eyebrow } from "@/components/ui";
import { ESTIMATE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Flooring & Renovation Services | YHWH TRUERISE",
  description:
    "Hardwood, LVP, tile, carpet, epoxy, commercial flooring, stairs, refinishing, and remodeling across New Jersey, New York, and Pennsylvania.",
};

const included = [
  { icon: "ruler", title: "Site assessment and measurements", text: "We measure the space and check the existing floor before recommending anything." },
  { icon: "trash", title: "Removal and haul-away", text: "Old flooring removed and taken away when it’s part of your scope." },
  { icon: "level", title: "Subfloor check and surface prep", text: "We address the conditions that affect how long a floor lasts." },
  {
    icon: "tools",
    title: "Installation to manufacturer specs",
    text: "Clean layout, transitions, and trim details, installed the way the product requires.",
  },
  { icon: "camera-alt", title: "Cleanup, walkthrough, and photos", text: "A tidy space, a final walkthrough with you, and before-and-after photos." },
] as const;

const materials = [
  { title: "Hardwood", text: "Solid and engineered" },
  { title: "Luxury Vinyl Plank", text: "Practical for busy spaces" },
  { title: "Ceramic & Porcelain Tile", text: "Floors, entries, and baths" },
  { title: "Carpet", text: "Bedrooms and living areas" },
  { title: "Carpet Tile", text: "Offices and multifamily" },
  { title: "Epoxy", text: "Garages and utility spaces" },
  { title: "VCT", text: "Commercial and institutional" },
  { title: "Laminate", text: "Wood look on a budget" },
  { title: "Sheet Vinyl", text: "Seamless, easy to clean" },
  { title: "SPC / WPC", text: "Rigid-core plank" },
];

// Only the first answer exists in Figma.
const faqs = [
  { q: "Do you remove the old flooring?", a: "Yes. Removal and haul-away can be part of your scope, and it’s listed on your estimate." },
  { q: "Do you prepare the subfloor?" },
  { q: "How long does installation take?" },
  { q: "Can you repair a section instead of replacing the whole floor?" },
];

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/img/pages/services-hero.webp"
          crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
          eyebrow="Our services"
          title={[
            { text: "Every floor, done\nwith ", accent: false },
            { text: "precision.", accent: true },
          ]}
          lede="Installation is our core. Explore what we install, repair, and renovate, then request a written estimate for your project."
          cta={{ label: "Request an Estimate", href: ESTIMATE_HREF }}
          stats={[
            { value: "11", label: "Flooring, surface, and finishing services" },
            { value: "3", label: "States served: NJ, NY, and PA" },
            { value: "2", label: "Ways to work: install only, or supply & install" },
            { value: "1", label: "Point of contact for your whole project" },
          ]}
        />

        <ServicesCatalog
          id="all"
          eyebrow="Browse by category"
          title={"Flooring and\nrenovation services."}
          intro="Choose a service to see what’s included, who it’s right for, and how to get a free estimate."
          className="pt-[124px] pb-[91px]"
        />

        <section className="bg-stone py-[66px] lg:pb-[154px]">
          <div className="wrap grid gap-12 lg:grid-cols-[511px_1fr] lg:gap-[72px]">
            <div className="flex flex-col">
              <Eyebrow>What’s included</Eyebrow>
              <h2 className="h-section-sm mt-4">
                What every <br className="max-sm:hidden" />
                installation <br className="max-sm:hidden" />
                includes.
              </h2>
              <p className="mt-4 max-w-[448px] text-[17px] leading-[26.4px] text-muted">
                Whatever the material, the job follows the same standard, so the floor looks right on day one and holds up after.
              </p>
              <ArrowButton href={ESTIMATE_HREF} className="mt-[15px] self-start">
                Request an Estimate
              </ArrowButton>
              <div className="relative mt-8 aspect-[511/383] overflow-hidden rounded-[4px] bg-placeholder lg:mt-auto">
                <Image
                  src="/img/pages/services-included.webp"
                  alt="Finished flooring installation"
                  fill
                  sizes="(min-width: 1024px) 511px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <IncludedItems items={[...included]} />
          </div>
        </section>

        <section className="bg-ink pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              tone="dark"
              eyebrow="Materials"
              title="Flooring we install."
              intro="Bring your own material or let us source it. Either way, we confirm it suits the space before we install."
              action={
                <ArrowButton href="/supply-install" variant="sage">
                  Need the material too?
                </ArrowButton>
              }
            />
            <ol className="mt-10 lg:mt-[57px] grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
              {materials.map((m, i) => (
                <li key={m.title} className="hover-card flex min-h-[150px] flex-col rounded-[4px] bg-forest-2 p-5">
                  <span className="text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-khaki">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-auto pt-4 text-[17px] leading-[23px] sm:text-[19px] sm:leading-[29.5px] font-bold tracking-[-0.2px] text-white">{m.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[21.7px] text-muted-dark">{m.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pt-18 lg:pt-[120px] pb-18 lg:pb-[120px]">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_682px] lg:gap-10">
            <div>
              <Eyebrow>Service questions</Eyebrow>
              <h2 className="h-section-sm mt-4">Before you book.</h2>
              <p className="mt-4 max-w-[449px] text-[17px] leading-[26.4px] text-muted">
                Quick answers about scope and timing. More in our full FAQ.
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
          title: "Not sure which\nfloor is right?",
          text: "Tell us about the space and how it’s used. We’ll recommend options and put everything in writing.",
        }}
      />
    </>
  );
}
