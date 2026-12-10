import Image from "next/image";
import Link from "@/i18n/Link";
import { getContent } from "@/i18n/server";
import { fmt } from "@/i18n/text";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { contact, ESTIMATE_HREF, serviceHref } from "@/lib/site";
import { Animations } from "./motion/Animations";
import { RichText } from "./RichText";
import { ArrowButton } from "./ui";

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

/** Closing call to action that overlaps the top of the footer. */
function FinalCta({ title, text, cta, secondary, callLabel }: FinalCtaContent & { cta: string; callLabel: string }) {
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
              {secondary?.label ?? callLabel}
            </ArrowButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/** `backdrop` paints the strip behind the CTA, for pages whose last section continues under it. */
export async function Footer({ cta, backdrop = "" }: { cta?: FinalCtaContent; backdrop?: string }) {
  const { c } = await getContent();
  const f = c.common.footer;
  const finalCta = { ...c.common.finalCta, cta: c.common.buttons.requestEstimate, ...cta };
  const columns = [
    {
      title: f.servicesTitle,
      links: [
        { label: f.services.hardwood, href: serviceHref("hardwood-flooring") },
        { label: f.services.lvp, href: serviceHref("luxury-vinyl-plank") },
        { label: f.services.tile, href: serviceHref("tile-flooring") },
        { label: f.services.carpet, href: serviceHref("carpet-installation") },
        { label: f.services.epoxy, href: serviceHref("epoxy-flooring") },
        { label: f.services.remodeling, href: serviceHref("room-remodeling") },
        { label: f.services.all, href: "/services" },
      ],
    },
    {
      title: f.companyTitle,
      links: [
        { label: f.company.about, href: "/about" },
        { label: f.company.work, href: "/our-work" },
        { label: f.company.supply, href: "/supply-install" },
        { label: f.company.commercial, href: "/commercial" },
        { label: f.company.process, href: "/process" },
        { label: f.company.faq, href: "/#faq" },
      ],
    },
  ];

  return (
    <>
      <div className={backdrop}>
        <FinalCta {...finalCta} callLabel={fmt(c.common.buttons.callPhone, { phone: contact.phone })} />
      </div>
      {/* overflow-clip: the watermark starts pushed down by its reveal; without clipping it lengthens the page,
          so the scroll could never reach the reveal's end and it froze half-way over the copyright line */}
      <footer className="overflow-clip border-t-[3px] border-sage bg-ink pt-[197px]">
        <div className="wrap">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[403px_279px_279px_1fr] lg:gap-0">
            <div className="col-span-2 lg:col-span-1">
              <Image src="/icons/logo-sage.svg" alt="YHWH TRUERISE" width={190} height={37} />
              <p className="mt-[17px] max-w-[342px] text-[20px] leading-[31px] font-semibold text-white">{c.common.brandTagline}</p>
              <p className="mt-2 max-w-[281px] text-[15px] leading-[23.2px] text-khaki">{f.intro}</p>
            </div>

            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className={columnTitle}>{col.title}</h3>
                <ul className={linkList}>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={`${linkTap} transition-colors hover:text-white`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 lg:col-span-1">
              <h3 className={columnTitle}>{f.contactTitle}</h3>
              <ul className={linkList}>
                <li>
                  {f.callLabel}:{" "}
                  <a href={contact.phone2Href} className={`${linkTap} whitespace-nowrap hover:text-white`}>
                    {contact.phone2}
                  </a>{" "}
                  /{" "}
                  <a href={contact.phoneHref} className={`${linkTap} whitespace-nowrap hover:text-white`}>
                    {contact.phone}
                  </a>
                </li>
                <li>
                  WhatsApp:{" "}
                  <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={`${linkTap} whitespace-nowrap hover:text-white`}>
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className={`${linkTap} break-all hover:text-white`}>
                    {contact.email}
                  </a>
                </li>
                <li>
                  <address className="not-italic">
                    <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className={`${linkTap} text-line hover:text-white`}>
                      {contact.address.street}
                      <br />
                      {contact.address.city}, {contact.address.region} {contact.address.postalCode}
                    </a>
                  </address>
                </li>
                <li>
                  <Link href={ESTIMATE_HREF} className={`${linkTap} hover:text-white`}>
                    {f.requestEstimate}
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
            <p>{f.rights}</p>
            <p>
              <Link href="#" className="inline-block py-1 hover:text-white">
                {f.privacy}
              </Link>{" "}
              ·{" "}
              <Link href="#" className="inline-block py-1 hover:text-white">
                {f.terms}
              </Link>
            </p>
          </div>
        </div>
      </footer>
      <Animations />
    </>
  );
}
