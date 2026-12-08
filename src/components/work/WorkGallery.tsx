"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { fmt } from "@/i18n/text";
import type { WorkCategory } from "@/lib/work";

export type WorkProject = {
  slug: string;
  category: WorkCategory;
  title: string;
  summary: string;
  photos: string[];
};

type Labels = {
  filters: { label: string; all: string } & Record<WorkCategory, string>;
  card: { view: string; photos: string };
  loadMore: string;
  showing: string;
  gallery: { close: string; previous: string; next: string; counter: string; photoAlt: string };
};

const PAGE = 9;

/** Filterable project grid with a full-screen photo viewer (Our Work page). */
export function WorkGallery({ projects, categories, labels }: { projects: WorkProject[]; categories: WorkCategory[]; labels: Labels }) {
  const [filter, setFilter] = useState<WorkCategory | "all">("all");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState<{ project: WorkProject; index: number } | null>(null);

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);
  const shown = filtered.slice(0, limit);

  const chip = (active: boolean) =>
    `h-[38px] rounded-full border px-4 text-[14px] font-medium transition-colors ${
      active ? "border-ink bg-ink text-white" : "border-ink/20 text-ink hover:border-ink/50"
    }`;

  return (
    <>
      <div className="border-b border-ink/12">
        <div className="wrap pb-6">
          <div role="group" aria-label={labels.filters.label} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {(["all", ...categories] as const).map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => {
                  setFilter(key);
                  setLimit(PAGE);
                }}
                className={`shrink-0 ${chip(filter === key)}`}
              >
                {key === "all" ? labels.filters.all : labels.filters[key]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="wrap pt-10 pb-18 lg:pt-[56px] lg:pb-[100px]">
        <ul className="grid gap-x-[14px] gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
          {shown.map((p) => (
            <li key={p.slug}>
              <button type="button" onClick={() => setOpen({ project: p, index: 0 })} className="group block w-full text-left">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[4px] bg-placeholder">
                  <Image
                    src={p.photos[0]}
                    alt={fmt(labels.gallery.photoAlt, { title: p.title, n: 1 })}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                  />
                  <span aria-hidden className="absolute inset-0 bg-ink/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span
                    aria-hidden
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[4px] bg-cream px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    {labels.card.view} →
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-full bg-cream/92 px-3 py-1 text-[11px] font-semibold tracking-[1px] text-ink uppercase">
                    {fmt(labels.card.photos, { n: p.photos.length })}
                  </span>
                </span>
                <span className="mt-4 block text-[12px] font-semibold tracking-[1.6px] text-forest uppercase">{labels.filters[p.category]}</span>
                <span className="mt-1 flex items-start justify-between gap-4">
                  <span className="text-[20px] leading-[1.35] font-bold tracking-[-0.2px] text-text">{p.title}</span>
                  <span aria-hidden className="mt-0.5 text-[22px] leading-none transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
                <span className="mt-1 block max-w-[360px] text-[14px] leading-[21px] text-muted">{p.summary}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-3 lg:mt-16">
          {shown.length < filtered.length && (
            <button
              type="button"
              onClick={() => setLimit((n) => n + PAGE)}
              className="h-[46px] rounded-[4px] border border-ink/30 px-6 text-[15px] font-semibold transition-colors hover:bg-ink/5"
            >
              {labels.loadMore}
            </button>
          )}
          <p className="text-[13px] text-muted" aria-live="polite">
            {fmt(labels.showing, { shown: shown.length, total: filtered.length })}
          </p>
        </div>
      </section>

      {open && <Viewer project={open.project} start={open.index} labels={labels.gallery} onClose={() => setOpen(null)} />}
    </>
  );
}

function Viewer({ project, start, labels, onClose }: { project: WorkProject; start: number; labels: Labels["gallery"]; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const total = project.photos.length;
  const go = useCallback((step: number) => setIndex((i) => (i + step + total) % total), [total]);

  useEffect(() => {
    // Don't close() in the cleanup: that fires onClose, which would shut the viewer as soon as it opens
    // (effects re-run in development). Unmounting removes the dialog anyway.
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  const arrow = "grid size-11 place-items-center rounded-[4px] bg-white/10 text-[20px] text-white transition-colors hover:bg-white/20";

  return (
    <dialog
      ref={ref}
      aria-label={project.title}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink/96 p-0 text-white backdrop:bg-ink/80"
    >
      <div className="wrap flex h-full flex-col py-4 sm:py-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[20px] leading-[1.3] font-bold">{project.title}</p>
            <p className="mt-1 max-w-[560px] text-[14px] leading-[21px] text-muted-dark">{project.summary}</p>
          </div>
          <button type="button" onClick={onClose} aria-label={labels.close} className={arrow}>
            ✕
          </button>
        </div>

        <div className="relative my-4 min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <Image
            key={project.photos[index]}
            src={project.photos[index]}
            alt={fmt(labels.photoAlt, { title: project.title, n: index + 1 })}
            fill
            sizes="100vw"
            className="object-contain"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <button type="button" onClick={() => go(-1)} aria-label={labels.previous} className={arrow} disabled={total < 2}>
            ←
          </button>
          <p className="text-[14px] text-khaki" aria-live="polite">
            {fmt(labels.counter, { n: index + 1, total })}
          </p>
          <button type="button" onClick={() => go(1)} aria-label={labels.next} className={arrow} disabled={total < 2}>
            →
          </button>
        </div>
      </div>
    </dialog>
  );
}
