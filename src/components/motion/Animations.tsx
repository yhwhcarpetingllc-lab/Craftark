"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import { resetScrollForNavigation } from "./MotionProvider";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Page choreography (GSAP + ScrollTrigger + SplitText).
 *
 * Rendered at the end of every page (inside the footer) so it runs after that page has hydrated.
 * It uses a layout effect so initial states are applied before the browser paints a new route.
 * Everything is created inside a gsap.context and fully reverted on route change.
 *
 * Hooks used in markup:
 *   data-hero-media / data-hero-parallax / data-hero-title / data-hero-fade / data-hero-rule  (page heroes)
 *   data-nav-in        header items, animated on the first page load only
 *   data-pin-steps / data-pin-bar   pinned "Our process" section on the home page
 *   data-step-num      big step numbers on /process
 *   data-final-cta     closing call to action above the footer
 */

const EXPO = "expo.out";
/**
 * Path the choreography last ran for. A client-side navigation is detected by an actual path change,
 * not by how many times the effect ran: React re-runs effects on the same page (Strict Mode, Fast
 * Refresh), and treating that as a navigation used to flash the route curtain after the intro.
 */
let lastPath: string | null = null;
/** Pages whose card grids already played their entrance; coming back to one shows the cards as they were. */
const cardsShown = new Set<string>();

/**
 * Line masks clip at the line box, and tight display leading (≈0.98) puts descenders (p, j, g) outside it.
 * Grow each mask downward and pull the next line back up so the layout is unchanged but nothing is cut.
 */
function splitMasked(el: HTMLElement, type: string) {
  const split = SplitText.create(el, { type, mask: "lines" });
  gsap.set(split.masks, { paddingBottom: "0.2em", marginBottom: "-0.2em" });
  return split;
}

function inHero(el: Element) {
  return !!el.closest("main > section:first-child");
}

function heroIntro(delay: number) {
  const hero = document.querySelector<HTMLElement>("main > section:first-child");
  if (!hero) return;
  const tl = gsap.timeline({ delay, defaults: { ease: EXPO } });

  const media = hero.querySelector("[data-hero-media]");
  if (media) {
    // Frame and photo move as one: same duration and ease, gentle zoom, GPU-composited
    const INTRO = { duration: 2, ease: "power4.inOut" };
    tl.fromTo(
      media,
      { clipPath: "inset(14% 10% 14% 10% round 32px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", ...INTRO },
      0,
    );
    tl.fromTo(
      media.querySelector("img"),
      { scale: 1.18, transformOrigin: "50% 50%", force3D: true },
      { scale: 1, ...INTRO, clearProps: "transform" },
      0,
    );
  }

  const title = hero.querySelector<HTMLElement>("[data-hero-title]");
  if (title) {
    const split = splitMasked(title, "lines,words,chars");
    gsap.set(title, { autoAlpha: 1 });
    tl.from(split.chars, { yPercent: 115, rotate: 12, duration: 1.3, stagger: 0.022 }, 0.55);
  }

  const fades = hero.querySelectorAll("[data-hero-fade]");
  tl.from(fades, { y: 40, autoAlpha: 0, duration: 1.1, stagger: 0.08 }, 0.95);

  const rule = hero.querySelector("[data-hero-rule]");
  if (rule) tl.from(rule, { clipPath: "inset(0% 100% 0% 0%)", duration: 1.6, ease: "expo.inOut" }, 0.9);

  // Scroll: the photo sinks and the copy drifts up and fades as the hero leaves
  const parallax = hero.querySelector("[data-hero-parallax]");
  if (parallax) {
    gsap.to(parallax, {
      yPercent: 18,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });
  }
  const copy = hero.querySelector(".wrap");
  if (copy) {
    gsap.to(copy, {
      yPercent: -18,
      opacity: 0.2,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });
  }
}

function navIntro(delay: number) {
  const items = document.querySelectorAll("header [data-nav-in]");
  gsap.from(items, { y: -30, autoAlpha: 0, duration: 1, ease: EXPO, stagger: 0.06, delay });
}

function headings() {
  gsap.utils.toArray<HTMLElement>("main section h2").forEach((h) => {
    if (inHero(h)) return;
    const split = splitMasked(h, "lines,words");
    gsap.from(split.words, {
      yPercent: 120,
      rotate: 7,
      duration: 1.25,
      ease: EXPO,
      stagger: 0.055,
      scrollTrigger: { trigger: h, start: "top 88%" },
    });
  });
}

