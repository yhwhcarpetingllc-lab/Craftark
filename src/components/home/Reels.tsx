import { getContent } from "@/i18n/server";
import { fmt } from "@/i18n/text";
import type { RichText as RichTextValue } from "@/lib/service-pages";
import { RichText } from "../RichText";
import { ReelsGrid } from "./ReelsGrid";
import { ArrowButton, Eyebrow } from "../ui";

// Real job-site clips, compressed to 720p H.264 in public/video. Each loads only when played.
const reels = [
  { id: "reel-home", src: "/video/reel-install.mp4", poster: "/video/reel-install.webp", className: "aspect-[295/524] sm:col-span-2 sm:aspect-[590/524] lg:col-span-1 lg:aspect-auto" },
  { id: "reel-home-2", src: "/video/reel-kitchen.mp4", poster: "/video/reel-kitchen.webp", className: "aspect-[295/524] lg:aspect-auto" },
  { id: "reel-home-3", src: "/video/reel-carpet.mp4", poster: "/video/reel-carpet.webp", className: "aspect-[295/524] lg:aspect-auto" },
];

type ReelsProps = { id?: string; eyebrow?: string; title?: RichTextValue; intro?: string; className?: string };

export async function Reels({ id = "work", className = "pt-[67px] pb-[120px]", ...copy }: ReelsProps) {
  const { c } = await getContent();
  const r = c.home.reels;
  const eyebrow = copy.eyebrow ?? r.eyebrow;
  const title = copy.title ?? r.title;
  const intro = copy.intro ?? r.intro;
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
          <ArrowButton href="/our-work" className="self-start lg:mb-[66px] lg:self-auto">
            {r.button}
          </ArrowButton>
        </div>

        <ReelsGrid reels={reels.map((reel, i) => ({ ...reel, label: fmt(r.play, { n: i + 1 }) }))} />
      </div>
    </section>
  );
}
