"use client";

import { useEffect, useRef, useState } from "react";

/** Counts a whole number up from zero when it scrolls into view. Non-numeric values render as-is. */
export function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const target = /^\d+$/.test(value) ? Number(value) : null;
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (target === null || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Keep leading zeros only for values written that way (e.g. "01")
    const pad = (n: number) => (value.startsWith("0") ? String(n).padStart(value.length, "0") : String(n));
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          setDisplay(pad(Math.round(eased * target)));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setDisplay(pad(0));
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
