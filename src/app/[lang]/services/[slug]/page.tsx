import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Benefits, Fit, HowItWorks, Included, Overview, Price, Related, ServiceFaq } from "@/components/service/ServiceSections";
import { localePath } from "@/i18n/config";
import { getContent } from "@/i18n/server";
import { fmt } from "@/i18n/text";
import { servicePages } from "@/lib/service-pages";
import { absoluteUrl, areaServed, BUSINESS_ID, JsonLd, pageMetadata } from "@/lib/seo";
import { ESTIMATE_HREF, serviceHref } from "@/lib/site";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/[lang]/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const { locale, c } = await getContent();
  const service = c.services[slug];
  if (!c.servicePages[slug] || !service) return {};
  return pageMetadata({
    locale,
    title: fmt(c.servicePageUi.metaTitle, { service: service.title }),
    description: service.metaDescription,
    path: serviceHref(slug),
  });
}

export default async function ServicePage(props: PageProps<"/[lang]/services/[slug]">) {
  const { slug } = await props.params;
  const { locale, c } = await getContent();
  const page = c.servicePages[slug];
  const service = c.services[slug];
  if (!page || !service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: absoluteUrl(localePath(locale, serviceHref(slug))),
    image: absoluteUrl(`/img/services/${slug}-hero.webp`),
    provider: { "@id": BUSINESS_ID },
    areaServed,
  };

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <Nav />
      <main>
        <PageHero
          path={serviceHref(slug)}
          image={`/img/services/${slug}-hero.webp`}
          imageAlt={fmt(c.servicePageUi.imageAlt, { service: service.title })}
          crumbs={[
            { label: c.common.crumbs.home, href: "/" },
            { label: c.common.crumbs.services, href: "/services" },
            { label: service.title },
          ]}
          eyebrow={page.eyebrow}
          title={page.title}
          lede={page.lede}
          cta={{ label: c.common.buttons.getFreeEstimate, href: ESTIMATE_HREF }}
          stats={page.stats}
        />
        <Overview page={page} />
        <Price page={page} />
        <Fit page={page} />
        <Benefits page={page} />
        <Included page={page} />
        <HowItWorks page={page} />
        <ServiceFaq page={page} name={service.title} />
        <Related page={page} />
      </main>
      <Footer cta={{ title: page.final.title, text: page.final.text, cta: c.common.buttons.getFreeEstimate }} />
    </>
  );
}
