"use client";

import Image from "next/image";
import Link from "@/i18n/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { splitLocale } from "@/i18n/config";
import { contact, ESTIMATE_HREF, navLinks } from "@/lib/site";
import { LanguageSwitcher, type LanguageSwitcherLabels } from "./LanguageSwitcher";
import { getLenis } from "./motion/MotionProvider";
import { ArrowButton } from "./ui";

export type NavLabels = {
  links: Record<(typeof navLinks)[number]["key"], string>;
  ctaHome: string;
  cta: string;
  mobileCtaHome: string;
  mobileCta: string;
  openMenu: string;
  closeMenu: string;
  orCall: string;
  call: string;
  mainLabel: string;
  mobileLabel: string;
  homeLabel: string;
  language: LanguageSwitcherLabels;
};

/**
 * `roomy`: the desktop menu needs more width in this language, so it switches from the
 * hamburger at xl (1280px) instead of lg (1024px).
 */
export function NavClient({ labels, roomy }: { labels: NavLabels; roomy: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const { path } = splitLocale(usePathname());
  const isHome = path === "/";
  const ctaLabel = isHome ? labels.ctaHome : labels.cta;
  const isCurrent = (href: string) => !href.includes("#") && (path === href || path.startsWith(href + "/"));

  // Static class sets so Tailwind can see them
  const desk = roomy ? "hidden xl:flex" : "hidden lg:flex";
  const mobileOnly = roomy ? "xl:hidden" : "lg:hidden";

  // Solid background once the page scrolls; hide while scrolling down, reveal on the way up
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 320 && y > lastY.current + 2);
      if (y < lastY.current - 2 || y <= 320) setHidden(false);
      lastY.current = y;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: freeze the page behind it and close on Escape
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const lenis = getLenis();
    lenis?.stop();
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    {/* Dims the page under the open mobile menu; tapping it closes the menu */}
    <div
      aria-hidden
      onClick={() => setOpen(false)}
      className={`fixed inset-0 z-30 bg-ink/50 backdrop-blur-[2px] transition-opacity duration-500 ${mobileOnly} ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
    />
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[translate,background-color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-out)] ${
        scrolled || open ? "bg-ink/88 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md" : "bg-transparent"
      } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className={`wrap flex items-center justify-between gap-4 transition-[height] duration-500 sm:gap-6 ${scrolled ? "h-[68px]" : "h-[76px]"}`}>
        <Link href="/" aria-label={labels.homeLabel} data-nav-in className="shrink-0">
          <Image src="/icons/logo.svg" alt="YHWH TRUERISE" width={150} height={29} preload className="max-[359px]:w-[124px]" />
        </Link>

        <nav aria-label={labels.mainLabel} className={`${desk} items-center gap-8 xl:gap-10`}>
          <ul className="flex items-center gap-6 xl:gap-[30px]">
            {navLinks.map((l) => (
              <li key={l.key} data-nav-in>
                <Link
                  href={l.href}
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  className={`relative py-1 text-[15px] font-medium whitespace-nowrap transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-sage after:transition-transform after:duration-500 after:ease-[var(--ease-out)] ${
                    isCurrent(l.href) ? "text-sage after:scale-x-100" : "text-white/90 after:scale-x-0 hover:text-white hover:after:scale-x-100"
                  }`}
                >
                  {labels.links[l.key]}
                </Link>
              </li>
            ))}
          </ul>
          <div data-nav-in className="flex items-center gap-3">
            <LanguageSwitcher labels={labels.language} />
            <ArrowButton href={ESTIMATE_HREF} variant="sage" size="sm">
              {ctaLabel}
            </ArrowButton>
          </div>
        </nav>

        <div className={`flex items-center gap-2 ${mobileOnly}`}>
          <div data-nav-in>
            <LanguageSwitcher labels={labels.language} />
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-[4px] border border-white/30 text-white"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? labels.closeMenu : labels.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2 5h16M2 10h16M2 15h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out)] ${mobileOnly} ${
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <nav aria-label={labels.mobileLabel} className="wrap pb-5">
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.key} className="border-b border-line-dark last:border-0">
                  <Link
                    href={l.href}
                    tabIndex={open ? undefined : -1}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-[16px] font-medium ${isCurrent(l.href) ? "text-sage" : "text-white"}`}
                  >
                    {labels.links[l.key]}
                  </Link>
                </li>
              ))}
            </ul>
            <div onClick={() => setOpen(false)}>
              <ArrowButton href={ESTIMATE_HREF} variant="sage" className="mt-4 w-full">
                {ctaLabel}
              </ArrowButton>
            </div>
            <p className="mt-3 flex min-h-11 flex-wrap items-center justify-center gap-x-2 text-[15px] font-medium text-white/85">
              <a href={contact.phoneHref} className="flex min-h-11 items-center gap-2">
                {labels.orCall} <span className="font-semibold whitespace-nowrap text-white">{contact.phone}</span>
              </a>
              <span aria-hidden>/</span>
              <a href={contact.phone2Href} className="flex min-h-11 items-center font-semibold whitespace-nowrap text-white">
                {contact.phone2}
              </a>
              <span aria-hidden>·</span>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center font-semibold text-sage">
                WhatsApp
              </a>
            </p>
          </nav>
        </div>
      </div>
    </header>
    <MobileCtaBar hidden={open} label={isHome ? labels.mobileCtaHome : labels.mobileCta} callLabel={labels.call} />
    </>
  );
}

/**
 * Phones only: a slim bar pinned to the bottom with the two actions people come for (estimate, call).
 * Appears once the hero is scrolled past and steps aside while the estimate form, the closing CTA,
 * or the footer is on screen, so it never covers the content it points to.
 */
function MobileCtaBar({ hidden, label, callLabel }: { hidden: boolean; label: string; callLabel: string }) {
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setBlocked(visible.size > 0);
    });
    document.querySelectorAll("#estimate, [data-final-cta], footer").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = pastHero && !blocked && !hidden;

  return (
    <div
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/92 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-14px_rgba(0,0,0,0.5)] backdrop-blur-md transition-transform duration-500 ease-[var(--ease-out)] sm:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex gap-2.5">
        <a
          href={contact.phoneHref}
          aria-label={callLabel}
          className="grid size-[50px] shrink-0 place-items-center rounded-[4px] border border-white/35 bg-white/8 text-white"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" strokeLinejoin="round" />
          </svg>
        </a>
        {/* The bar itself is the emphasis: keep the button at the call button's height, no glow or sweep */}
        <ArrowButton href={ESTIMATE_HREF} variant="sage" emphasis="plain" className="min-h-[50px]! flex-1">
          {label}
        </ArrowButton>
      </div>
    </div>
  );
}
