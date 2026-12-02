"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

let instance: Lenis | null = null;

/** The active Lenis instance, if smooth scrolling is on (it is off for reduced motion). */
export function getLenis() {
  return instance;
}

/**
 * Put the page at the right place after a client-side navigation. Lenis keeps its own scroll position,
 * so without this a new page opens wherever the previous one was scrolled to. Links with a hash
 * (e.g. /#estimate) land on that section instead of the top.
 */
export function resetScrollForNavigation() {
  const hash = window.location.hash;
  const target = hash ? document.querySelector<HTMLElement>(hash) : null;

  if (target) {
    const top = target.getBoundingClientRect().top + window.scrollY - 24;
    if (instance) instance.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo(0, top);
    return;
  }
  window.scrollTo(0, 0);
  instance?.scrollTo(0, { immediate: true, force: true });
}

/** Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync. Mounted once in the root layout. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ anchors: { offset: -24 }, lerp: 0.1 });
    instance = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);

    // Hold the page still while the intro plays
    const html = document.documentElement;
    if (html.classList.contains("is-loading")) {
      lenis.stop();
      window.addEventListener("intro:exit", () => lenis.start(), { once: true });
    }

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      if (instance === lenis) instance = null;
    };
  }, []);

  return <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-sage" />;
}
