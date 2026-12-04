"use client";

import { useState } from "react";
import Link from "@/i18n/Link";
import { ESTIMATE_HREF } from "@/lib/site";

export type FaqItem = { q: string; a?: string };
export type FaqFallback = { before: string; link: string; after: string };

const EASE = "ease-[var(--ease-out)]";

/**
 * Accordion used on the home page and every inner page FAQ.
 * Opening animates the panel's height (grid rows 0fr → 1fr), fades and lifts the answer in,
 * cross-fades the card colours and turns the "+" into a "–" by rotating its vertical bar away.
 */
export function FaqAccordion({ items, fallback }: { items: FaqItem[]; fallback: FaqFallback }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <li
            key={f.q}
            className={`rounded-[4px] transition-[background-color,box-shadow] duration-500 ${EASE} ${
              isOpen ? "bg-ink shadow-[0_18px_40px_-22px_rgba(38,48,40,0.55)]" : "bg-white hover:shadow-[0_10px_30px_-20px_rgba(38,48,40,0.4)]"
            }`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`group flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[16.5px] leading-[24px] sm:gap-6 sm:px-[22px] sm:py-[21px] sm:text-[18px] sm:leading-[27.9px] font-semibold tracking-[-0.2px] transition-colors duration-500 ${EASE} ${
                  isOpen ? "text-white" : "text-ink"
                }`}
              >
                {f.q}
                <span
                  aria-hidden
                  className={`relative grid size-8 shrink-0 place-items-center rounded-[3px] transition-[background-color,color,rotate] duration-500 ${EASE} ${
                    isOpen ? "rotate-180 bg-khaki text-ink" : "bg-ink text-white group-hover:rotate-90"
                  }`}
                >
                  <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
                  <span
                    className={`absolute h-3 w-[1.5px] rounded-full bg-current transition-[rotate,opacity] duration-500 ${EASE} ${
                      isOpen ? "rotate-90 opacity-0" : ""
                    }`}
                  />
                </span>
              </button>
            </h3>
            <div
              id={`faq-${i}`}
              role="region"
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-500 ${EASE} ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div
                  className={`-mt-[2px] px-5 pb-5 transition-[opacity,translate] sm:px-[22px] sm:pb-[22px] ${EASE} ${
                    isOpen ? "translate-y-0 opacity-100 delay-100 duration-500" : "-translate-y-2 opacity-0 duration-200"
                  }`}
                >
                  {f.a ? (
                    <p className="max-w-[580px] text-[16px] leading-[25px] text-muted-dark sm:text-[17px] sm:leading-[26.4px]">{f.a}</p>
                  ) : (
                    // TODO: answer pending from the client (not in the Figma file).
                    <p className="max-w-[580px] text-[16px] leading-[25px] text-muted-dark sm:text-[17px] sm:leading-[26.4px]">
                      {fallback.before}{" "}
                      <Link href={ESTIMATE_HREF} className="text-sage hover:underline">
                        {fallback.link}
                      </Link>{" "}
                      {fallback.after}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
