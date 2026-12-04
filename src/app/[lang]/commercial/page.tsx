import Image from "next/image";
import { BeforeAfter } from "@/components/BeforeAfter";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { SectionHeader } from "@/components/SectionHeader";
import { IncludedItems } from "@/components/service/ServiceSections";
import { ArrowButton, ArrowChip, Eyebrow } from "@/components/ui";
import Link from "@/i18n/Link";
import { getContent } from "@/i18n/server";
import { fmt } from "@/i18n/text";
import { pageMetadata } from "@/lib/seo";
import { ESTIMATE_HREF } from "@/lib/site";

export async function generateMetadata() {
  const { locale, c } = await getContent();
  return pageMetadata({ locale, ...c.commercial.meta, path: "/commercial" });
}

const audienceImages = { pm: "commercial-comm-pm", gc: "commercial-comm-gc", biz: "commercial-comm-biz" } as const;

export default async function CommercialPage() {
  const { c } = await getContent();
  const p = c.commercial;
  const b = c.common.buttons;
  const ba = c.common.beforeAfter;
  const audiences = (Object.keys(audienceImages) as (keyof typeof audienceImages)[]).map((key) => ({
    ...c.home.audiences[key],
    image: audienceImages[key],
  }));
  // Only the first answer exists in Figma.
  const faqs = [p.faq.first, c.faq.gcPlans, c.faq.commercial, c.faq.problemFound];

  return (
    <>
      <Nav />
      <main>
        <PageHero
          path="/commercial"
          image="/img/pages/commercial-hero.webp"
          imageAlt={p.hero.imageAlt}
          crumbs={[{ label: c.common.crumbs.home, href: "/" }, { label: p.hero.crumb }]}
          eyebrow={p.hero.eyebrow}
          title={p.hero.title}
          lede={p.hero.lede}
          cta={{ label: b.requestCommercialEstimate, href: ESTIMATE_HREF }}
          checks={c.home.commercialChecks}
        />

        {/* Who we work with */}
        <section className="pt-18 lg:pt-[124px] pb-18 lg:pb-[122px]">
          <div className="wrap">
            <SectionHeader eyebrow={p.audiences.eyebrow} title={p.audiences.title} intro={p.audiences.intro} />
            <ul className="mobile-rail mt-10 grid gap-[18px] sm:grid-cols-2 lg:mt-[46px] lg:grid-cols-3">
              {audiences.map((a) => (
                <li key={a.image} className="hover-card flex flex-col sm:min-h-[520px] rounded-[4px] bg-white p-2.5">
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
                      {b.requestEstimateLower}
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
            <SectionHeader tone="dark" eyebrow={p.propertyTypes.eyebrow} title={p.propertyTypes.title} intro={p.propertyTypes.intro} />
            <ul className="mt-10 lg:mt-[57px] grid gap-px overflow-hidden rounded-[4px] border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-3">
              {p.propertyTypes.items.map((t) => (
                <li key={t.title} className="flex gap-4 bg-ink px-5 py-6 sm:px-[26px] sm:py-7">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[3px] bg-forest-2 text-sage">
                    <Icon name={t.icon} size={22} />
                  </span>
                  <div>
                    <h3 className="text-[19px] leading-[29.5px] font-bold text-white">{t.title}</h3>
                    <p className="mt-1 max-w-[290px] text-[14.5px] leading-[22.5px] text-muted-dark">{t.text}</p>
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
                alt={p.process.imageAlt}
                fill
                sizes="(min-width: 1024px) 568px, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <Eyebrow>{p.process.eyebrow}</Eyebrow>
              <h2 className="h-section-sm mt-4">
                <RichText value={p.process.title} />
              </h2>
              <p className="mt-4 max-w-[468px] text-[17px] leading-[26.4px] text-muted">{p.process.text}</p>
              <div className="mt-[27px]">
                <IncludedItems items={p.process.items} />
              </div>
            </div>
          </div>
        </section>

        {/* Featured project */}
        <section className="bg-stone pt-[66px] pb-16 lg:pb-[84px]">
          <div className="wrap">
            <SectionHeader eyebrow={p.featured.eyebrow} title={p.featured.title} intro={p.featured.intro} />
            {/* TODO: placeholder project from Figma. Replace name, details, and photos with a real commercial job. */}
            <div className="mt-10 lg:mt-[57px] grid gap-4 lg:grid-cols-[824fr_366fr]">
              <div className="rounded-[4px] bg-white p-2.5">
                <BeforeAfter
                  before="/img/pages/commercial-comm-before-1.webp"
                  after="/img/pages/commercial-comm-after-1.webp"
                  labels={{
                    before: ba.before,
                    after: ba.after,
                    beforeAlt: fmt(ba.beforeAlt, { alt: p.featured.alt }),
                    afterAlt: fmt(ba.afterAlt, { alt: p.featured.alt }),
                    drag: ba.drag,
                  }}
                />
                <div className="flex flex-wrap items-end justify-between gap-2 px-2 pt-4 pb-3">
                  <div>
                    <p className="text-[17px] leading-[26.4px] font-bold tracking-[-0.2px] text-text">{p.featured.name}</p>
                    <p className="text-[14px] leading-[21.7px] text-gray">{p.featured.type}</p>
                  </div>
                  <p className="text-[14px] leading-[21.7px] text-gray">{p.featured.place}</p>
                </div>
              </div>
              <aside className="flex flex-col rounded-[4px] bg-ink p-6 sm:p-9">
                <Eyebrow tone="dark">{p.featured.summaryEyebrow}</Eyebrow>
                <h3 className="mt-4 text-[28px] leading-[29px] font-bold tracking-[-0.7px] text-white">{p.featured.name}</h3>
                <p className="mt-4 text-[15.5px] leading-[24px] text-muted-dark">{p.featured.summary}</p>
                <dl className="mt-6 flex flex-col gap-3 border-y border-line-dark py-[18px]">
                  {p.featured.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-khaki uppercase">{k}</dt>
                      <dd className="text-[15px] leading-[23.3px] text-white">{v}</dd>
                    </div>
                  ))}
                </dl>
                <ArrowButton href={ESTIMATE_HREF} variant="sage" className="mt-auto w-full max-lg:mt-8">
                  {b.requestCommercialEstimate}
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
                <Eyebrow tone="dark">{p.quote.eyebrow}</Eyebrow>
                <h2 className="mt-3.5 text-[clamp(32px,3vw,42px)] leading-[1.04] font-bold tracking-[-1px] text-white">{p.quote.title}</h2>
                <p className="mt-3 max-w-[506px] text-[17px] leading-[26.4px] text-muted-dark">
                  {p.quote.text} <span className="text-sage">{p.quote.highlight}</span>
                </p>
              </div>
              <ArrowButton href={ESTIMATE_HREF} variant="sage">
                {p.quote.button}
              </ArrowButton>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-18 lg:pb-[120px]">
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
      <Footer cta={{ ...p.final, cta: b.requestCommercialEstimate }} />
    </>
  );
}
