import Image from "next/image";
import Link from "next/link";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { contact, ESTIMATE_HREF, serviceHref } from "@/lib/site";
import { Animations } from "./motion/Animations";
import { RichText } from "./RichText";
import { ArrowButton } from "./ui";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Hardwood", href: serviceHref("hardwood-flooring") },
      { label: "Luxury vinyl plank", href: serviceHref("luxury-vinyl-plank") },
      { label: "Tile", href: serviceHref("tile-flooring") },
      { label: "Carpet & carpet tile", href: serviceHref("carpet-installation") },
      { label: "Epoxy", href: serviceHref("epoxy-flooring") },
      { label: "Remodeling", href: serviceHref("room-remodeling") },
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our work", href: "/#work" },
      { label: "Supply & install", href: "/supply-install" },
      { label: "Commercial", href: "/commercial" },
      { label: "Process", href: "/process" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
];

const columnTitle = "text-[12px] leading-[18.6px] font-semibold tracking-[2.9px] text-sage uppercase";
const linkList = "mt-3 flex flex-col text-[15px] leading-[23.2px] text-muted-dark sm:mt-4 sm:gap-2";
// Taller tap targets on phones (the lists sit tighter there to compensate)
const linkTap = "inline-block py-1.5 sm:py-0";

export type FinalCtaContent = {
  title: RichTextValue;
  text: string;
  cta?: string;
  /** Second button; defaults to the phone number. */
  secondary?: { label: string; href: string };
};

const defaultCta: FinalCtaContent = {
  title: "Have a flooring project coming up?",
  text: "Send us the details and a few photos. We’ll come back with a clear scope and estimate.",
  cta: "Request an Estimate",
};

/** Closing call to action that overlaps the top of the footer. */
function FinalCta({ title, text, cta = "Request an Estimate", secondary }: FinalCtaContent) {
  return (
    <div data-final-cta className="wrap relative z-10 -mb-[122px]">
      <div className="relative isolate overflow-hidden rounded-[4px] bg-ink shadow-[0_20px_70px_rgba(38,48,40,0.28)]">
        <Image src="/img/cta-bg.webp" alt="" fill sizes="(min-width: 1256px) 1208px, 100vw" className="-z-10 object-cover" />
        {/* Darkens the brighter right side of the photo on narrow screens, where the copy spans the full width */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/40 lg:hidden" />
        <div className="grid gap-7 px-6 py-10 sm:min-h-[380px] sm:gap-8 sm:px-14 sm:pt-[58px] sm:pb-[56px] lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="max-w-[560px] text-[clamp(34px,4.4vw,64px)] leading-[1.04] font-bold tracking-[-1.6px] text-white">
              <RichText value={title} />
            </h2>
            <p className="mt-3 max-w-[430px] text-[17px] leading-[26.4px] text-[#edf0e4]">{text}</p>
          </div>
          <div className="flex flex-wrap gap-2.5 lg:mb-[1px]">
            <ArrowButton href={ESTIMATE_HREF} variant="sage">
              {cta}
            </ArrowButton>
            <ArrowButton href={secondary?.href ?? contact.phoneHref} variant="ghost">
              {secondary?.label ?? `Call ${contact.phone}`}
            </ArrowButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/** `backdrop` paints the strip behind the CTA, for pages whose last section continues under it. */
export function Footer({ cta = defaultCta, backdrop = "" }: { cta?: FinalCtaContent; backdrop?: string }) {
  return (
    <>
      <div className={backdrop}>
        <FinalCta {...cta} />
      </div>
      <footer className="border-t-[3px] border-sage bg-ink pt-[197px]">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[403px_279px_279px_1fr] lg:gap-0">
            <div className="col-span-2 lg:col-span-1">
              <Image src="/icons/logo-sage.svg" alt="YHWH TRUERISE" width={190} height={37} />
              <p className="mt-[17px] max-w-[342px] text-[20px] leading-[31px] font-semibold text-white">
                Built on faith. Finished with precision.
              </p>
              <p className="mt-2 max-w-[281px] text-[15px] leading-[23.2px] text-khaki">
                Professional flooring installation, removal, and repair in New Jersey, New York, and Pennsylvania.
              </p>
            </div>

            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h3 className={columnTitle}>{c.title}</h3>
                <ul className={linkList}>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className={`${linkTap} transition-colors hover:text-white`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 lg:col-span-1">
              <h3 className={columnTitle}>Contact</h3>
              <ul className={linkList}>
                <li>
                  <a href={contact.phoneHref} className={`${linkTap} hover:text-white`}>
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className={`${linkTap} break-all hover:text-white`}>
                    {contact.email}
                  </a>
                </li>
                <li className="py-1.5 text-line sm:py-0">{contact.location}</li>
                <li>
                  <Link href={ESTIMATE_HREF} className={`${linkTap} hover:text-white`}>
                    Request an estimate
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <Image
            src="/icons/logo-watermark.svg"
            alt=""
            width={1208}
            height={233}
            className="mt-[70px] h-auto w-full select-none"
          />

          <div className="flex flex-col gap-2 border-t border-forest-2 pt-[18px] pb-[26px] text-[13px] leading-[20.1px] text-khaki sm:flex-row sm:justify-between">
            <p>© 2026 YHWH TRUERISE. All rights reserved.</p>
            <p>
              <Link href="#" className="inline-block py-1 hover:text-white">
                Privacy Policy
              </Link>{" "}
              ·{" "}
              <Link href="#" className="inline-block py-1 hover:text-white">
                Terms
              </Link>
            </p>
          </div>
        </div>
      </footer>
      <Animations />
    </>
  );
}
