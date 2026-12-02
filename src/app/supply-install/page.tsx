import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { WorkOptionCards } from "@/components/home/HowWeWork";
import { Icon, type IconName } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowButton, ArrowChip, Eyebrow } from "@/components/ui";
import { ESTIMATE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Supply & Install Flooring at Trade Prices | YHWH TRUERISE",
  description:
    "Exclusive flooring lines at discounted trade pricing, measured, ordered, delivered, and installed under one estimate in NJ, NY & PA.",
};

const options = [
  {
    eyebrow: "You have the flooring",
    title: "Installation Only",
    text: "We remove, prep, and install. Individual projects see their price instantly.",
  },
  {
    eyebrow: "Material + labor",
    title: "Supply & Install",
    text: "Exclusive materials at trade prices, any budget, on one quote.",
  },
];

const reasons: { icon: IconName; title: string; text: string }[] = [
  { icon: "box", title: "Exclusive lines", text: "Collections from our supplier network that big-box stores don’t carry." },
  { icon: "spark", title: "Discounted trade pricing", text: "We buy at contractor rates and pass the discount on, itemized on your estimate." },
  { icon: "ruler", title: "The right quantity", text: "We measure and order what the job needs, with the right overage. No overbuying." },
  { icon: "truck", title: "Ready on install day", text: "Material arrives when the crew does, and we check it before it goes down." },
];

const comparison = [
  ["Material price", "Retail price", "Discounted trade pricing"],
  ["Selection", "What the store has in stock", "Exclusive lines from our supplier network, plus leading brands"],
  ["Budget", "You search on your own", "Options at every budget, side by side"],
  ["Quantities", "We confirm them before we start", "We measure and order the right amount"],
  ["Delivery", "You arrange it", "Coordinated with your install date"],
  ["Estimate", "Labor, prep, and removal", "Material and labor itemized on one estimate"],
  ["Installation", "Same crew, same standard", "Same crew, same standard"],
];

const steps = [
  { title: "Measure and assess", text: "We measure, check the subfloor, and learn how the space is used." },
  { title: "Choose your material", text: "Options for your space, budget, and use, with samples when available." },
  { title: "Order and deliver", text: "We order the right quantity and coordinate delivery with your install date." },
  { title: "Install and walk through", text: "Installation to manufacturer specs, cleanup, and a final walkthrough with you." },
];

const materials = [
  { image: "hardwood", title: "Hardwood", tagline: "Solid and engineered", tags: ["Living areas", "Bedrooms", "Dining rooms"] },
  { image: "lvp", title: "Luxury Vinyl Plank", tagline: "Practical, everyday durability", tags: ["Kitchens", "Rentals", "Busy homes"] },
  { image: "tile", title: "Ceramic & Porcelain Tile", tagline: "Precise and long-lasting", tags: ["Bathrooms", "Entries", "Kitchens"] },
  { image: "carpet", title: "Carpet & Carpet Tile", tagline: "Comfort and easy replacement", tags: ["Bedrooms", "Offices", "Multifamily"] },
  { image: "laminate", title: "Laminate & SPC / WPC", tagline: "Wood look, rigid core", tags: ["Basements", "Remodels", "Budget projects"] },
  { image: "epoxy", title: "Epoxy Systems", tagline: "Planned around the substrate", tags: ["Garages", "Utility rooms", "Light commercial"] },
];

// Only the first answer exists in Figma.
const faqs = [
  {
    q: "How can you offer discounted material prices?",
    a: "We buy through our supplier network at trade rates and pass the discount on to you. Material and labor are itemized, so you see exactly what you pay for the floor.",
  },
  { q: "Do you take small or tight-budget projects?" },
  { q: "Can I buy my own flooring and have you install it?" },
  { q: "Who handles delivery when you supply the material?" },
  { q: "What if I already bought the material and I’m not sure it’s enough?" },
  { q: "Are material warranties included?" },
];

