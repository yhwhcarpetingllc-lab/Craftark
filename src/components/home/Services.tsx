import { servicesIn } from "@/i18n/content";
import { getContent } from "@/i18n/server";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { ServicesCatalogClient } from "./ServicesCatalogClient";

type CatalogProps = { id?: string; eyebrow: string; title: RichTextValue; intro: string; className?: string };

/** Filterable grid of all services (home page and /services), in the page's language. */
export async function ServicesCatalog(props: CatalogProps) {
  const { c } = await getContent();
  return (
    <ServicesCatalogClient
      {...props}
      services={servicesIn(c)}
      labels={{ ...c.home.catalog, requestEstimate: c.common.buttons.requestEstimateLower }}
    />
  );
}

export async function Services() {
  const { c } = await getContent();
  const s = c.home.services;
  return <ServicesCatalog id="services" eyebrow={s.eyebrow} title={s.title} intro={s.intro} />;
}
