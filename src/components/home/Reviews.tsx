import Image from "next/image";
import { Eyebrow } from "../ui";

// The Figma file only has placeholder review copy. Replace with real, verified reviews before launch.
const reviews = [
  {
    quote: "Real client review: what the project was, how it went, and the result.",
    image: "/img/review-1.webp",
    name: "Client name",
    meta: "Role · City, State · Google",
  },
  {
    quote: "Real client review: ideally from a property manager or contractor about scheduling and communication.",
    image: "/img/review-2.webp",
    name: "Client name",
    meta: "Role · City, State · Google",
  },
  {
    quote: "Real client review: a homeowner on the experience in their home.",
    image: "/img/review-3.webp",
    name: "Client name",
    meta: "Role · City, State · Google",
  },
];

export function Reviews() {
  return (
    <section className="bg-stone pt-[69px] pb-18 lg:pb-[116px]">
      <div className="wrap">
        <Eyebrow>Client reviews</Eyebrow>
        <h2 className="h-section mt-4">What our clients say.</h2>
        <p className="mt-4 text-[18px] leading-[27.9px] text-muted">Verified reviews from completed projects.</p>

        <ul className="mt-10 lg:mt-[46px] grid gap-[18px] md:grid-cols-3">
          {reviews.map((r, i) => (
            <li key={i} className="hover-card flex flex-col sm:min-h-[452px] rounded-[4px] bg-white px-6 pt-6 pb-[27px]">
              <div className="flex gap-[3px]" role="img" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, j) => (
                  <Image key={j} src="/icons/star.svg" alt="" width={16} height={16} />
                ))}
              </div>
              <blockquote className="mt-4 text-[17px] leading-[25.5px] text-text">{r.quote}</blockquote>
              <div className="relative mt-4 aspect-[343/214] overflow-hidden rounded-[4px] bg-placeholder">
                <Image src={r.image} alt="" fill sizes="(min-width: 768px) 343px, 100vw" className="object-cover" />
              </div>
              <div className="mt-auto flex items-center gap-3 pt-6">
                <span aria-hidden className="size-[42px] shrink-0 rounded-full border border-[#929c93] bg-[#e4e7e5]" />
                <span>
                  <span className="block text-[15px] leading-[23.2px] font-bold text-text">{r.name}</span>
                  <span className="block text-[13px] leading-[20.1px]">{r.meta}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
