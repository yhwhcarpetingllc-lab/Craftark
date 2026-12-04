import Image from "next/image";
import { Footer } from "@/components/Footer";
import { Icon, type IconName } from "@/components/Icon";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { ArrowButton, CheckItem } from "@/components/ui";
import { getContent } from "@/i18n/server";
import { fmt } from "@/i18n/text";
import { pageMetadata } from "@/lib/seo";
import { ESTIMATE_HREF } from "@/lib/site";

export async function generateMetadata() {
  const { locale, c } = await getContent();
  return pageMetadata({ locale, ...c.processPage.meta, path: "/process" });
}

const commitmentIcons: IconName[] = ["document", "person", "layers", "camera-alt"];

export default async function ProcessPage() {
  const { c } = await getContent();
  const p = c.processPage;
  const commitments = c.home.commitments.map((item, i) => ({ ...item, icon: commitmentIcons[i] }));

  return (
    <>
      <Nav />
      <main>
        <PageHero
          path="/process"
          image="/img/pages/process-hero.webp"
          imageAlt={p.hero.imageAlt}
          crumbs={[{ label: c.common.crumbs.home, href: "/" }, { label: p.hero.crumb }]}
          eyebrow={p.hero.eyebrow}
          title={p.hero.title}
          lede={p.hero.lede}
          cta={{ label: c.common.buttons.startProject, href: ESTIMATE_HREF }}
          stats={p.hero.stats}
        />

        <section className="pt-18 lg:pt-[120px] pb-18 lg:pb-[120px]" aria-label={p.stepsLabel}>
          <ol className="wrap">
            {p.steps.map((s, i) => {
              const imageFirst = i % 2 === 0;
              return (
                <li
                  key={s.id}
                  id={s.id}
                  className={`grid scroll-mt-6 items-center gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-[72px] ${
                    i > 0 ? "mt-12 border-t border-muted-dark pt-12 sm:mt-16 sm:pt-16" : ""
                  }`}
                >
                  <div className={`relative aspect-[568/454] overflow-hidden rounded-[4px] bg-placeholder ${imageFirst ? "" : "lg:order-2"}`}>
                    <Image
                      src={`/img/pages/process-step-${i + 1}.webp`}
                      alt={fmt(c.common.stepAlt, { n: i + 1, title: s.title })}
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
                      <span className="sr-only">{fmt(c.common.stepLabel, { n: i + 1 })}: </span>
                      {s.title}
                    </h2>
                    <p className="mt-3 max-w-[478px] text-[18px] leading-[27.9px] text-gray">{s.text}</p>
                    <ul className="mt-6 grid gap-x-[50px] gap-y-2.5 text-[15.5px] leading-[24px] text-text sm:grid-cols-2">
                      {s.checks.map((check) => (
                        <CheckItem key={check} tone="dark">
                          {check}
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
              eyebrow={p.commitments.eyebrow}
              title={p.commitments.title}
              intro={p.commitments.intro}
              action={
                <ArrowButton href={ESTIMATE_HREF} variant="sage">
                  {c.common.buttons.startProject}
                </ArrowButton>
              }
            />
            <ul className="mt-10 lg:mt-[57px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
              {commitments.map((item) => (
                <li key={item.title} className="hover-card rounded-[4px] bg-forest-2 p-5 max-sm:flex max-sm:gap-4 sm:min-h-[194px] sm:p-[26px]">
                  <span className="grid size-[42px] shrink-0 place-items-center rounded-[3px] bg-sage text-ink">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <h3 className="text-[19px] leading-[29.5px] font-bold text-white sm:mt-[18px]">{item.title}</h3>
                  <p className="mt-1.5 max-w-[240px] text-[15px] leading-[23.3px] text-muted-dark">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer backdrop="bg-stone" cta={p.final} />
    </>
  );
}
