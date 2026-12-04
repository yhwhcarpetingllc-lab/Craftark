"use client";

import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { defaultLocale, LOCALE_COOKIE, localeInfo, localePath, locales, splitLocale, type Locale } from "@/i18n/config";
import { useLocale } from "@/i18n/LocaleProvider";
import { LANG_SWITCH_KEY } from "@/components/motion/constants";

export type LanguageSwitcherLabels = {
  label: string;
  choose: string;
  current: string;
  /** Each language's name in the current page's language ("Russian" / "Ruso" / "Russo"…). */
  names: Record<Locale, string>;
};

function Globe({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9" />
    </svg>
  );
}

/**
 * Header language picker: a pill with a globe and the current language's badge, opening a panel
 * with every language in its own name. The choice is remembered in a cookie (read by the proxy).
 */
export function LanguageSwitcher({ labels }: { labels: LanguageSwitcherLabels }) {
  const locale = useLocale();
  const { path } = splitLocale(usePathname());
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // Close on outside click, Escape, or scroll-away
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // A full page load: the whole document (lang attribute, fonts, metadata) switches language,
  // and the proxy sees the new cookie right away.
  const choose = (target: Locale) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
    setOpen(false);
    if (target === locale) return;
    // Cover the page while the other language loads; the new page starts covered and lifts the curtain
    // when its entrance animation is ready (see the boot script in the root layout).
    const html = document.documentElement;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && !html.classList.contains("is-loading")) {
      try {
        sessionStorage.setItem(LANG_SWITCH_KEY, "1");
      } catch {}
      html.classList.add("lang-leaving");
    }
    // English pages have no prefix, so go through /en/…: the proxy stores the choice server-side and redirects
    // to the clean URL. That way switching to English works even if the cookie above couldn't be written.
    const dest = target === defaultLocale ? `/${defaultLocale}${path === "/" ? "" : path}` : localePath(target, path);
    window.location.assign(dest + window.location.hash);
  };

  // Coming back with the browser's back button can restore this page from cache, still covered
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) document.documentElement.classList.remove("lang-leaving");
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  const info = localeInfo[locale];

  return (
    <div ref={root} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={labels.current.replace("{language}", info.native)}
        onClick={() => setOpen((o) => !o)}
        className={`group flex h-11 items-center gap-2 rounded-[4px] border px-2.5 text-white transition-[border-color,background-color] duration-300 lg:h-[42px] ${
          open ? "border-sage bg-white/14" : "border-white/30 bg-white/8 hover:border-sage/80 hover:bg-white/12"
        }`}
      >
        <Globe className={`shrink-0 text-sage transition-transform duration-700 ease-[var(--ease-out)] ${open ? "rotate-180" : "group-hover:rotate-45"}`} />
        <span className="text-[13px] leading-none font-bold tracking-[1px]">{info.badge}</span>
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden
          className={`shrink-0 text-white/70 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="M2 3.5l3 3 3-3" />
        </svg>
      </button>

      <div
        id={panelId}
        inert={!open}
        className={`absolute top-[calc(100%+12px)] right-0 z-50 w-[min(292px,calc(100vw-32px))] origin-top-right rounded-[6px] border border-white/12 bg-ink p-2 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] transition-[opacity,translate,scale] duration-300 ease-[var(--ease-out)] ${
          open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-1.5 scale-[0.97] opacity-0"
        }`}
      >
        <p className="flex items-center gap-2 px-3 pt-2 pb-2.5 text-[11px] leading-4 font-semibold tracking-[1.6px] text-sage uppercase">
          <Globe className="size-3.5" />
          {labels.choose}
        </p>
        <ul className="flex flex-col gap-1">
          {locales.map((l, i) => {
            const active = l === locale;
            const item = localeInfo[l];
            return (
              <li
                key={l}
                className={`transition-[opacity,translate] duration-500 ease-[var(--ease-out)] ${open ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"}`}
                style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
              >
                <a
                  href={localePath(l, path)}
                  hrefLang={item.htmlLang}
                  lang={item.htmlLang}
                  aria-current={active ? "true" : undefined}
                  onClick={choose(l)}
                  className={`group/lang flex items-center gap-3 rounded-[4px] px-2.5 py-2 transition-colors ${
                    active ? "bg-forest" : "hover:bg-white/8 focus-visible:bg-white/8"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`grid size-9 shrink-0 place-items-center rounded-[3px] text-[12.5px] font-bold tracking-[0.8px] transition-colors ${
                      active ? "bg-sage text-ink" : "bg-forest-2 text-sage group-hover/lang:bg-sage group-hover/lang:text-ink"
                    }`}
                  >
                    {item.badge}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[15.5px] leading-5 font-semibold text-white">{item.native}</span>
                    {labels.names[l] !== item.native && (
                      <span lang={localeInfo[locale].htmlLang} className="block text-[12.5px] leading-[18px] text-khaki">
                        {labels.names[l]}
                      </span>
                    )}
                  </span>
                  {active && (
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden className="shrink-0 text-sage">
                      <path d="M3 8.5l3 3 7-7" />
                    </svg>
                  )}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
