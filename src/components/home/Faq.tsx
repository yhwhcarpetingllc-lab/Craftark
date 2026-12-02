import { ESTIMATE_HREF } from "@/lib/site";
import { FaqList } from "../FaqList";
import { ArrowButton, Eyebrow } from "../ui";

// Only the first answer exists in Figma; the rest are drafts based on the site copy. Review before launch.
const faqs = [
  {
    q: "Do you supply the flooring, or only install it?",
    a: "Both. Installation is our core service, and we can also source the material and install it under one estimate.",
  },
  {
    q: "Can I buy my own flooring and have you install it?",
    a: "Yes. Choose Installation Only: we handle removal, surface prep, and installation, and confirm quantities before we start.",
  },
  {
    q: "What’s included in your estimate?",
    a: "Scope, materials, prep, and estimated dates in writing, with material and labor itemized, so you know exactly what you’re paying for.",
  },
  {
    q: "Do you work on commercial and multi-unit properties?",
    a: "Yes. We work with property managers, general contractors, and business owners on offices, retail, and multifamily properties, with clear scopes and practical scheduling.",
  },
  {
    q: "How long does installation take?",
    a: "It depends on the material, the area, and the condition of the subfloor. Same-day and next-day installation is available, and estimated dates are included in your written estimate.",
  },
  {
    q: "Which areas do you serve?",
    a: "We’re based in New Jersey and serve New Jersey, New York, and Pennsylvania. For projects outside our usual area, ask us about your location.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-6 bg-stone py-16 lg:py-[88px]">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_682px] lg:gap-10">
        <div className="pt-1">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="h-section-sm mt-4 max-w-[300px]">Questions, Answered.</h2>
          <p className="mt-[14px] max-w-[444px] text-[17px] leading-[26.4px] text-muted">
            Still have a question? Send us your project details and we’ll answer it with your estimate.
          </p>
          <div className="mt-[25px] flex flex-wrap gap-2.5">
            <ArrowButton href={ESTIMATE_HREF}>Ask About Your Project</ArrowButton>
            <ArrowButton href="/#faq" variant="outline">
              All FAQs
            </ArrowButton>
          </div>
        </div>

        <FaqList items={faqs} />
      </div>
    </section>
  );
}
