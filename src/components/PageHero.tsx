import Image from "next/image";
import Link from "@/i18n/Link";
import { localePath } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import type { ReactNode } from "react";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { breadcrumbJsonLd, JsonLd } from "@/lib/seo";
import { RichText } from "./RichText";
import { Icon } from "./Icon";
import { CountUp } from "./motion/CountUp";
import { ArrowButton, Eyebrow } from "./ui";

type Crumb = { label: string; href?: string };

type PageHeroProps = {
  /** The page's own path, used as the last breadcrumb in the structured data. */
  path: string;
  image: string;
  imageAlt: string;
  crumbs: Crumb[];
  eyebrow: string;
  title: RichTextValue;
  lede: ReactNode;
  cta: { label: string; href: string };
  stats?: { value: string; label: string }[];
  /** Alternative to stats: a row of ticked selling points. */
  checks?: string[];
};

/** Dark photo header shared by every inner page (Figma: section.phero). */
export async function PageHero({ path, image, imageAlt, crumbs, eyebrow, title, lede, cta, stats, checks }: PageHeroProps) {
  const locale = await getLocale();
  const jsonCrumbs = crumbs.map((c) => ({ ...c, href: c.href && localePath(locale, c.href) }));
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-forest-2">
      <JsonLd data={breadcrumbJsonLd(jsonCrumbs, localePath(locale, path))} />
      <div data-hero-media className="absolute inset-0 -z-10 overflow-hidden">
        <div data-hero-parallax className="absolute -inset-[6%]">
          <Image src={image} alt={imageAlt} fill preload sizes="100vw" className="object-cover" />
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#191919]/75 via-[#191919]/35 to-transparent" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/50 via-ink/30 to-ink/75" />

      <div className="wrap pt-28 sm:pt-[120px]">
        <nav aria-label="Breadcrumb" data-hero-fade>
          <ol className="flex flex-wrap items-center gap-x-2.5 text-[14px] leading-[21.7px] text-khaki">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2.5">
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 && <span aria-hidden>/</span>}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-6 grid gap-7 sm:mt-[30px] sm:gap-10 lg:grid-cols-[1fr_396px] lg:items-end lg:gap-12">
          <div>
            <div data-hero-fade>
              <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            </div>
            <h1 data-hero-title className="mt-4 max-w-[720px] text-[clamp(40px,5.8vw,83.5px)] leading-[0.98] font-bold tracking-[-0.035em] text-white">
              <RichText value={title} />
            </h1>
          </div>
          <div data-hero-fade className="lg:pb-[10px]">
            <p className="text-[16.5px] leading-[24px] text-[#edf0e4] sm:text-[18px] sm:leading-[25px]">{lede}</p>
            <ArrowButton href={cta.href} variant="sage" className="mt-[23px]">
              {cta.label}
            </ArrowButton>
          </div>
        </div>

        {stats ? (
          <dl data-hero-rule className={`mt-10 grid grid-cols-2 border-t border-white/18 sm:mt-12 ${stats.length === 4 ? "lg:grid-cols-4" : "sm:grid-cols-3"}`}>
            {stats.map((s, i) => (
              <div
                key={s.label}
                data-hero-fade
                className={`border-white/18 py-4 sm:pt-[22px] sm:pb-7 ${
                  // phones: two columns, a rule between them and above the second row; an odd last stat spans both
                  `${i % 2 === 1 ? "max-sm:border-l max-sm:pl-4" : "max-sm:pr-3"} ${i >= 2 ? "max-sm:border-t" : ""} ${
                    i === stats.length - 1 && i % 2 === 0 ? "max-sm:col-span-2" : ""
                  }`
                } ${i > 0 ? "sm:border-l sm:pl-[23px]" : ""} ${stats.length === 4 && i === 2 ? "sm:max-lg:border-l-0 sm:max-lg:pl-0" : ""}`}
              >
                <dd className="text-[clamp(26px,3vw,43.2px)] leading-none font-bold tracking-[-1px] text-white sm:tracking-[-1.3px]">
                  <CountUp value={s.value} />
                </dd>
                <dt className="mt-2 text-[13px] leading-[19px] text-khaki sm:text-[14px] sm:leading-[21.7px]">{s.label}</dt>
              </div>
            ))}
          </dl>
        ) : checks ? (
          <ul data-hero-rule className="mt-10 grid gap-x-[28px] gap-y-2.5 border-t sm:mt-12 sm:flex sm:flex-wrap sm:gap-y-3 border-white/18 pt-[22px] pb-[26px] text-[15px] leading-[23.3px] text-[#edf0e4]">
            {checks.map((c) => (
              <li key={c} data-hero-fade className="flex items-center gap-2.5">
                <Icon name="check" size={18} className="text-sage" />
                {c}
              </li>
            ))}
          </ul>
        ) : (
          <div className="h-12 sm:h-[72px]" />
        )}
      </div>
    </section>
  );
}