function eyebrows() {
  gsap.utils.toArray<HTMLElement>("main section p:has(> span.rotate-45)").forEach((p) => {
    if (inHero(p)) return;
    const diamond = p.querySelector("span.rotate-45");
    const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: "top 90%" } });
    tl.from(diamond, { rotate: -315, scale: 0, duration: 1.1, ease: "back.out(2.5)" }, 0);
    tl.from(p, { x: -24, autoAlpha: 0, duration: 0.9, ease: EXPO }, 0.05);
  });
}

/** Intro paragraphs light up word by word as they scroll through the viewport. */
function scrubText() {
  gsap.utils.toArray<HTMLElement>("main section h2 + p").forEach((p) => {
    if (inHero(p) || p.textContent!.length < 40) return;
    const split = SplitText.create(p, { type: "words" });
    gsap.fromTo(
      split.words,
      { opacity: 0.12 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.05,
        scrollTrigger: { trigger: p, start: "top 90%", end: "top 45%", scrub: 0.6 },
      },
    );
  });
}

/** Large photos open out of a rounded frame as you scroll; card photos wipe in with their card. */
function photos() {
  gsap.utils.toArray<HTMLElement>("main section .overflow-hidden:has(> img)").forEach((box) => {
    if (inHero(box) || box.closest("li")) return;
    const img = box.querySelector("img");
    gsap.fromTo(
      box,
      { clipPath: "inset(16% 14% 16% 14% round 28px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 4px)",
        ease: "none",
        scrollTrigger: { trigger: box, start: "top 98%", end: "top 35%", scrub: 0.8 },
      },
    );
    gsap.fromTo(
      img,
      { scale: 1.4, yPercent: -6 },
      {
        scale: 1.06,
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}

/** Cards rise and swing into place in staggered batches (first visit to a page only). */
function cards(path: string) {
  // Replaying the reveal on a return visit hides cards that are already on screen and wipes them back in: it reads as a flicker
  if (cardsShown.has(path)) return;
  // On phones, cards inside a .mobile-rail scroll sideways: the rail clips vertical motion, so they slide in from the right instead
  const phone = window.matchMedia("(max-width: 639px)").matches;
  const all = gsap.utils
    .toArray<HTMLElement>("main section :is(ul, ol, div).grid > :is(li, div)")
    .filter((el) => !inHero(el) && !el.closest("[data-pin-steps]") && (el.tagName === "LI" || el.parentElement?.classList.contains("mobile-rail")));
  const railed = phone ? all.filter((el) => el.parentElement?.classList.contains("mobile-rail")) : [];
  const items = all.filter((el) => !railed.includes(el) && (el.tagName === "LI" || !el.parentElement?.classList.contains("mobile-rail")));

  if (railed.length) {
    gsap.set(railed, { autoAlpha: 0, x: 90 });
    ScrollTrigger.batch(railed, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => (cardsShown.add(path), gsap.to(batch, { autoAlpha: 1, x: 0, duration: 1.1, ease: EXPO, stagger: 0.1, overwrite: true })),
    });
  }
  if (!items.length) return;

  gsap.set(items, { autoAlpha: 0, y: 110, rotateX: -28, transformPerspective: 1400, transformOrigin: "50% 0%" });
  ScrollTrigger.batch(items, {
    start: "top 92%",
    // batch() fires onEnter every time a card re-enters from above; without once the photo wipe replays on each scroll down
    once: true,
    onEnter: (batch) => {
      cardsShown.add(path);
      gsap.to(batch, { autoAlpha: 1, y: 0, rotateX: 0, duration: 1.3, ease: EXPO, stagger: 0.12, overwrite: true });
      batch.forEach((li, i) => {
        const photo = li.querySelector(".overflow-hidden > img");
        if (!photo) return;
        gsap.fromTo(
          photo.parentElement,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut", delay: i * 0.12 + 0.1 },
        );
        gsap.fromTo(photo, { scale: 1.5 }, { scale: 1, duration: 1.8, ease: EXPO, delay: i * 0.12 + 0.1 });
      });
    },
  });
}

/** Stacked lists (FAQ, checklists, numbered steps) and table rows slide in one after another. */
function lists() {
  gsap.utils.toArray<HTMLElement>("main section :is(ul, ol).flex-col, main section tbody").forEach((list) => {
    if (inHero(list)) return;
    const rows = Array.from(list.children);
    gsap.from(rows, {
      x: -60,
      autoAlpha: 0,
      duration: 1,
      ease: EXPO,
      stagger: 0.08,
      scrollTrigger: { trigger: list, start: "top 88%" },
    });
    // Ticks in comparison tables pop in after their row
    const ticks = list.querySelectorAll("td img, td svg");
    if (ticks.length) {
      gsap.from(ticks, {
        scale: 0,
        rotate: -90,
        duration: 0.7,
        ease: "back.out(3)",
        stagger: 0.08,
        delay: 0.35,
        scrollTrigger: { trigger: list, start: "top 88%" },
      });
    }
  });
}

/** Buttons and loose blocks that are not covered by the rules above. */
function blocks() {
  gsap.utils.toArray<HTMLElement>("main section .btn-sheen").forEach((btn) => {
    if (inHero(btn) || btn.closest("li")) return;
    gsap.from(btn, {
      y: 30,
      scale: 0.85,
      autoAlpha: 0,
      duration: 1,
      ease: "back.out(1.8)",
      scrollTrigger: { trigger: btn, start: "top 95%" },
    });
  });
  gsap.utils.toArray<HTMLElement>("main section :is(dl, table)").forEach((el) => {
    if (inHero(el)) return;
    gsap.from(el, { y: 60, autoAlpha: 0, duration: 1.1, ease: EXPO, scrollTrigger: { trigger: el, start: "top 90%" } });
  });
  // White content panels (quote box, price box, forms) unfold
  gsap.utils.toArray<HTMLElement>("main section .wrap > div.bg-white, main section .wrap > div > div.bg-white").forEach((el) => {
    if (inHero(el) || el.closest("li")) return;
    gsap.fromTo(
      el,
      { clipPath: "inset(0% 50% 0% 50% round 24px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 4px)",
        duration: 1.4,
        ease: "expo.inOut",
        scrollTrigger: { trigger: el, start: "top 85%" },
      },
    );
  });
}

/** Dark sections open like a curtain from rounded, inset edges. */
function darkSections() {
  gsap.utils.toArray<HTMLElement>("main > section.bg-ink").forEach((section) => {
    if (inHero(section)) return;
    gsap.fromTo(
      section,
      { clipPath: "inset(0% 5% 0% 5% round 48px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "top 25%", scrub: 0.6 },
      },
    );
  });
}

/** Home "Our process": pin the section while the steps arrive one by one. */
function pinnedSteps(mm: gsap.MatchMedia) {
  const section = document.querySelector<HTMLElement>("[data-pin-steps]");
  if (!section) return;
  const steps = section.querySelectorAll("ol > li");
  const bar = section.querySelector("[data-pin-bar]");

  mm.add("(min-width: 1024px)", () => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: section, start: "top top", end: `+=${steps.length * 320}`, pin: true, scrub: 0.8 },
    });
    if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none", duration: steps.length }, 0);
    steps.forEach((step, i) => {
      tl.from(step, { y: 140, autoAlpha: 0, rotateX: -35, transformPerspective: 1200, duration: 0.9, ease: "power3.out" }, i * 0.95);
      const img = step.querySelector("img");
      if (img) tl.from(img, { scale: 1.6, duration: 1.2, ease: "power2.out" }, i * 0.95);
    });
  });
  mm.add("(min-width: 640px) and (max-width: 1023px)", () => {
    gsap.from(steps, { y: 80, autoAlpha: 0, duration: 1.1, ease: EXPO, stagger: 0.1, scrollTrigger: { trigger: section, start: "top 75%" } });
  });
  // Phones: the steps sit in a horizontal rail (it clips vertical motion), so slide them in sideways
  mm.add("(max-width: 639px)", () => {
    gsap.from(steps, { x: 80, autoAlpha: 0, duration: 1.1, ease: EXPO, stagger: 0.1, scrollTrigger: { trigger: section, start: "top 60%" } });
  });
}

