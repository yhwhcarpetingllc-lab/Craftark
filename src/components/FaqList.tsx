"use client";

import Link from "next/link";
import { useState } from "react";
import { ESTIMATE_HREF } from "@/lib/site";

export type FaqItem = { q: string; a?: string };

/** Accordion used on the home page and every inner page FAQ. */
export function FaqList({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q} className={`rounded-[4px] transition-colors ${isOpen ? "bg-ink" : "bg-white"}`}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16.5px] leading-[24px] sm:gap-6 sm:px-[22px] sm:py-[21px] sm:text-[18px] sm:leading-[27.9px] font-semibold tracking-[-0.2px] ${
                  isOpen ? "text-white" : "text-ink"
                }`}
              >
                {f.q}
                <span
                  aria-hidden
                  className={`grid size-8 shrink-0 place-items-center rounded-[3px] text-[20px] leading-none font-normal ${
                    isOpen ? "bg-khaki text-ink" : "bg-ink text-white"
                  }`}
                >
                  {isOpen ? "–" : "+"}
                </span>
              </button>
            </h3>
            <div id={`faq-${i}`} hidden={!isOpen} className="-mt-[2px] px-5 pb-5 sm:px-[22px] sm:pb-[22px]">
              {f.a ? (
                <p className="max-w-[580px] text-[16px] leading-[25px] text-muted-dark sm:text-[17px] sm:leading-[26.4px]">{f.a}</p>
              ) : (
                // TODO: answer pending from the client (not in the Figma file).
                <p className="max-w-[580px] text-[16px] leading-[25px] text-muted-dark sm:text-[17px] sm:leading-[26.4px]">
                  It depends on your space and project.{" "}
                  <Link href={ESTIMATE_HREF} className="text-sage hover:underline">
                    Send us your project details
                  </Link>{" "}
                  and we’ll answer it with your estimate.
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
