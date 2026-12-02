import Image from "next/image";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { RichText } from "../RichText";
import { ArrowButton, Eyebrow } from "../ui";

// Video slots are empty in the Figma file. Swap each placeholder for a <video> (or embed) once clips are ready.
const reels = [
  { id: "reel-home", label: "Play project video 1", className: "aspect-[295/524] sm:col-span-2 sm:aspect-[590/524] lg:aspect-auto" },
  { id: "reel-home-2", label: "Play project video 2", className: "aspect-[295/524]" },
  { id: "reel-home-3", label: "Play project video 3", className: "aspect-[295/524]" },
];

type ReelsProps = { id?: string; eyebrow?: string; title?: RichTextValue; intro?: string; className?: string };

export function Reels({
  id = "work",
  eyebrow = "Real projects, real crews",
  title = "See our work\nin motion.",
  intro = "Real installs from our own jobs: the prep, the details, and the finished floor.",
  className = "pt-[67px] pb-[120px]",
}: ReelsProps) {
  return (
    <section id={id} className={`scroll-mt-6 ${className}`}>
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="h-section mt-4 max-w-[600px]">
              <RichText value={title} />
            </h2>
            <p className="mt-4 max-w-[478px] text-[18px] leading-[27.9px] text-muted">
              {intro}
            </p>
          </div>
          <ArrowButton href="/#work" className="self-start lg:mb-[66px] lg:self-auto">
            See Our Work
          </ArrowButton>
        </div>

        <div className="mobile-rail mobile-rail-narrow mt-10 grid gap-3.5 sm:grid-cols-2 lg:mt-[57px] lg:grid-cols-4">
          {reels.map((r) => (
            <div
              key={r.id}
              className={`relative grid place-items-center rounded-[4px] bg-placeholder ${r.className}`}
            >
              <button
                type="button"
                aria-label={r.label}
                className="grid size-[68px] place-items-center rounded-full bg-sage shadow-[0_10px_30px_rgba(38,48,40,0.25)] transition-transform hover:scale-105"
              >
                <Image src="/icons/play.svg" alt="" width={26} height={26} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
