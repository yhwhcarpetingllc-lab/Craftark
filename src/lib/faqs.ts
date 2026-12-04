/** Client-approved FAQ answers. The home page shows them all; inner pages reuse the relevant ones. */
export type Faq = { q: string; a?: string };

export const faq = {
  supplyOrInstall: {
    q: "Do you supply the flooring, or do you only install it?",
    a: "Both. Installation is our core service, and we can also source the flooring and install it under one estimate. With Supply & Install, we help you choose the right material, order the correct quantity, coordinate delivery, and handle the installation.",
  },
  ownFlooring: {
    q: "Can I buy my own flooring and have YHWH TRUERISE install it?",
    a: "Yes. Our Installation Only service is designed for customers who already have their flooring. We handle the necessary removal, surface preparation, installation, cleanup, and final walkthrough.",
  },
  types: {
    q: "What types of flooring do you install?",
    a: "We install hardwood, engineered hardwood, luxury vinyl plank (LVP), ceramic and porcelain tile, carpet, carpet tile, epoxy, and VCT. We also provide related stair, handrail, surface, and finishing services.",
  },
  estimateIncludes: {
    q: "What is included in your estimate?",
    a: "Your written estimate outlines the project scope, materials, preparation, and estimated dates. Material and labor are itemized separately so you can clearly understand what you are paying for.",
  },
  freeEstimate: {
    q: "Is the estimate free?",
    a: "Yes. We provide free, no-obligation estimates. The more information you provide, such as measurements, photos, plans, flooring specifications, and your project ZIP code, the more accurate we can make your estimate.",
  },
  subfloor: {
    q: "Do you check the subfloor before installing?",
    a: "Yes. We inspect the existing floor and subfloor before installation. If preparation or corrective work is needed, we identify it before installation so the project is properly prepared from the start.",
  },
  removal: {
    q: "Do you remove the existing flooring?",
    a: "Yes. Removal of the existing flooring can be included in your project. Depending on the scope, we can also coordinate haul-away of the removed material.",
  },
  start: {
    q: "How quickly can you start my installation?",
    a: "Depending on the project, material availability, crew availability, and site conditions, same-day or next-day installation may be available. Your estimated installation date will be included in the written estimate.",
  },
  commercial: {
    q: "Do you work with commercial properties and multifamily buildings?",
    a: "Yes. We work with property managers, general contractors, business owners, and multifamily properties. Our commercial work includes offices, retail spaces, unit turnovers, common areas, replacements, repairs, and repeat projects.",
  },
  gcPlans: {
    q: "Can you work from a general contractor’s plans and schedule?",
    a: "Yes. We can work from your plans and defined scope while coordinating with your project timeline and site requirements. We provide a clear written scope, itemized pricing, a designated point of contact, and a clean final handoff.",
  },
  chooseFlooring: {
    q: "Can you help me choose the right flooring?",
    a: "Absolutely. If you are not sure what flooring is right for your space, tell us how the area will be used, your preferred look, budget, and timeline. We can recommend suitable options and, when requested, provide multiple options for comparison.",
  },
  materialAndInstall: {
    q: "Can you provide both material and installation pricing?",
    a: "Yes. With Supply & Install, material and labor are itemized separately on one estimate. This allows you to see exactly what you are paying for while keeping the material sourcing and installation coordinated through one team.",
  },
  problemFound: {
    q: "What happens if you find a problem with the floor or subfloor during the project?",
    a: "If we identify a condition that could affect the installation or finished result, we will communicate it before performing additional work. We will explain what needs to be addressed and provide the appropriate next step before proceeding.",
  },
  areas: {
    q: "What areas do you serve?",
    a: "We are based in New Jersey and serve New Jersey, New York, and Pennsylvania. If your project is outside our usual service area, contact us with the project ZIP code and we can confirm whether we can service your location.",
  },
  afterInstall: {
    q: "What happens after the installation is completed?",
    a: "We complete a final inspection, cleanup, and walkthrough with you. When applicable, we also document the finished project with before-and-after photos so the completed work is clearly documented.",
  },
} satisfies Record<string, Faq>;

/** The full list, in the client's order. */
export const allFaqs: Faq[] = Object.values(faq);
