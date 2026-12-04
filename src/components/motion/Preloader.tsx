"use client";

import { gsap } from "gsap";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { INTRO_KEY } from "./constants";


/**
 * First-visit intro. It is server-rendered and shown only while <html> has the `is-loading` class,
 * which an inline script in the root layout sets before the first paint (skipped on repeat visits in
 * the same session and for reduced motion). Dispatches `intro:exit` when the curtain starts lifting
 * so the page choreography can overlap it.
 */
export function Preloader({ tagline }: { tagline: string }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("is-loading") || !root.current) return;

    const counter = { value: 0 };
    // A context so a cleanup (e.g. React re-running effects in dev) fully reverts start states
    const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

    tl.from("[data-intro-logo]", { yPercent: 120, rotate: 6, duration: 1.1 }, 0.1)
      .from("[data-intro-line]", { scaleX: 0, duration: 1.4, ease: "expo.inOut" }, 0.2)
      .to(
        counter,
        {
          value: 100,
          duration: 1.6,
          ease: "power2.inOut",
          onUpdate: () => {
            if (count.current) count.current.textContent = String(Math.round(counter.value)).padStart(3, "0");
          },
        },
        0.2,
      )
      .to("[data-intro-bar]", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0.2)
      .add(() => {
        window.dispatchEvent(new Event("intro:exit"));
      }, 1.85)
      .to("[data-intro-content]", { yPercent: -60, autoAlpha: 0, duration: 0.8, ease: "expo.in" }, 1.75)
      .to(
        root.current,
        { clipPath: "inset(0% 0% 100% 0%)", duration: 1.2, ease: "expo.inOut" },
        1.95,
      )
      .add(() => {
        html.classList.remove("is-loading");
        try {
          sessionStorage.setItem(INTRO_KEY, "1");
        } catch {}
      });

    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={root}
      aria-hidden
      className="preloader fixed inset-0 z-[80] flex-col items-center justify-center bg-ink"
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
    >
      <div data-intro-content className="flex flex-col items-center">
        <div className="overflow-hidden pb-1">
          <div data-intro-logo>
            <Image src="/icons/logo-sage.svg" alt="" width={260} height={51} />
          </div>
        </div>
        <div data-intro-line className="mt-6 h-px w-[260px] origin-left bg-white/20">
          <div data-intro-bar className="h-full origin-left scale-x-0 bg-sage" />
        </div>
        <p className="mt-4 flex w-[260px] justify-between text-[12px] font-semibold tracking-[0.2em] text-khaki uppercase">
          <span>{tagline}</span>
          <span>
            <span ref={count}>000</span>%
          </span>
        </p>
      </div>
    </div>
  );
}
