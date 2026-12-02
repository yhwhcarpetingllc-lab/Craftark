import Link from "next/link";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton, ArrowChip, Eyebrow } from "../ui";

const options = [
  { title: "Installation only · Individual", text: "Instant price online for homes and personal projects" },
  { title: "Installation only · Commercial", text: "Companies, property managers, and contractors" },
  { title: "Supply & install", text: "Exclusive materials at trade prices, any budget" },
];

export function QuoteOptions() {
  return (
    <section className="bg-stone py-[74px]">
      <div className="wrap">
        <div className="grid gap-12 rounded-[4px] bg-white px-6 py-10 sm:px-14 sm:py-[60px] lg:grid-cols-[1fr_520px] lg:gap-16">
          <div>
            <Eyebrow>Your quote, your way</Eyebrow>
            <h2 className="mt-4 max-w-[498px] text-[clamp(36px,3.6vw,52px)] leading-[1.04] font-bold tracking-[-0.025em]">
              Get your installation quote in 30 seconds.
            </h2>
            <p className="mt-5 max-w-[451px] text-[17px] leading-[26.4px] text-muted">
              Already have the flooring? Choose Installation Only and see your starting price right away. Need the material too,
              or a commercial quote? Send us your project and we’ll reply with a written estimate.
            </p>
            <div className="mt-9 flex flex-wrap gap-2.5">
              <ArrowButton href={ESTIMATE_HREF}>Get My Installation Price</ArrowButton>
              <ArrowButton href={ESTIMATE_HREF} variant="outline">
                Supply + Install Quote
              </ArrowButton>
            </div>
          </div>

          <ul className="self-start lg:pt-2.5">
            {options.map((o) => (
              <li key={o.title} className="border-b border-line">
                <Link href={ESTIMATE_HREF} className="group flex items-center justify-between gap-6 py-[14px]">
                  <span>
                    <span className="block text-[17.5px] leading-[27px] font-bold tracking-[-0.2px]">{o.title}</span>
                    <span className="mt-0.5 block text-[14px] leading-[21.7px] text-muted">{o.text}</span>
                  </span>
                  <ArrowChip className="size-[34px] shrink-0 bg-ink text-[16px] text-white" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
