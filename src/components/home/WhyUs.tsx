import Image from "next/image";
import { Eyebrow } from "../ui";

const commitments = [
  { icon: "/icons/estimate.svg", title: "A clear estimate", text: "Scope, materials, prep, and dates in writing before we start." },
  { icon: "/icons/contact.svg", title: "One point of contact", text: "You always know who to call and what happens next." },
  { icon: "/icons/prep.svg", title: "Prep before install", text: "We check conditions first, so the floor lasts." },
  { icon: "/icons/camera.svg", title: "A documented finish", text: "Final walkthrough, cleanup, and before-and-after photos." },
];

export function WhyUs() {
  return (
    <section className="py-18 lg:py-24">
      <div className="wrap grid items-stretch gap-12 lg:grid-cols-[518px_1fr] lg:gap-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-placeholder lg:aspect-auto lg:min-h-[420px]">
          <Image
            src="/img/why.webp"
            alt="Project lead walking a client through a finished floor"
            fill
            sizes="(min-width: 1024px) 518px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="pt-1">
          <Eyebrow>Why YHWH TRUERISE</Eyebrow>
          <h2 className="h-section-sm mt-4 max-w-[470px]">What working with YHWH TRUERISE looks like.</h2>
          <p className="mt-6 max-w-[503px] text-[17px] leading-[26.4px] text-muted">
            No guesswork and no surprises: a flooring experience built on clear commitments and dependable execution.
          </p>

          <ul className="mt-8 grid gap-3.5 sm:grid-cols-2">
            {commitments.map((c) => (
              <li key={c.title} className="hover-card rounded-[4px] bg-white p-5 max-sm:flex max-sm:gap-4 sm:min-h-[190px] sm:p-6">
                <span className="grid size-[42px] shrink-0 place-items-center rounded-[3px] bg-ink">
                  <Image src={c.icon} alt="" width={20} height={20} />
                </span>
                <h3 className="text-[19px] sm:mt-4 leading-[29.4px] font-bold tracking-[-0.2px]">{c.title}</h3>
                <p className="mt-1.5 max-w-[265px] text-[15px] leading-[23.2px] text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
