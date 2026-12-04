import Image from "next/image";
import { getContent } from "@/i18n/server";
import { Eyebrow } from "../ui";

const photos = ["/img/review-1.webp", "/img/review-2.webp", "/img/review-3.webp"];

export async function Reviews() {
  const { c } = await getContent();
  const t = c.home.reviews;
  const reviews = t.items.map((r, i) => ({ ...r, image: photos[i] }));
  return (
    <section className="bg-stone pt-[69px] pb-18 lg:pb-[116px]">
      <div className="wrap">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h2 className="h-section mt-4">{t.title}</h2>
        <p className="mt-4 text-[18px] leading-[27.9px] text-muted">{t.intro}</p>

        <ul className="mt-10 lg:mt-[46px] grid gap-[18px] md:grid-cols-3">
          {reviews.map((r, i) => (
            <li key={i} className="hover-card flex flex-col sm:min-h-[452px] rounded-[4px] bg-white px-6 pt-6 pb-[27px]">
              <div className="flex gap-[3px]" role="img" aria-label={t.stars}>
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
