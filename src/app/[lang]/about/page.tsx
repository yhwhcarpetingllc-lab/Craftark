import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Comparison } from "@/components/home/Comparison";
import { Reels } from "@/components/home/Reels";
import { Icon } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowButton, Eyebrow } from "@/components/ui";
import { getContent } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { ESTIMATE_HREF } from "@/lib/site";

export async function generateMetadata() {
  const { locale, c } = await getContent();
  return pageMetadata({ locale, ...c.about.meta, path: "/about" });
}

export default async function AboutPage() {
  const { c } = await getContent();
  const a = c.about;
  return (
    <>
      <Nav />
      <main>
        <PageHero
          path="/about"
          image="/img/pages/about-hero.webp"
          imageAlt={a.hero.imageAlt}
          crumbs={[{ label: c.common.crumbs.home, href: "/" }, { label: a.hero.crumb }]}
          eyebrow={a.hero.eyebrow}
          title={a.hero.title}
          lede={a.hero.lede}
          cta={{ label: c.common.buttons.requestEstimate, href: ESTIMATE_HREF }}
          stats={a.hero.stats}
        />

        {/* Our story */}
        <section className="bg-stone pt-18 lg:pt-[120px] pb-[69px]">
          <div className="wrap grid gap-12 lg:grid-cols-[568px_1fr] lg:gap-[72px]">
            <div className="relative aspect-[568/560] overflow-hidden rounded-[4px] bg-placeholder">
              <Image src="/img/pages/about-story.webp" alt={a.story.imageAlt} fill sizes="(min-width: 1024px) 568px, 100vw" className="object-cover" />
            </div>
            <div className="lg:pt-[21px]">
              <Eyebrow>{a.story.eyebrow}</Eyebrow>
              <h2 className="h-section-sm mt-4">
                <RichText value={a.story.title} />
              </h2>
              <p className="mt-4 max-w-[468px] text-[17px] leading-[26.4px] text-muted">
                {a.story.p1}
              </p>
              <p className="mt-6 max-w-[468px] text-[17px] leading-[26.4px] text-muted">
                {a.story.p2}
              </p>
              <div className="mt-[26px] flex flex-wrap gap-2.5">
                <ArrowButton href="#why-us">{a.story.whyUs}</ArrowButton>
                <ArrowButton href="/process" variant="outline">
                  {a.story.process}
                </ArrowButton>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, vision & purpose */}
        <section className="pt-18 lg:pt-[124px] pb-18 lg:pb-[125px]">
          <div className="wrap">
            <SectionHeader
              eyebrow={a.principles.eyebrow}
              title={a.principles.title}
              intro={a.principles.intro}
            />
            <ul className="mt-9 grid gap-[14px] lg:grid-cols-3">
              {a.principles.items.map((p) => (
                <li key={p.label} className="rounded-[4px] border-t-[3px] border-sage bg-ink px-6 py-7 sm:min-h-[266px] sm:px-9 sm:pt-[33px] sm:pb-9">
                  <p className="text-[12px] leading-[18.6px] font-semibold tracking-[1.7px] text-sage uppercase">{p.label}</p>
                  <p className="mt-[13px] text-[clamp(20px,1.7vw,23px)] leading-[1.4] tracking-[-0.2px] text-white">{p.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-[29px] flex flex-col gap-4 rounded-[4px] bg-forest px-6 py-7 sm:p-[34px] lg:flex-row lg:items-center lg:justify-between">
              <p className="text-[clamp(24px,2.3vw,32px)] leading-[1.4] font-bold tracking-[-0.6px] text-white">
                {a.principles.line1} <span className="text-sage">{a.principles.line2}</span>
              </p>
              <p className="shrink-0 text-[13px] leading-[20.2px] font-semibold tracking-[1.8px] text-sage uppercase">{a.principles.promise}</p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-ink pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              tone="dark"
              eyebrow={a.values.eyebrow}
              title={a.values.title}
              intro={a.values.intro}
            />
            <ol className="mobile-rail mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-[57px] lg:grid-cols-5">
              {a.values.items.map((v, i) => (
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
              eyebrow={a.reasons.eyebrow}
              title={a.reasons.title}
              intro={a.reasons.intro}
            />
            <ul className="mt-10 lg:mt-[57px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-3">
              {a.reasons.items.map((r) => (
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

        <Comparison {...a.comparison} />

        <Reels id="crew" {...a.crew} className="pt-[124px] pb-[121px]" />
      </main>
      <Footer cta={a.final} />
    </>
  );
}
