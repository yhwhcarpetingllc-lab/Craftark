import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { WorkOptionCards } from "@/components/home/HowWeWork";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowButton, ArrowChip, Eyebrow } from "@/components/ui";
import Link from "@/i18n/Link";
import { getContent } from "@/i18n/server";
import { fmt } from "@/i18n/text";
import { pageMetadata } from "@/lib/seo";
import { ESTIMATE_HREF } from "@/lib/site";

export async function generateMetadata() {
  const { locale, c } = await getContent();
  return pageMetadata({ locale, ...c.supply.meta, path: "/supply-install" });
}

export default async function SupplyInstallPage() {
  const { c } = await getContent();
  const p = c.supply;
  const b = c.common.buttons;
  const cmp = p.comparison;
  // Only the first answer exists in Figma.
  const faqs = [p.faq.first, c.faq.supplyOrInstall, c.faq.materialAndInstall, c.faq.chooseFlooring, c.faq.ownFlooring];

  return (
    <>
      <Nav />
      <main>
        <PageHero
          path="/supply-install"
          image="/img/pages/supply-hero.webp"
          imageAlt={p.hero.imageAlt}
          crumbs={[{ label: c.common.crumbs.home, href: "/" }, { label: p.hero.crumb }]}
          eyebrow={p.hero.eyebrow}
          title={p.hero.title}
          lede={p.hero.lede}
          cta={{ label: b.getMyInstallationPrice, href: ESTIMATE_HREF }}
          checks={p.hero.checks}
        />

        {/* Options */}
        <section id="options" className="scroll-mt-6 bg-stone pt-18 lg:pt-[124px] pb-18 lg:pb-[121px]">
          <div className="wrap">
            <SectionHeader eyebrow={p.options.eyebrow} title={p.options.title} intro={p.options.intro} />
            <div className="mt-[41px] grid gap-3.5 md:grid-cols-2">
              {p.options.items.map((o) => (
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
              eyebrow={p.reasons.eyebrow}
              title={p.reasons.title}
              intro={p.reasons.intro}
              action={<ArrowButton href={ESTIMATE_HREF}>{b.supplyInstallQuote}</ArrowButton>}
            />
            <ul className="mt-10 lg:mt-[57px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {p.reasons.items.map((r) => (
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
            <SectionHeader tone="dark" eyebrow={p.budget.eyebrow} title={p.budget.title} intro={p.budget.intro} />
            <WorkOptionCards className="mt-[39px]" />
            <p className="mt-[39px] text-[14px] leading-[21.7px] text-[#c9cebb]">
              {p.budget.note}{" "}
              <Link href={ESTIMATE_HREF} className="text-sage hover:underline">
                {p.budget.link}
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Side by side */}
        <section className="pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader eyebrow={cmp.eyebrow} title={cmp.title} intro={cmp.intro} />
            {/* Phones: one card per comparison row instead of a sideways-scrolling table */}
            <ul className="mt-10 flex flex-col gap-2.5 md:hidden">
              {cmp.rows.map(([label, own, ours]) => (
                <li key={label} className="overflow-hidden rounded-[4px] bg-white">
                  <p className="px-5 pt-4 text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-muted uppercase">{label}</p>
                  <dl className="grid grid-cols-2 gap-px pt-3">
                    <div className="px-5 pb-4">
                      <dt className="text-[12px] leading-[18px] font-semibold text-muted">{cmp.ownShort}</dt>
                      <dd className="mt-1 text-[15px] leading-[22px]">{own}</dd>
                    </div>
                    <div className="border-l-2 border-sage bg-[#f5f9e9] px-4 pb-4">
                      <dt className="text-[12px] leading-[18px] font-semibold text-forest">{cmp.oursShort}</dt>
                      <dd className="mt-1 text-[15px] leading-[22px] font-semibold">{ours}</dd>
                    </div>
                  </dl>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-2.5">
                <ArrowButton href={ESTIMATE_HREF}>{b.supplyInstallQuote}</ArrowButton>
                <ArrowButton href={ESTIMATE_HREF} variant="outline">
                  {cmp.getMyPrice}
                </ArrowButton>
              </li>
            </ul>

            <div className="mt-10 hidden overflow-x-auto rounded-[4px] bg-white md:block lg:mt-[57px]">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr>
                    <th scope="col" className="w-[24%] bg-ink px-6 py-[26px] align-top">
                      <span className="block text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-khaki uppercase">{cmp.compare}</span>
                      <span className="mt-1 block text-[20px] leading-[31px] font-bold tracking-[-0.2px] text-white">{cmp.whatYouGet}</span>
                    </th>
                    <th scope="col" className="w-[28%] bg-ink px-6 py-[26px] align-top">
                      <span className="block text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-khaki uppercase">{cmp.ownEyebrow}</span>
                      <span className="mt-1 block text-[20px] leading-[31px] font-bold tracking-[-0.2px] text-white">{cmp.own}</span>
                    </th>
                    <th scope="col" className="border-t-4 border-sage bg-forest px-6 pt-[22px] pb-[26px] align-top">
                      <span className="block text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-[#cdd2c0] uppercase">{cmp.oursEyebrow}</span>
                      <span className="mt-1 block text-[20px] leading-[31px] font-bold tracking-[-0.2px] text-white">{cmp.ours}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cmp.rows.map(([label, own, ours]) => (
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
                        {cmp.getMyPrice}
                      </ArrowButton>
                    </td>
                    <td className="bg-[#f5f9e9] px-6 py-6">
                      <ArrowButton href={ESTIMATE_HREF}>{b.supplyInstallQuote}</ArrowButton>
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
              eyebrow={p.steps.eyebrow}
              title={p.steps.title}
              intro={p.steps.intro}
              action={
                <ArrowButton href={ESTIMATE_HREF} variant="sage">
                  {b.startProject}
                </ArrowButton>
              }
            />
            <ol className="mobile-rail mt-[34px] grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {p.steps.items.map((s, i) => (
                <li key={s.title}>
                  <div className="relative aspect-[290/218] overflow-hidden rounded-[4px] bg-forest-2">
                    <Image
                      src={`/img/pages/supply-step-${i + 1}.webp`}
                      alt={s.title}
                      fill
                      sizes="(min-width: 1024px) 290px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-5 inline-block rounded-[3px] bg-sage sm:mt-[33px] px-2.5 py-[5px] text-[12px] leading-[18.6px] font-semibold tracking-[1px] text-ink">
                    {fmt(c.common.stepBadge, { n: i + 1 })}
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
            <SectionHeader eyebrow={p.materials.eyebrow} title={p.materials.title} intro={p.materials.intro} />
            <ul className="mobile-rail mt-10 grid gap-[18px] sm:grid-cols-2 lg:mt-[46px] lg:grid-cols-3">
              {p.materials.items.map((m) => (
                <li key={m.image} className="hover-card rounded-[4px] bg-white p-2.5 pb-6">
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
              <Eyebrow>{p.faq.eyebrow}</Eyebrow>
              <h2 className="h-section-sm mt-4">
                <RichText value={p.faq.title} />
              </h2>
              <p className="mt-4 max-w-[454px] text-[17px] leading-[26.4px] text-muted">{p.faq.text}</p>
              <ArrowButton href="/#faq" className="mt-6">
                {b.allFaqs}
              </ArrowButton>
            </div>
            <FaqList items={faqs} />
          </div>
        </section>
      </main>
      <Footer
        cta={{
          title: p.final.title,
          text: p.final.text,
          cta: b.supplyInstallQuote,
          secondary: { label: p.final.secondary, href: ESTIMATE_HREF },
        }}
      />
    </>
  );
}
