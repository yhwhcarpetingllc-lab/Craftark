import Image from "next/image";
import { ESTIMATE_HREF } from "@/lib/site";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { RichText } from "../RichText";
import { ArrowButton, Eyebrow } from "../ui";

const rows = [
  ["Instant installation price online", "Call and wait for a price"],
  ["Free measurement and a written, itemized estimate", "A verbal number"],
  ["Same-day / next-day installation available", "Weeks of waiting"],
  ["Exclusive materials at discounted trade pricing", "Retail prices, or install only"],
  ["Options for every budget, side by side", "One option, take it or leave it"],
  ["Subfloor checked and prepped before we install", "Prep skipped to save time"],
  ["One point of contact from estimate to walkthrough", "A different person every call"],
  ["Final walkthrough with before-and-after photos", "Done when the truck leaves"],
];

type ComparisonProps = { eyebrow?: string; title?: RichTextValue; intro?: string };

export function Comparison({
  eyebrow = "Why us and not others",
  title = "The difference is\nin how we work.",
  intro = "Plenty of crews can put a floor down. Here’s what you get with YHWH TRUERISE that you usually don’t.",
}: ComparisonProps) {
  return (
    <section className="bg-ink pt-18 lg:pt-[120px] pb-18 lg:pb-[120px]">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow tone="dark">{eyebrow}</Eyebrow>
            <h2 className="h-section mt-4 max-w-[600px] text-line">
              <RichText value={title} />
            </h2>
            <p className="mt-4 max-w-[546px] text-[18px] leading-[27.9px] text-muted-dark">
              {intro}
            </p>
          </div>
          <ArrowButton href={ESTIMATE_HREF} variant="sage" className="self-start lg:mb-[56px] lg:self-auto">
            Request an Estimate
          </ArrowButton>
        </div>

        {/* Phones: one card per row instead of a sideways-scrolling table */}
        <ul className="mt-10 flex flex-col gap-2.5 md:hidden">
          {rows.map(([feature, others]) => (
            <li key={feature} className="rounded-[4px] border border-line-dark bg-[rgba(183,237,62,0.04)] p-5">
              <p className="text-[16.5px] leading-[24px] font-semibold text-white">{feature}</p>
              <p className="mt-3 flex items-center gap-2.5 text-[14px] leading-[21px] font-semibold text-sage">
                <Image src="/icons/check.svg" alt="" width={16} height={16} />
                YHWH TRUERISE: included
              </p>
              <p className="mt-1.5 flex items-start gap-2.5 text-[14px] leading-[21px] text-muted-dark">
                <span aria-hidden className="grid size-4 shrink-0 translate-y-[2px] place-items-center rounded-[3px] bg-forest-2 text-[11px] leading-none">
                  ×
                </span>
                <span>
                  <span className="sr-only">Other companies: </span>
                  {others}
                </span>
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 hidden overflow-x-auto rounded-[4px] border border-line-dark md:block lg:mt-[57px]">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="text-[13px] leading-5 font-semibold tracking-[1.3px] uppercase">
                <th scope="col" className="w-[46%] bg-forest-2 px-[22px] py-[18px] text-muted-dark">
                  What you get
                </th>
                <th scope="col" className="w-[22%] bg-sage px-[22px] py-[18px] text-ink">
                  YHWH TRUERISE
                </th>
                <th scope="col" className="bg-forest-2 px-[22px] py-[18px] text-muted-dark">
                  Other flooring companies
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([feature, others]) => (
                <tr key={feature} className="border-t border-line-dark">
                  <th scope="row" className="px-[22px] py-[18px] text-[16.5px] leading-[25.6px] font-semibold text-white">
                    {feature}
                  </th>
                  <td className="bg-[rgba(183,237,62,0.07)] px-[22px] py-[18px]">
                    <span className="flex items-center gap-2.5 text-[16px] leading-[24.8px] font-semibold text-white">
                      <Image src="/icons/check.svg" alt="" width={18} height={18} />
                      Included
                    </span>
                  </td>
                  <td className="px-[22px] py-[18px] text-[16px] leading-[24.8px] text-muted-dark">{others}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