export default function SupplyInstallPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          image="/img/pages/supply-hero.webp"
          crumbs={[{ label: "Home", href: "/" }, { label: "Supply & Install" }]}
          eyebrow="Supply & install"
          title={[
            { text: "Exclusive floors,\n", accent: false },
            { text: "trade prices.", accent: true },
          ]}
          lede="We source flooring through our supplier network, including exclusive lines you won’t find in big-box stores, at discounted trade pricing, and we pass the savings on to you. Whatever your budget, we find the right floor and install it under one estimate."
          cta={{ label: "Get My Installation Price", href: ESTIMATE_HREF }}
          checks={["Exclusive material lines", "Discounted trade pricing", "Every budget, no exceptions", "Material + labor on one estimate"]}
        />

        {/* Options */}
        <section id="options" className="scroll-mt-6 bg-stone pt-18 lg:pt-[124px] pb-18 lg:pb-[121px]">
          <div className="wrap">
            <SectionHeader
              eyebrow="Get your price"
              title={"How do you want\nto work with us?"}
              intro="Choose an option. Individual installation-only prices appear instantly. Commercial and supply & install projects send us a message for a written quote."
            />
            <div className="mt-[41px] grid gap-3.5 md:grid-cols-2">
              {options.map((o) => (
                <Link
                  key={o.title}
                  href={ESTIMATE_HREF}
                  className="group flex items-center justify-between gap-6 rounded-[4px] border border-line bg-white p-6 transition-colors sm:p-[35px] hover:border-forest"
                >
                  <span>
                    <span className="block text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-forest uppercase">{o.eyebrow}</span>
                    <span className="mt-[7px] block text-[clamp(30px,2.7vw,38px)] leading-[1.05] font-bold tracking-[-0.9px]">{o.title}</span>
                    <span className="mt-2 block max-w-[391px] text-[15.5px] leading-[24px] text-muted">{o.text}</span>
                  </span>
                  <ArrowChip className="size-11 shrink-0 bg-ink text-[18px] text-white" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Why buy through us */}
        <section className="pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              eyebrow="Why buy through us"
              title={"Better material.\nBetter price.\nOne team."}
              intro="Buying the floor from the same team that installs it saves you money, trips to the store, and the risk of ordering the wrong thing."
              action={<ArrowButton href={ESTIMATE_HREF}>Supply + Install Quote</ArrowButton>}
            />
            <ul className="mt-10 lg:mt-[57px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {reasons.map((r) => (
                <li key={r.title} className="hover-card rounded-[4px] bg-white p-5 max-sm:flex max-sm:gap-4 sm:min-h-[227px] sm:p-[26px]">
                  <span className="grid size-[46px] shrink-0 place-items-center rounded-[3px] bg-ink text-sage">
                    <Icon name={r.icon} size={22} />
                  </span>
                  <h3 className="text-[20px] leading-[31px] font-bold tracking-[-0.2px] sm:mt-5">{r.title}</h3>
                  <p className="mt-1.5 text-[15px] leading-[23.3px] text-muted">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Every budget */}
        <section className="bg-ink pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              tone="dark"
              eyebrow="Every budget"
              title={"Tell us your budget.\nWe’ll make it work."}
              intro="We don’t turn projects away because of budget. We show you what each level gets, side by side, and you choose."
            />
            <WorkOptionCards className="mt-[39px]" />
            <p className="mt-[39px] text-[14px] leading-[21.7px] text-[#c9cebb]">
              Every level is installed by the same crew, to the same standard. Already have the material?{" "}
              <Link href={ESTIMATE_HREF} className="text-sage hover:underline">
                Get an instant installation price
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Side by side */}
        <section className="pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              eyebrow="Side by side"
              title={"Buying it yourself vs.\nbuying it through us."}
              intro="The installation is the same. The difference is what you pay for the floor, what you can choose from, and who handles it."
            />
            {/* Phones: one card per comparison row instead of a sideways-scrolling table */}
            <ul className="mt-10 flex flex-col gap-2.5 md:hidden">
              {comparison.map(([label, own, ours]) => (
                <li key={label} className="overflow-hidden rounded-[4px] bg-white">
                  <p className="px-5 pt-4 text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-muted uppercase">{label}</p>
                  <dl className="grid grid-cols-2 gap-px pt-3">
                    <div className="px-5 pb-4">
                      <dt className="text-[12px] leading-[18px] font-semibold text-muted">Installation only</dt>
                      <dd className="mt-1 text-[15px] leading-[22px]">{own}</dd>
                    </div>
                    <div className="border-l-2 border-sage bg-[#f5f9e9] px-4 pb-4">
                      <dt className="text-[12px] leading-[18px] font-semibold text-forest">Supply &amp; install</dt>
                      <dd className="mt-1 text-[15px] leading-[22px] font-semibold">{ours}</dd>
                    </div>
                  </dl>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-2.5">
                <ArrowButton href={ESTIMATE_HREF}>Supply + Install Quote</ArrowButton>
                <ArrowButton href={ESTIMATE_HREF} variant="outline">
                  Get My Price
                </ArrowButton>
              </li>
            </ul>

            <div className="mt-10 hidden overflow-x-auto rounded-[4px] bg-white md:block lg:mt-[57px]">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr>
                    <th scope="col" className="w-[24%] bg-ink px-6 py-[26px] align-top">
                      <span className="block text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-khaki uppercase">Compare</span>
                      <span className="mt-1 block text-[20px] leading-[31px] font-bold tracking-[-0.2px] text-white">What you get</span>
                    </th>
                    <th scope="col" className="w-[28%] bg-ink px-6 py-[26px] align-top">
                      <span className="block text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-khaki uppercase">
                        You have the flooring
                      </span>
                      <span className="mt-1 block text-[20px] leading-[31px] font-bold tracking-[-0.2px] text-white">Installation Only</span>
                    </th>
                    <th scope="col" className="border-t-4 border-sage bg-forest px-6 pt-[22px] pb-[26px] align-top">
                      <span className="block text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-[#cdd2c0] uppercase">
                        Material + labor
                      </span>
                      <span className="mt-1 block text-[20px] leading-[31px] font-bold tracking-[-0.2px] text-white">Supply &amp; Install</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map(([label, own, ours]) => (
                    <tr key={label} className="border-b border-placeholder">
                      <th scope="row" className="px-6 py-5 text-[14px] leading-[21.7px] font-semibold tracking-[0.8px] text-muted uppercase">
                        {label}
                      </th>
                      <td className="px-6 py-5 text-[16px] leading-[24.8px]">{own}</td>
                      <td className="bg-[#f5f9e9] px-6 py-5 text-[16px] leading-[24.8px]">{ours}</td>
                    </tr>
                  ))}
                  <tr>
                    <td />
                    <td className="px-6 py-6">
                      <ArrowButton href={ESTIMATE_HREF} variant="outline">
                        Get My Price
                      </ArrowButton>
                    </td>
                    <td className="bg-[#f5f9e9] px-6 py-6">
                      <ArrowButton href={ESTIMATE_HREF}>Supply + Install Quote</ArrowButton>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* How supply works */}
        <section className="bg-ink pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              tone="dark"
              eyebrow="How supply works"
              title={"From samples to\na finished floor."}
              intro="Four steps when we supply the material. You see options, approve them in writing, and we handle the rest."
              action={
                <ArrowButton href={ESTIMATE_HREF} variant="sage">
                  Start Your Project
                </ArrowButton>
              }
            />
            <ol className="mobile-rail mt-[34px] grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <div className="relative aspect-[290/218] overflow-hidden rounded-[4px] bg-forest-2">
                    <Image
                      src={`/img/pages/supply-step-${i + 1}.webp`}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-5 inline-block rounded-[3px] bg-sage sm:mt-[33px] px-2.5 py-[5px] text-[12px] leading-[18.6px] font-semibold tracking-[1px] text-ink">
                    Step 0{i + 1}
                  </p>
                  <h3 className="mt-[11px] text-[22px] leading-[23px] font-bold tracking-[-0.5px] text-white">{s.title}</h3>
                  <p className="mt-[11px] max-w-[290px] text-[15px] leading-[23.3px] text-muted-dark">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Materials */}
        <section className="bg-stone pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              eyebrow="Materials we can supply"
              title={"Options for every\nspace and budget."}
              intro="Exclusive and name-brand lines at discounted trade pricing. We recommend by traffic, moisture, and maintenance, not just looks."
            />
            <ul className="mobile-rail mt-10 grid gap-[18px] sm:grid-cols-2 lg:mt-[46px] lg:grid-cols-3">
              {materials.map((m) => (
                <li key={m.title} className="hover-card rounded-[4px] bg-white p-2.5 pb-6">
                  <div className="relative aspect-[371/278] overflow-hidden rounded-[4px] bg-placeholder">
                    <Image
                      src={`/img/pages/supply-mat-${m.image}.webp`}
                      alt={m.title}
                      fill
                      sizes="(min-width: 1024px) 371px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="px-3 pt-5">
                    <h3 className="text-[24px] leading-[25px] font-bold tracking-[-0.4px] text-text">{m.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-[23.2px] font-semibold text-gray">{m.tagline}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {m.tags.map((t) => (
                        <li key={t} className="rounded-[3px] bg-cream px-2.5 py-[6px] text-[13.5px] leading-[20.9px] text-text">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="pt-16 lg:pt-[86px] pb-18 lg:pb-[120px]">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_682px] lg:gap-10">
            <div>
              <Eyebrow>Supply questions</Eyebrow>
              <h2 className="h-section-sm mt-4">
                Material <br className="max-sm:hidden" />
                questions, <br className="max-sm:hidden" />
                answered.
              </h2>
              <p className="mt-4 max-w-[454px] text-[17px] leading-[26.4px] text-muted">
                Not sure whether to buy the flooring yourself? Ask us before you order.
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
          title: "Tell us your\nbudget. We’ll\nshow you\nwhat it gets.",
          text: "Send your room sizes, a few photos, and your budget. We’ll recommend options and quote material and labor on one estimate.",
          cta: "Supply + Install Quote",
          secondary: { label: "Installation-Only Price", href: ESTIMATE_HREF },
        }}
      />
    </>
  );
}
