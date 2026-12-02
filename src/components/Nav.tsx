"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ESTIMATE_HREF, navLinks } from "@/lib/site";
import { ArrowButton } from "./ui";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const ctaLabel = isHome ? "Get my Installation Quote" : "Request an Estimate";
  const isCurrent = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(href + "/"));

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[translate,background-color,box-shadow,backdrop-filter] duration-500 ease-[var(--ease-out)] ${
        scrolled || open ? "bg-ink/88 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md" : "bg-transparent"
      } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-500 ${scrolled ? "h-[68px]" : "h-[76px]"}`}>
        <Link href="/" aria-label="YHWH TRUERISE home" data-nav-in className="shrink-0">
          <Image src="/icons/logo.svg" alt="YHWH TRUERISE" width={150} height={29} preload />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-[30px]">
            {navLinks.map((l) => (
              <li key={l.label} data-nav-in>
                <Link
                  href={l.href}
                  aria-current={isCurrent(l.href) ? "page" : undefined}
                  className={`relative py-1 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-sage after:transition-transform after:duration-500 after:ease-[var(--ease-out)] ${
                    isCurrent(l.href) ? "text-sage after:scale-x-100" : "text-white/90 after:scale-x-0 hover:text-white hover:after:scale-x-100"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div data-nav-in>
            <ArrowButton href={ESTIMATE_HREF} variant="sage" size="sm">
              {ctaLabel}
            </ArrowButton>
          </div>
        </nav>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-[4px] border border-white/30 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            {open ? <path d="M4 4l12 12M16 4L4 16" /> : <path d="M2 5h16M2 10h16M2 15h16" />}
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out)] lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="overflow-hidden">
          <nav aria-label="Mobile" className="wrap pb-5">
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.label} className="border-b border-line-dark last:border-0">
                  <Link
                    href={l.href}
                    tabIndex={open ? undefined : -1}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-[16px] font-medium ${isCurrent(l.href) ? "text-sage" : "text-white"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div onClick={() => setOpen(false)}>
              <ArrowButton href={ESTIMATE_HREF} variant="sage" className="mt-4 w-full">
                {ctaLabel}
              </ArrowButton>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