/** /process: oversized step numbers slide against the scroll. */
function stepNumbers() {
  gsap.utils.toArray<HTMLElement>("[data-step-num]").forEach((n) => {
    gsap.fromTo(
      n,
      { yPercent: 60, opacity: 0.15, letterSpacing: "0.1em" },
      {
        yPercent: -30,
        opacity: 1,
        letterSpacing: "-0.05em",
        ease: "none",
        scrollTrigger: { trigger: n, start: "top bottom", end: "top 30%", scrub: true },
      },
    );
  });
}

/** Materials ribbon: speeds up and reverses with the scroll, skewing with velocity. */
function marquee() {
  const track = document.querySelector<HTMLElement>(".animate-marquee");
  if (!track) return;
  track.style.animation = "none";
  const loop = gsap.to(track, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
  let direction = 1;
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = self.getVelocity();
      direction = self.direction;
      gsap.to(loop, { timeScale: direction * (1 + Math.min(Math.abs(v) / 250, 8)), duration: 0.2, overwrite: true });
      gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.2, overwrite: false });
      gsap.to(track, { skewX: gsap.utils.clamp(-12, 12, -v / 180), duration: 0.3, overwrite: "auto" });
      gsap.to(track, { skewX: 0, duration: 0.8, delay: 0.3, overwrite: false });
    },
  });
  return () => {
    track.style.animation = "";
  };
}

