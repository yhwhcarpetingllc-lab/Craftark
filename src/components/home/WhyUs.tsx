import Image from "next/image";
import { getContent } from "@/i18n/server";
import { Eyebrow } from "../ui";

const icons = ["/icons/estimate.svg", "/icons/contact.svg", "/icons/prep.svg", "/icons/camera.svg"];

export async function WhyUs() {
  const { c } = await getContent();
  const w = c.home.whyUs;
  const commitments = c.home.commitments.map((item, i) => ({ ...item, icon: icons[i] }));
  return (
    <section className="py-18 lg:py-24">
      <div className="wrap grid items-stretch gap-12 lg:grid-cols-[518px_1fr] lg:gap-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-placeholder lg:aspect-auto lg:min-h-[420px]">
          <Image
            src="/img/why.webp"
            alt={w.imageAlt}
            fill
            sizes="(min-width: 1024px) 518px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="min-w-0 pt-1">
          <Eyebrow>{w.eyebrow}</Eyebrow>
          <h2 className="h-section-sm mt-4 max-w-[470px]">{w.title}</h2>
          <p className="mt-6 max-w-[503px] text-[17px] leading-[26.4px] text-muted">
            {w.text}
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
