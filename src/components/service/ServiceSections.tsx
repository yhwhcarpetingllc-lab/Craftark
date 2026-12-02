import Image from "next/image";
import Link from "next/link";
import type { ServicePage } from "@/lib/service-pages";
import { services } from "@/lib/services";
import { ESTIMATE_HREF, serviceHref } from "@/lib/site";
import { FaqList } from "../FaqList";
import { Icon, type IconName } from "../Icon";
import { RichText } from "../RichText";
import { SectionHeader } from "../SectionHeader";
import { ArrowButton, ArrowChip, Eyebrow } from "../ui";

const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;

export function Overview({ page }: { page: ServicePage }) {
  const service = serviceBySlug(page.slug);
  return (
    <section className="bg-stone pt-18 lg:pt-[120px] pb-[62px]">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_568px] lg:gap-10">
        <div className="lg:pt-[21px]">
          <Eyebrow>Overview</Eyebrow>
          <h2 className="h-section-sm mt-4">
            <RichText value={page.overview.title} />
          </h2>
          <p className="mt-4 max-w-[568px] text-[clamp(19px,1.6vw,22px)] leading-[1.5] text-ink">{page.overview.lead}</p>
          <p className="mt-4 max-w-[546px] text-[17px] leading-[26.4px] text-muted">{page.overview.body}</p>
          <div className="mt-[17px] flex flex-wrap gap-2.5">
            <ArrowButton href={ESTIMATE_HREF}>Get a Free Estimate</ArrowButton>
            <ArrowButton href="/process" variant="outline">
              See Our Process
            </ArrowButton>
          </div>
        </div>
        <div className="relative aspect-[568/560] overflow-hidden rounded-[4px] bg-placeholder">
          <Image
            src={`/img/services/${page.slug}-detail.webp`}
            alt={`${service.title} detail`}
            fill
            sizes="(min-width: 1024px) 568px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

const priceOptions = [
  { title: "Installation only · Individual", text: "Instant price online for homes and personal projects" },
  { title: "Installation only · Commercial", text: "Companies, property managers, and contractors" },
  { title: "Supply & install", text: "Exclusive materials at trade prices, any budget" },
];

export function Price({ page }: { page: ServicePage }) {
  return (
    <section className="pt-[58px] pb-16 lg:pb-[94px]">
      <div className="wrap">
        <div className="grid gap-10 rounded-[4px] border-t-4 border-forest bg-white px-6 py-10 sm:px-[52px] sm:pt-[52px] sm:pb-[52px] lg:grid-cols-[1fr_523px] lg:gap-14">
          <div>
            <Eyebrow>Your price</Eyebrow>
            <h2 className="mt-4 text-[clamp(34px,3.4vw,48px)] leading-[1.04] font-bold tracking-[-1.2px]">
              <RichText value={page.price.title} />
            </h2>
            <p className="mt-4 max-w-[468px] text-[17px] leading-[26.4px] text-muted">{page.price.text}</p>
            <div className="mt-[23px] flex flex-wrap gap-2.5">
              <ArrowButton href={ESTIMATE_HREF}>Get a Free Estimate</ArrowButton>
              <ArrowButton href="/supply-install" variant="outline">
                Need the Material Too?
              </ArrowButton>
            </div>
          </div>
          <ul>
            {priceOptions.map((o) => (
              <li key={o.title} className="border-b border-line">
                <Link href={ESTIMATE_HREF} className="group flex items-center justify-between gap-6 py-4">
                  <span>
                    <span className="block text-[17.5px] leading-[27px] font-bold tracking-[-0.2px]">{o.title}</span>
                    <span className="mt-0.5 block text-[14px] leading-[21.7px] text-muted">{o.text}</span>
                  </span>
                  <ArrowChip className="size-[34px] shrink-0 bg-ink text-[16px] text-white" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Fit({ page }: { page: ServicePage }) {
  const { fit } = page;
  return (
    <section className="bg-stone pt-[62px] pb-16 lg:pb-[88px]">
      <div className="wrap">
        <SectionHeader eyebrow="Is it right for you?" title={fit.title} intro={fit.intro} />
        <div className="mt-10 lg:mt-[57px] grid gap-4 lg:grid-cols-[685fr_507fr]">
          <div className="rounded-[4px] bg-ink px-6 py-8 sm:px-10 sm:py-10 sm:pt-11 sm:pb-12">
            <Eyebrow tone="dark">A great fit if</Eyebrow>
            <h3 className="mt-3 text-[clamp(28px,2.4vw,34px)] leading-[1.04] font-bold tracking-[-0.8px] text-white">{fit.yesTitle}</h3>
            <ul className="mt-5 flex flex-col gap-3 text-[16.5px] leading-[25.6px] text-line">
              {fit.yes.map((item) => (
                <li key={item} className="flex gap-3.5">
                  <Icon name="check" size={20} className="mt-[3px] shrink-0 text-sage" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[4px] bg-white px-6 py-8 sm:px-10 sm:py-10 sm:pt-11 sm:pb-12">
            <Eyebrow>Consider another option if</Eyebrow>
            <h3 className="mt-3 text-[clamp(28px,2.4vw,34px)] leading-[1.04] font-bold tracking-[-0.8px]">{fit.noTitle}</h3>
            <ul className="mt-5 flex flex-col gap-3">
              {fit.no.map((item) => (
                <li key={item.text} className="flex gap-3.5">
                  <span aria-hidden className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-[3px] bg-placeholder text-[13px] font-bold text-muted">
                    ×
                  </span>
                  <span>
                    <span className="block text-[16.5px] leading-[25.6px]">{item.text}</span>
                    {item.alternative && (
                      <Link href={serviceHref(item.alternative)} className="mt-1 inline-block text-[14.5px] leading-[22.5px] font-semibold text-muted hover:text-ink">
                        See {serviceBySlug(item.alternative).title} →
                      </Link>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Benefits({ page }: { page: ServicePage }) {
  const { benefits } = page;
  return (
    <section className="bg-ink pt-18 lg:pt-[124px] pb-18 lg:pb-[120px]">
      <div className="wrap">
        <SectionHeader
          tone="dark"
          eyebrow="Benefits"
          title={benefits.title}
          intro={benefits.intro}
          action={
            <ArrowButton href={ESTIMATE_HREF} variant="sage">
              Get a Free Estimate
            </ArrowButton>
          }
        />
        <ul className="mt-10 lg:mt-[57px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {benefits.items.map((b) => (
            <li key={b.title} className="hover-card rounded-[4px] bg-forest-2 p-5 max-sm:flex max-sm:gap-4 sm:min-h-[217px] sm:p-[26px]">
              <span className="grid size-[42px] shrink-0 place-items-center rounded-[3px] bg-sage text-ink">
                <Icon name={b.icon} size={20} />
              </span>
              <h3 className="text-[19px] leading-[29.5px] font-bold text-white sm:mt-[18px]">{b.title}</h3>
              <p className="mt-1.5 max-w-[240px] text-[15px] leading-[23.3px] text-muted-dark">{b.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Included({ page }: { page: ServicePage }) {
  const { included } = page;
  return (
    <section className="py-18 lg:py-[120px]">
      <div className="wrap grid gap-12 lg:grid-cols-[511px_1fr] lg:gap-[72px]">
        <div>
          <Eyebrow>What’s included</Eyebrow>
          <h2 className="h-section-sm mt-4">
            <RichText value={included.title} />
          </h2>
          <p className="mt-4 max-w-[448px] text-[17px] leading-[26.4px] text-muted">{included.text}</p>
          <div className="mt-[27px] flex flex-col gap-2.5">
            <Link href={ESTIMATE_HREF} className="group flex items-center justify-between gap-6 rounded-[4px] border border-line bg-white px-5 py-[17px]">
              <span>
                <span className="block text-[18px] leading-[27.9px] font-bold">Installation only</span>
                <span className="mt-1 block text-[14px] leading-[21.7px] text-muted">You have the material. We prep and install it.</span>
              </span>
              <ArrowChip className="size-[34px] shrink-0 bg-ink text-[17px] text-white" />
            </Link>
            <Link href="/supply-install" className="group flex items-center justify-between gap-6 rounded-[4px] bg-ink px-5 py-[17px]">
              <span>
                <span className="block text-[18px] leading-[27.9px] font-bold text-white">Supply &amp; install</span>
                <span className="mt-1 block text-[14px] leading-[21.7px] text-muted-dark">We help you choose it, order it, and install it.</span>
              </span>
              <ArrowChip className="size-[34px] shrink-0 bg-sage text-[17px] text-ink" />
            </Link>
          </div>
        </div>

        <IncludedItems items={included.items} />
      </div>
    </section>
  );
}

export function HowItWorks({ page }: { page: ServicePage }) {
  return (
    <section className="bg-stone pt-[69px] pb-16 lg:pb-[95px]">
      <div className="wrap">
        <SectionHeader
          eyebrow="How it works"
          title={"Simple, start\nto finish."}
          intro={page.stepsIntro}
          action={<ArrowButton href="/process">Full Process</ArrowButton>}
        />
        <ol className="mt-10 lg:mt-[57px] grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {page.steps.map((s, i) => (
            <li key={s.title} className="hover-card rounded-[4px] bg-white p-5 sm:min-h-[228px] sm:p-[26px]">
              <span className="inline-block rounded-[3px] bg-ink px-2.5 py-[5px] text-[12px] leading-[18.6px] font-semibold tracking-[1px] text-white">
                Step 0{i + 1}
              </span>
              <h3 className="mt-2.5 text-[22px] leading-[34px] font-bold tracking-[-0.3px]">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-[23.3px] text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ServiceFaq({ page, name }: { page: ServicePage; name: string }) {
  return (
    <section className="pt-[68px] pb-[46px]">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_682px] lg:gap-10">
        <div>
          <Eyebrow>{name} FAQ</Eyebrow>
          <h2 className="h-section-sm mt-4">
            Common <br className="max-sm:hidden" />
            questions.
          </h2>
          <p className="mt-[15px] max-w-[454px] text-[17px] leading-[26.4px] text-muted">
            Have a question about your space? Send it with your project details and we’ll answer it with your estimate.
          </p>
          <div className="mt-[25px] flex flex-wrap gap-2.5">
            <ArrowButton href={ESTIMATE_HREF}>Ask About Your Project</ArrowButton>
            <ArrowButton href="/#faq" variant="outline">
              All FAQs
            </ArrowButton>
          </div>
        </div>
        <FaqList items={page.faq} />
      </div>
    </section>
  );
}

export function Related({ page }: { page: ServicePage }) {
  return (
    <section className="pt-[46px] pb-[75px]">
      <div className="wrap">
        <SectionHeader
          eyebrow="Related services"
          title={page.related.title}
          action={<ArrowButton href="/services">All Services</ArrowButton>}
        />
        <ul className="mobile-rail mt-10 grid gap-[18px] sm:grid-cols-2 lg:mt-[100px] lg:grid-cols-3">
          {page.related.items.map((r) => {
            const s = serviceBySlug(r.slug);
            return <RelatedCard key={r.slug} slug={r.slug} title={s.title} image={s.image} text={r.text} />;
          })}
        </ul>
      </div>
    </section>
  );
}

export function RelatedCard({ slug, title, image, text }: { slug: string; title: string; image: string; text: string }) {
  return (
    <li className="hover-card group/card relative flex cursor-pointer sm:min-h-[458px] flex-col rounded-[4px] bg-white p-2.5">
      <div className="relative aspect-[371/278] overflow-hidden rounded-[4px] bg-placeholder">
        <Image src={image} alt={title} fill sizes="(min-width: 1024px) 371px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="flex flex-1 flex-col px-2.5 pt-5 pb-3.5">
        <h3 className="text-[24px] leading-[25px] font-bold tracking-[-0.4px] text-text transition-colors group-hover/card:text-forest">{title}</h3>
        <p className="mt-2.5 text-[15px] leading-[23.2px] text-gray">{text}</p>
        <Link
          href={serviceHref(slug)}
          className="group mt-auto inline-flex items-center gap-2 self-start pt-5 text-[15px] font-semibold text-text after:absolute after:inset-0 after:z-[1] after:rounded-[4px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-forest"
        >
          View service
          <ArrowChip className="size-6 bg-text text-[12px] text-white" />
        </Link>
      </div>
    </li>
  );
}

/** Numbered checklist with icon tiles (Figma: ul.ilist). */
export function IncludedItems({ items }: { items: { icon: IconName; title: string; text: string }[] }) {
  return (
        <ol className="flex flex-col gap-2.5">
          {items.map((item, i) => (
            <li key={item.title} className="hover-card flex gap-4 rounded-[4px] bg-white px-5 py-5 sm:gap-[18px] sm:px-6 sm:py-[22px]">
              <span className="grid size-11 sm:size-[52px] shrink-0 place-items-center rounded-[3px] bg-ink text-sage">
                <Icon name={item.icon} size={24} />
              </span>
              <div>
                <p className="text-[12px] leading-[18.6px] font-semibold tracking-[1.4px] text-muted">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-[18px] leading-[26px] font-bold tracking-[-0.2px] sm:mt-2 sm:text-[20px] sm:leading-[31px]">{item.title}</h3>
                <p className="mt-1 text-[15.5px] leading-[24px] text-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
  );
}
