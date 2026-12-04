"use client";

import Image from "next/image";
import Link from "@/i18n/Link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Service, ServiceCategory } from "@/lib/services";
import { ESTIMATE_HREF, serviceHref } from "@/lib/site";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { RichText } from "../RichText";
import { ArrowChip, Eyebrow } from "../ui";

export type CatalogLabels = { filterLabel: string; all: string; flooring: string; renovation: string; requestEstimate: string };

export type CatalogProps = {
  id?: string;
  eyebrow: string;
  title: RichTextValue;
  intro: string;
  className?: string;
  /** Already in the page's language, in catalog order. */
  services: Service[];
  labels: CatalogLabels;
};

/** Filterable grid of all services (home page and /services). */
export function ServicesCatalogClient({ id, eyebrow, title, intro, className = "pt-20 pb-[120px]", services, labels }: CatalogProps) {
  const filters: { label: string; value: ServiceCategory | "all" }[] = [
    { label: labels.all, value: "all" },
    { label: labels.flooring, value: "flooring" },
    { label: labels.renovation, value: "renovation" },
  ];
  const [filter, setFilter] = useState<ServiceCategory | "all">("all");
  const grid = useRef<HTMLUListElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{ x: number; w: number } | null>(null);
  const shown = (s: (typeof services)[number]) => filter === "all" || s.category === filter;

  // Keep the sliding pill under the active tab (also after resizes and font loading)
  useLayoutEffect(() => {
    const measure = () => {
      const active = tabs.current?.querySelector<HTMLElement>("[aria-selected=true]");
      if (active) setIndicator({ x: active.offsetLeft, w: active.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [filter]);

  const busy = useRef(false);

  /**
   * Re-filter with a clean crossfade: current cards fade out together, the grid eases to its new
   * height while empty, then the new set fades up in a light stagger. Cards never leave the layout flow.
   */
  const changeFilter = (next: ServiceCategory | "all") => {
    const list = grid.current;
    if (next === filter || busy.current || !list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFilter(next);
      return;
    }
    busy.current = true;

    const items = Array.from(list.children) as HTMLElement[];
    // Cancel any pending scroll entrance on these cards so it can’t replay later
    ScrollTrigger.getAll()
      .filter((t) => items.includes(t.trigger as HTMLElement))
      .forEach((t) => t.kill());
    gsap.killTweensOf(items);

    const current = items.filter((el) => el.offsetParent !== null);
    gsap.to(current, {
      opacity: 0,
      y: -6,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => {
        const fromHeight = list.offsetHeight;
        flushSync(() => setFilter(next));
        list.scrollLeft = 0; // phones: start the filtered rail at its first card
        const toHeight = list.offsetHeight;
        const incoming = items.filter((el) => el.offsetParent !== null);

        gsap.set(items, { clearProps: "visibility,transform,rotate,rotateX,rotateY,scale" });
        gsap.set(incoming, { opacity: 0, y: 14 });
        gsap.fromTo(
          list,
          { height: fromHeight, overflow: "hidden" },
          { height: toHeight, duration: 0.45, ease: "power3.inOut", clearProps: "height,overflow" },
        );
        gsap.to(incoming, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
          stagger: 0.045,
          delay: 0.12,
          clearProps: "opacity,transform",
          onComplete: () => {
            busy.current = false;
            ScrollTrigger.refresh();
          },
        });
      },
    });
  };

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

          <div
            ref={tabs}
            role="tablist"
            aria-label={labels.filterLabel}
            className="relative inline-flex self-start rounded-[4px] max-sm:flex max-sm:w-full border border-line bg-white p-[5px] lg:mb-[66px] lg:self-auto"
          >
            <span
              aria-hidden
              className="absolute top-[5px] left-0 h-[40px] rounded-[3px] bg-ink shadow-[0_6px_16px_-6px_rgba(38,48,40,0.6)] transition-[transform,width,opacity] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: indicator?.w ?? 0, transform: `translateX(${indicator?.x ?? 0}px)`, opacity: indicator ? 1 : 0 }}
            />
            {filters.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={filter === f.value}
                onClick={() => changeFilter(f.value)}
                className={`relative z-10 h-[40px] rounded-[3px] px-4 text-[14px] max-sm:flex-1 max-sm:px-2 font-semibold transition-colors duration-500 ${
                  filter === f.value ? "text-white" : "text-muted hover:text-ink"
                } ${!indicator && filter === f.value ? "bg-ink" : ""}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul ref={grid} className="mobile-rail relative mt-[38px] grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.slug}
              className={`hover-card group/card relative cursor-pointer flex-col rounded-[4px] bg-white p-2.5 ${s.wide ? "sm:col-span-2" : ""} ${shown(s) ? "flex" : "hidden"}`}
            >
              <div className={`relative overflow-hidden rounded-[4px] bg-placeholder ${s.wide ? "aspect-[371/278] sm:aspect-[779/260]" : "aspect-[371/278]"}`}>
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
                  <Link
                    href={serviceHref(s.slug)}
                    className="transition-colors group-hover/card:text-forest after:absolute after:inset-0 after:z-[1] after:rounded-[4px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-forest"
                  >
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] leading-[23.2px] font-semibold text-gray">{s.tagline}</p>
                <p className="mt-2 max-w-[760px] text-[15px] max-sm:line-clamp-4 leading-[23.2px] text-gray">{s.description}</p>
                <Link
                  href={s.cta?.href ?? ESTIMATE_HREF}
                  className="group relative z-[2] mt-auto inline-flex items-center gap-2.5 self-start pt-6 text-[15px] font-semibold text-text hover:text-forest"
                >
                  {s.cta?.label ?? labels.requestEstimate}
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