function finale() {
  const cta = document.querySelector<HTMLElement>("[data-final-cta] > div");
  if (cta) {
    gsap.fromTo(
      cta,
      { scale: 0.8, y: 120, borderRadius: 64 },
      {
        scale: 1,
        y: 0,
        borderRadius: 4,
        ease: "none",
        scrollTrigger: { trigger: cta, start: "top bottom", end: "top 55%", scrub: 0.8 },
      },
    );
    const heading = cta.querySelector("h2");
    if (heading) {
      const split = splitMasked(heading, "lines,words");
      gsap.from(split.words, { yPercent: 120, duration: 1.2, ease: EXPO, stagger: 0.06, scrollTrigger: { trigger: cta, start: "top 70%" } });
    }
  }
  const watermark = document.querySelector('footer img[src*="watermark"]');
  if (watermark) {
    // end "max": the reveal finishes exactly at the last scroll position. Measuring "bottom bottom" on the watermark
    // itself (which starts pushed 70% down) put the end past the bottom of the page, so it froze half-revealed.
    gsap.fromTo(
      watermark,
      { yPercent: 70, opacity: 0, scale: 0.92 },
      { yPercent: 0, opacity: 1, scale: 1, ease: "none", scrollTrigger: { trigger: watermark, start: "top bottom", end: "max", scrub: true } },
    );
  }
  const columns = document.querySelectorAll("footer .wrap > div:first-child > *");
  gsap.from(columns, { y: 50, autoAlpha: 0, duration: 1, ease: EXPO, stagger: 0.1, scrollTrigger: { trigger: "footer", start: "top 75%" } });
}

export function Animations() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.add("anim-ready");
      return;
    }

    let ctx: gsap.Context | undefined;
    const mm = gsap.matchMedia();
    let restoreMarquee: (() => void) | undefined;
    const navigated = lastPath !== null && lastPath !== pathname;
    const isFirst = !navigated && !root.classList.contains("curtain-armed");
    lastPath = pathname;
    if (navigated) {
      // From now on every route change gets the curtain
      root.classList.add("curtain-armed");
      root.classList.remove("no-curtain");
      // Start the new page at the top (or at its #section) before any scroll trigger is created
      resetScrollForNavigation();
    }

    const run = () => {
      ctx = gsap.context(() => {
        // On the very first load the preloader is lifting; let the hero overlap its exit.
        // After a language switch the curtain is lifting instead, as on a client-side navigation.
        const heroDelay = isFirst && !root.classList.contains("lang-switch") ? 0.15 : 0.35;
        heroIntro(heroDelay);
        if (isFirst) navIntro(heroDelay + 0.6);
        headings();
        eyebrows();
        scrubText();
        photos();
        cards(pathname);
        lists();
        blocks();
        darkSections();
        pinnedSteps(mm);
        stepNumbers();
        restoreMarquee = marquee();
        finale();
      });
      root.classList.add("anim-ready");
      // Layout settles after fonts/images; recompute trigger positions
      // Recompute trigger positions once the hero entrance is done, so the heavy refresh can’t stutter it
      gsap.delayedCall(2.6, () => ScrollTrigger.refresh());
    };

    // ScrollTrigger only re-measures on window resize. When content changes height on its own (the estimate form
    // swapping to its thank-you message, an FAQ opening, a late image), every trigger below it is left at stale
    // positions and the scrubbed finale/footer freeze half-animated. Re-measure whenever the page height changes.
    let lastHeight = document.body.scrollHeight;
    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    const heightWatch = new ResizeObserver(() => {
      const h = document.body.scrollHeight;
      if (Math.abs(h - lastHeight) < 2) return;
      lastHeight = h;
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    heightWatch.observe(document.body);

    let cancelled = false;
    const start = () => {
      if (!cancelled) run();
    };
    if (root.classList.contains("is-loading")) {
      window.addEventListener("intro:exit", start, { once: true });
    } else {
      start();
    }

    return () => {
      cancelled = true;
      heightWatch.disconnect();
      clearTimeout(refreshTimer);
      window.removeEventListener("intro:exit", start);
      restoreMarquee?.();
      mm.revert();
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
