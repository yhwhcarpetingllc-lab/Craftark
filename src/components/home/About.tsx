import Image from "next/image";
import { getContent } from "@/i18n/server";
import { CountUp } from "../motion/CountUp";
import { Eyebrow } from "../ui";

export async function About() {
  const { c } = await getContent();
  const a = c.home.about;
  return (
    <section id="about" className="scroll-mt-6 bg-stone pt-16 lg:pt-[88px] pb-[75px]">
      <div className="wrap">
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_568px] lg:gap-10">
          <div>
            <Eyebrow>{a.eyebrow}</Eyebrow>
            <h2 className="mt-4 max-w-[470px] text-[clamp(36px,3.5vw,50px)] leading-[1.04] font-bold tracking-[-0.024em]">
              {a.title}
            </h2>
            <p className="mt-6 max-w-[532px] text-[clamp(19px,1.6vw,23px)] leading-[1.45] text-muted">
              {a.lead}
            </p>
            <p className="mt-5 max-w-[563px] text-[17px] leading-[26.4px] text-muted">
              {a.body}
            </p>
          </div>
          <div className="relative aspect-[568/426] overflow-hidden rounded-[7px] bg-placeholder lg:mt-2">
            <Image
              src="/img/about.webp"
              alt={a.imageAlt}
              fill
              sizes="(min-width: 1024px) 568px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <dl className="mt-14 lg:mt-[91px] grid grid-cols-2 border-t border-muted lg:grid-cols-4">
          {a.stats.map((s, i) => (
            <div
              key={s.value}
              className={`pt-6 pb-10 pr-4 ${i % 2 === 1 ? "border-l border-muted pl-6" : ""} ${
                i >= 1 ? "lg:border-l lg:border-muted lg:pl-6" : ""
              }`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-[44px] leading-[44px] sm:text-[52px] sm:leading-[52px] font-bold tracking-[-1.6px]">
                <CountUp value={s.value} />
              </dd>
              <dd className="mt-2.5 max-w-[250px] text-[15px] leading-[23.2px] text-muted">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
