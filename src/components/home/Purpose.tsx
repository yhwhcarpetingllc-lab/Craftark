import Image from "next/image";

const promises = ["Free, no-obligation estimate", "Scope in writing", "Material and labor itemized"];

export function Purpose() {
  return (
    <section aria-label="Our commitment" className="pt-[17px]">
      <div className="wrap">
        <div className="grid items-center gap-7 rounded-[4px] bg-ink p-6 sm:gap-8 sm:px-[52px] sm:py-[52px] lg:grid-cols-[150px_1fr_248px] lg:gap-14">
          <div className="flex size-[124px] flex-col sm:size-[150px] items-center justify-between rounded-[25px] border border-[#3a3536] bg-text px-3 pt-4 pb-3 sm:px-4 sm:pt-[22px] sm:pb-[18px]">
            <Image src="/icons/seal.svg" alt="" width={72} height={68} className="h-auto w-[56px] sm:w-[72px]" />
            <p className="text-center text-[11px] leading-[14px] font-semibold text-cream uppercase">Yhwh Truerise with purpose</p>
          </div>

          <p className="text-[clamp(30px,2.9vw,42px)] leading-[1.04] font-bold tracking-[-1.1px] text-white">
            Precision in every detail.
            <br />
            <span className="text-sage">Integrity in every commitment.</span>
          </p>

          <ul className="flex flex-col gap-2.5">
            {promises.map((p) => (
              <li key={p} className="flex h-[47px] items-center gap-3 rounded-[3px] bg-forest-2 px-4 text-[15px] leading-[23.2px] text-[#d9d9d9]">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden className="shrink-0">
                  <rect x="1" y="1" width="16" height="16" rx="2" stroke="#929c93" strokeWidth="1.5" />
                  <path d="M5 9.2l2.6 2.6L13 6.4" stroke="#929c93" strokeWidth="1.8" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
