import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Benefits, Fit, HowItWorks, Included, Overview, Price, Related, ServiceFaq } from "@/components/service/ServiceSections";
import { getServicePage, servicePages } from "@/lib/service-pages";
import { services } from "@/lib/services";
import { ESTIMATE_HREF } from "@/lib/site";

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const page = getServicePage(slug);
  const service = services.find((s) => s.slug === slug);
  if (!page || !service) return {};
  return {
    title: `${service.title} in NJ, NY & PA | YHWH TRUERISE`,
    description: page.lede,
  };
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const page = getServicePage(slug);
  const service = services.find((s) => s.slug === slug);
  if (!page || !service) notFound();

  return (
    <>
      <Nav />
      <main>
        <PageHero
          image={`/img/services/${slug}-hero.webp`}
          crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]}
          eyebrow={page.eyebrow}
          title={page.title}
          lede={page.lede}
          cta={{ label: "Get a Free Estimate", href: ESTIMATE_HREF }}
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
      <Footer cta={{ title: page.final.title, text: page.final.text, cta: "Get a Free Estimate" }} />
    </>
  );
}
