import Image from "next/image";
import { FaqList } from "@/components/FaqList";
import { Footer } from "@/components/Footer";
import { ServicesCatalog } from "@/components/home/Services";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { RichText } from "@/components/RichText";
import { SectionHeader } from "@/components/SectionHeader";
import { IncludedItems } from "@/components/service/ServiceSections";
import { ArrowButton, Eyebrow } from "@/components/ui";
import { getContent } from "@/i18n/server";
import { pageMetadata } from "@/lib/seo";
import { ESTIMATE_HREF } from "@/lib/site";

export async function generateMetadata() {
  const { locale, c } = await getContent();
  return pageMetadata({ locale, ...c.servicesPage.meta, path: "/services" });
}

export default async function ServicesPage() {
  const { c } = await getContent();
  const p = c.servicesPage;
  const b = c.common.buttons;
  // Only the first answer exists in Figma.
  const faqs = [c.faq.types, c.faq.removal, c.faq.subfloor, c.faq.start, c.faq.problemFound];

  return (
    <>
      <Nav />
      <main>
        <PageHero
          path="/services"
          image="/img/pages/services-hero.webp"
          imageAlt={p.hero.imageAlt}
          crumbs={[{ label: c.common.crumbs.home, href: "/" }, { label: c.common.crumbs.services }]}
          eyebrow={p.hero.eyebrow}
          title={p.hero.title}
          lede={p.hero.lede}
          cta={{ label: b.requestEstimate, href: ESTIMATE_HREF }}
          stats={p.hero.stats}
        />

        <ServicesCatalog id="all" eyebrow={p.catalog.eyebrow} title={p.catalog.title} intro={p.catalog.intro} className="pt-[124px] pb-[91px]" />

        <section className="bg-stone py-[66px] lg:pb-[154px]">
          <div className="wrap grid gap-12 lg:grid-cols-[511px_1fr] lg:gap-[72px]">
            <div className="flex flex-col">
              <Eyebrow>{p.included.eyebrow}</Eyebrow>
              <h2 className="h-section-sm mt-4">
                <RichText value={p.included.title} />
              </h2>
              <p className="mt-4 max-w-[448px] text-[17px] leading-[26.4px] text-muted">{p.included.text}</p>
              <ArrowButton href={ESTIMATE_HREF} className="mt-[15px] self-start">
                {b.requestEstimate}
              </ArrowButton>
              <div className="relative mt-8 aspect-[511/383] overflow-hidden rounded-[4px] bg-placeholder lg:mt-auto">
                <Image
                  src="/img/pages/services-included.webp"
                  alt={p.included.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 511px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <IncludedItems items={p.included.items} />
          </div>
        </section>

        <section className="bg-ink pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
          <div className="wrap">
            <SectionHeader
              tone="dark"
              eyebrow={p.materials.eyebrow}
              title={p.materials.title}
              intro={p.materials.intro}
              action={
                <ArrowButton href="/supply-install" variant="sage">
                  {p.materials.action}
                </ArrowButton>
              }
            />
            <ol className="mt-10 lg:mt-[57px] grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
              {p.materials.items.map((m, i) => (
                <li key={m.title} className="hover-card flex min-h-[150px] flex-col rounded-[4px] bg-forest-2 p-5 max-sm:px-4">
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
              <Eyebrow>{p.faq.eyebrow}</Eyebrow>
              <h2 className="h-section-sm mt-4">{p.faq.title}</h2>
              <p className="mt-4 max-w-[449px] text-[17px] leading-[26.4px] text-muted">{p.faq.text}</p>
              <ArrowButton href="/#faq" className="mt-6">
                {b.allFaqs}
              </ArrowButton>
            </div>
            <FaqList items={faqs} />
          </div>
        </section>
      </main>
      <Footer cta={p.final} />
    </>
  );
}
