import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ArrowButton, Eyebrow } from "@/components/ui";
import { servicesIn } from "@/i18n/content";
import Link from "@/i18n/Link";
import { getContent } from "@/i18n/server";
import { ESTIMATE_HREF, serviceHref } from "@/lib/site";

// Next.js already sends a 404 status and <meta name="robots" content="noindex"> here.
export async function generateMetadata(): Promise<Metadata> {
  const { c } = await getContent();
  return { title: c.common.notFound.metaTitle };
}

/** A real 404 that keeps visitors (and crawlers) moving to pages that exist. */
export default async function NotFound() {
  const { c } = await getContent();
  const t = c.common.notFound;
  return (
    <>
      <Nav />
      <main className="bg-ink pt-40 pb-[200px] text-white sm:pt-48">
        <div className="wrap">
          <Eyebrow tone="dark">{t.eyebrow}</Eyebrow>
          <h1 className="mt-4 max-w-[720px] text-[clamp(40px,5.8vw,83.5px)] leading-[0.98] font-bold tracking-[-0.035em]">
            {t.titleStart}
            <span className="text-sage">{t.titleAccent}</span>
          </h1>
          <p className="mt-5 max-w-[520px] text-[18px] leading-[27px] text-[#edf0e4]">{t.text}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <ArrowButton href="/" variant="sage">
              {t.home}
            </ArrowButton>
            <ArrowButton href={ESTIMATE_HREF} variant="ghost">
              {c.common.buttons.requestEstimate}
            </ArrowButton>
          </div>
          <nav aria-label={t.services} className="mt-14 border-t border-white/18 pt-8">
            <h2 className="text-[12px] font-semibold tracking-[2.9px] text-sage uppercase">{t.services}</h2>
            <ul className="mt-4 grid gap-x-8 gap-y-2 text-[16px] text-muted-dark sm:grid-cols-2 lg:grid-cols-3">
              {servicesIn(c).map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className="inline-block py-1 hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
