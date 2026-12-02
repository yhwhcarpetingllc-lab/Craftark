"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

/**
 * Pointer interactions (desktop with a fine pointer only):
 * - a trailing ring cursor that grows over links and shows "View" over linked cards
 * - magnetic buttons (.btn-sheen) that lean toward the pointer
 * - 3D tilt on cards (.hover-card)
 * Uses event delegation, so it works across route changes without re-binding.
 */
export function Interactions() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced || !ring.current || !dot.current) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    const ringX = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3.out" });
    const ringY = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3.out" });
    const dotX = gsap.quickTo(dot.current, "x", { duration: 0.08, ease: "power2.out" });
    const dotY = gsap.quickTo(dot.current, "y", { duration: 0.08, ease: "power2.out" });

    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    let mode = "";

    const setMode = (next: string) => {
      if (next === mode) return;
      mode = next;
      const big = next === "card";
      gsap.to(ring.current, {
        scale: big ? 3.2 : next === "link" ? 1.9 : 1,
        backgroundColor: big ? "rgba(168,198,134,0.95)" : "rgba(168,198,134,0)",
        borderColor: big ? "rgba(168,198,134,0)" : "rgba(168,198,134,0.9)",
        duration: 0.5,
        ease: "expo.out",
      });
      gsap.to(dot.current, { scale: next ? 0 : 1, duration: 0.3 });
      gsap.to(label.current, { autoAlpha: big ? 1 : 0, scale: big ? 1 : 0.5, duration: 0.35 });
    };

    const release = (el: HTMLElement | null, kind: "magnet" | "tilt") => {
      if (!el) return;
      if (kind === "magnet") gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.35)" });
      else gsap.to(el, { rotateX: 0, rotateY: 0, duration: 0.9, ease: "expo.out" });
    };

    let shown = false;
    const onMove = (e: PointerEvent) => {
      if (!shown) {
        shown = true;
        gsap.set([ring.current, dot.current], { x: e.clientX, y: e.clientY });
        gsap.to([ring.current, dot.current], { autoAlpha: 1, duration: 0.4 });
      }
      ringX(e.clientX);
      ringY(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);

      const target = e.target instanceof Element ? e.target : null;

      // Magnetic buttons
      const btn = target?.closest<HTMLElement>(".btn-sheen") ?? null;
      if (btn !== magnet) {
        release(magnet, "magnet");
        magnet = btn;
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        gsap.to(magnet, {
          x: (e.clientX - (r.left + r.width / 2)) * 0.3,
          y: (e.clientY - (r.top + r.height / 2)) * 0.45,
          duration: 0.5,
          ease: "power3.out",
        });
      }

      // Card tilt
      const card = target?.closest<HTMLElement>(".hover-card") ?? null;
      if (card !== tilt) {
        release(tilt, "tilt");
        tilt = card;
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(tilt, { rotateY: px * 9, rotateX: -py * 9, transformPerspective: 900, duration: 0.6, ease: "power3.out" });
      }

      // Cursor state
      if (card && card.querySelector("a") && !btn) setMode("card");
      else if (target?.closest("a, button, summary, [role=tab], input, select, textarea, label")) setMode("link");
      else setMode("");
    };

    const onLeave = () => gsap.to([ring.current, dot.current], { autoAlpha: 0, duration: 0.3 });
    const onEnter = () => gsap.to([ring.current, dot.current], { autoAlpha: 1, duration: 0.3 });
    const onDown = () => gsap.to(ring.current, { scale: "-=0.3", duration: 0.15, yoyo: true, repeat: 1 });

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    window.addEventListener("pointerdown", onDown);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="cursor-ring pointer-events-none fixed top-0 left-0 z-[70] -mt-5 -ml-5 grid size-10 place-items-center rounded-full border border-sage/90 opacity-0"
      >
        <span ref={label} className="invisible text-[5px] font-bold tracking-[0.12em] text-ink uppercase opacity-0">
          View
        </span>
      </div>
      <div ref={dot} aria-hidden className="cursor-dot pointer-events-none fixed top-0 left-0 z-[70] -mt-1 -ml-1 size-2 rounded-full bg-sage opacity-0" />
    </>
  );
}
