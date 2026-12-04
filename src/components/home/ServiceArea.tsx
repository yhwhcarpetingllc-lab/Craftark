import Image from "next/image";
import { getContent } from "@/i18n/server";
import { ESTIMATE_HREF } from "@/lib/site";
import { ArrowButton, Eyebrow } from "../ui";

export async function ServiceArea() {
  const { c } = await getContent();
  const t = c.home.area;
  return (
    <section className="pt-16 lg:pt-[95px] pb-16 lg:pb-[95px]">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[593px_1fr] lg:gap-[41px]">
        <div className="relative aspect-[593/411] overflow-hidden rounded-[4px] bg-placeholder">
          <Image
            src="/img/area.webp"
            alt={t.imageAlt}
            fill
            sizes="(min-width: 1024px) 593px, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <h2 className="mt-4 max-w-[500px] text-[clamp(36px,3.6vw,52px)] leading-[1.04] font-bold tracking-[-0.025em]">
            {t.title}
          </h2>
          <p className="mt-[15px] max-w-[530px] text-[17px] leading-[26.4px] text-muted">
            {t.text}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {t.states.map((s) => (
              <li key={s} className="hover-card flex h-[47px] items-center gap-2.5 rounded-[4px] bg-white px-4 text-[15px] leading-[23.2px] font-semibold">
                <span aria-hidden className="size-[9px] rounded-full bg-khaki" />
                {s}
              </li>
            ))}
          </ul>
          <ArrowButton href={ESTIMATE_HREF} className="mt-[29px]">
            {t.button}
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
