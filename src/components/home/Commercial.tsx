import Image from "next/image";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton, CheckItem, Eyebrow } from "../ui";

const audiences = [
  {
    title: "Property managers",
    tagline: "Get units ready. Keep operations running.",
    tags: ["Unit turnovers", "Common areas", "Repeat work", "Tenant-aware access"],
  },
  {
    title: "General contractors",
    tagline: "A flooring partner you can build on.",
    tags: ["Scopes from your plans", "Your timeline", "Site-lead updates", "Clean handoff"],
  },
];

export function Commercial() {
  return (
    <section id="commercial" className="scroll-mt-6 py-16 lg:py-[87px]">
      <div className="wrap grid gap-12 lg:grid-cols-[604px_1fr] lg:gap-[57px]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-placeholder lg:aspect-auto lg:min-h-[420px]">
          <Image
            src="/img/commercial.webp"
            alt="Office corridor with commercial carpet tile"
            fill
            sizes="(min-width: 1024px) 604px, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <Eyebrow>Commercial flooring</Eyebrow>
          <h2 className="h-section-sm mt-4 max-w-[481px]">Flooring solutions that keep properties moving.</h2>
          <p className="mt-6 max-w-[519px] text-[18px] leading-[27.9px] text-muted">
            Coordinated installation, replacement, and repair for offices, retail spaces, multifamily properties, and other commercial
            projects.
          </p>

          <div className="mt-7 flex flex-col gap-3">
            {audiences.map((a) => (
              <article key={a.title} className="rounded-[4px] bg-white px-6 pt-5 pb-6">
                <h3 className="text-[20px] leading-[31px] font-bold tracking-[-0.2px]">{a.title}</h3>
                <p className="mt-1 text-[15px] leading-[23.2px] font-semibold text-muted">{a.tagline}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {a.tags.map((t) => (
                    <li key={t} className="rounded-[3px] bg-cream px-2.5 py-[6px] text-[13.5px] leading-[20.9px]">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <ul className="mt-6 grid gap-x-8 gap-y-4 text-[15px] leading-[23.2px] sm:grid-cols-2">
            <CheckItem tone="dark">Written scope with inclusions and exclusions</CheckItem>
            <CheckItem tone="dark">Material and labor itemized</CheckItem>
            <CheckItem tone="dark">A named point of contact</CheckItem>
            <CheckItem tone="dark">Final walkthrough with photos</CheckItem>
          </ul>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <ArrowButton href={ESTIMATE_HREF}>Request a Commercial Estimate</ArrowButton>
            <ArrowButton href="/commercial" variant="outline">
              Commercial Services
            </ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}
