"use client";

import Image from "next/image";
import { useState } from "react";

/** Before/after photo comparison with a draggable divider (keyboard accessible via the range input). */
export type BeforeAfterLabels = { before: string; after: string; beforeAlt: string; afterAlt: string; drag: string };

export function BeforeAfter({ before, after, labels }: { before: string; after: string; labels: BeforeAfterLabels }) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[804/503] overflow-hidden rounded-[2px] bg-placeholder select-none">
      <Image src={before} alt={labels.beforeAlt} fill sizes="(min-width: 1024px) 804px, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <Image src={after} alt={labels.afterAlt} fill sizes="(min-width: 1024px) 804px, 100vw" className="object-cover" />
      </div>

      <span className="absolute top-3 left-3 rounded-[3px] bg-text px-[9px] py-[5px] text-[12px] leading-[18.6px] font-semibold text-white">{labels.before}</span>
      <span className="absolute top-3 right-3 rounded-[3px] bg-white px-[9px] py-[5px] text-[12px] leading-[18.6px] font-semibold text-text">{labels.after}</span>

      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-[42px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[14px] font-bold text-text shadow-[0_4px_14px_rgba(0,0,0,0.22)]">
          ↔
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={labels.drag}
        // touch-pan-y: a vertical swipe over the photo still scrolls the page on phones
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
