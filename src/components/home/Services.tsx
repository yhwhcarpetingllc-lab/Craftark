"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services, type ServiceCategory } from "@/lib/services";
import { ESTIMATE_HREF, serviceHref } from "@/lib/site";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { RichText } from "../RichText";
import { ArrowChip, Eyebrow } from "../ui";

const filters: { label: string; value: ServiceCategory | "all" }[] = [
  { label: "All services", value: "all" },
  { label: "Flooring", value: "flooring" },
  { label: "Renovation", value: "renovation" },
];

type CatalogProps = { id?: string; eyebrow: string; title: RichTextValue; intro: string; className?: string };

/** Filterable grid of all services (home page and /services). */
export function ServicesCatalog({ id, eyebrow, title, intro, className = "pt-20 pb-[120px]" }: CatalogProps) {
  const [filter, setFilter] = useState<ServiceCategory | "all">("all");
  const visible = services.filter((s) => filter === "all" || s.category === filter);

  return (
    <section id={id} className={`scroll-mt-6 ${className}`}>
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="h-section mt-4 max-w-[600px]">
              <RichText value={title} />
            </h2>
            <p className="mt-4 max-w-[571px] text-[18px] leading-[27.9px] text-muted">
              {intro}
            </p>
          </div>

          <div role="tablist" aria-label="Filter services" className="inline-flex self-start rounded-[4px] border border-line bg-white p-[5px] lg:mb-[66px] lg:self-auto">
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={`h-[40px] rounded-[3px] px-4 text-[14px] font-semibold transition-colors ${
                  filter === f.value ? "bg-ink text-white" : "text-muted hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-[38px] grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((s) => (
            <li key={s.slug} className={`hover-card flex flex-col rounded-[4px] bg-white p-2.5 ${s.wide ? "sm:col-span-2" : ""}`}>
              <div className={`relative overflow-hidden rounded-[4px] bg-placeholder ${s.wide ? "aspect-[779/260]" : "aspect-[371/278]"}`}>
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  sizes={s.wide ? "(min-width: 1024px) 780px, 100vw" : "(min-width: 1024px) 371px, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col px-2.5 pt-5 pb-3.5">
                <h3 className="text-[23px] leading-[24px] font-bold tracking-[-0.3px] text-text">
                  <Link href={serviceHref(s.slug)} className="hover:text-forest">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] leading-[23.2px] font-semibold text-gray">{s.tagline}</p>
                <p className="mt-2 max-w-[760px] text-[15px] leading-[23.2px] text-gray">{s.description}</p>
                <Link
                  href={s.cta?.href ?? ESTIMATE_HREF}
                  className="group mt-auto inline-flex items-center gap-2.5 self-start pt-6 text-[15px] font-semibold text-text"
                >
                  {s.cta?.label ?? "Request an estimate"}
                  <ArrowChip className="size-6 bg-text text-[12px] text-white" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <ServicesCatalog
      id="services"
      eyebrow="Our services"
      title={"Every floor, done\nwith precision."}
      intro="Installation is our core. Each service starts with the right preparation and ends with a walkthrough."
    />
  );
}
