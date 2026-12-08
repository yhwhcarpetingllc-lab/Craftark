import type { RichText } from "@/lib/service-pages";

/** Home page copy (English source). */
export const home = {
  meta: { title: "Flooring Installation in NJ, NY & PA | YHWH TRUERISE" },

  hero: {
    imageAlt: "Finished hardwood floor in a modern living room",
    titleLine1: "We don’t just install floors.",
    titleLine2: "We keep projects moving.",
    lede:
      "Professional flooring installation, removal, and repair for property managers, contractors, and homeowners. Have the flooring? We install it. Need materials too? We’ll supply and install.",
    cta: "Get my Installation Quote",
    note: "Free estimate · Same-day / next-day installation available · Material and labor itemized",
    highlights: [
      "Residential & commercial",
      "Install only or supply & install",
      "Exclusive materials at trade prices",
      "New Jersey · New York · Pennsylvania",
    ],
  },

  marquee: {
    label: "Materials we install",
    items: ["Hardwood", "Luxury Vinyl Plank", "Ceramic & Porcelain Tile", "Carpet", "Carpet Tile", "Epoxy", "VCT"],
  },

  about: {
    eyebrow: "About YHWH TRUERISE",
    title: "Craftsmanship you can measure by how the project runs.",
    lead:
      "Every project is more than a floor. It’s your schedule, your budget, and your property, so we plan, communicate, and deliver with the same care we put into the installation.",
    body:
      "YHWH TRUERISE brings professional flooring installation, removal, and repair to residential and commercial projects across New Jersey, New York, and Pennsylvania.",
    imageAlt: "Installer fitting luxury vinyl plank flooring",
    stats: [
      { value: "3", label: "States served: NJ, NY, and PA" },
      { value: "11", label: "Flooring, surface, and finishing services" },
      { value: "2", label: "Ways to work: install only, or supply & install" },
      { value: "1", label: "Point of contact for your whole project" },
    ],
  },

  services: {
    eyebrow: "Our services",
    title: "Every floor, done\nwith precision." as RichText,
    intro: "Installation is our core. Each service starts with the right preparation and ends with a walkthrough.",
  },

  catalog: {
    filterLabel: "Filter services",
    all: "All services",
    flooring: "Flooring",
    renovation: "Renovation",
  },

  quote: {
    eyebrow: "Your quote, your way",
    title: "Get your installation quote in 30 seconds.",
    text:
      "Already have the flooring? Choose Installation Only and see your starting price right away. Need the material too, or a commercial quote? Send us your project and we’ll reply with a written estimate.",
    primary: "Get My Installation Price",
    secondary: "Supply + Install Quote",
  },

  /** The three quote paths, shared by the home page and every service page. */
  quoteOptions: [
    { title: "Installation only · Individual", text: "Instant price online for homes and personal projects" },
    { title: "Installation only · Commercial", text: "Companies, property managers, and contractors" },
    { title: "Supply & install", text: "Exclusive materials at trade prices, any budget" },
  ],

  howWeWork: {
    eyebrow: "How we work with you",
    titleLines: ["Install only, or", "supply and install."],
    titleAccent: "You choose.",
    intro:
      "Installation is our core. When you also need the material, we source it at discounted trade pricing, including exclusive lines, and install it under one estimate, so one team is responsible from start to finish.",
    compare: "Compare both options in detail →",
    note: "Material availability, lead times, and warranties depend on the manufacturer and are confirmed on each estimate.",
  },

  /** The three ways to work with us (home page and /supply-install). */
  workOptions: {
    install: {
      eyebrow: "You have the flooring",
      badge: "Our core service",
      title: "Installation Only",
      text: "We handle removal, surface prep, and installation, and confirm quantities before we start.",
      items: [
        "Removal and haul-away of the old floor",
        "Subfloor check and surface preparation",
        "Installation to manufacturer specs",
        "Final walkthrough and cleanup",
      ],
      cta: "Get an Installation Estimate",
    },
    supply: {
      eyebrow: "Material + labor",
      title: "Supply & Install",
      text: "We help you choose the material for the space, budget, and use, then order the right quantity and install it.",
      items: [
        "Everything in Installation Only",
        "Material recommendations for your space",
        "Measured, ordered, and delivered for you",
        "Material and labor itemized on one estimate",
      ],
      cta: "Get a Supply + Install Quote",
    },
    unsure: {
      eyebrow: "Still deciding",
      title: "Not Sure Yet",
      text: "Tell us about the space, how it’s used, and your timeline. We’ll recommend the right option and material.",
      items: ["Site visit and measurements", "Options for your budget and use", "Both options quoted if you want to compare", "No obligation"],
      cta: "Describe Your Project",
    },
  },

  whyUs: {
    eyebrow: "Why YHWH TRUERISE",
    title: "What working with YHWH TRUERISE looks like.",
    text: "No guesswork and no surprises: a flooring experience built on clear commitments and dependable execution.",
    imageAlt: "Project lead walking a client through a finished floor",
  },

  /** Four commitments, shared by the home page and /process. */
  commitments: [
    { title: "A clear estimate", text: "Scope, materials, prep, and dates in writing before we start." },
    { title: "One point of contact", text: "You always know who to call and what happens next." },
    { title: "Prep before install", text: "We check conditions first, so the floor lasts." },
    { title: "A documented finish", text: "Final walkthrough, cleanup, and before-and-after photos." },
  ],

  process: {
    eyebrow: "Our process",
    title: "Simple, start to finish.",
    intro: "Five steps, the same on every job, so you always know where your project stands.",
    link: "See each step in detail →",
    steps: [
      { title: "Assess", text: "We inspect the space, the existing floor, and the subfloor before recommending anything." },
      { title: "Define", text: "Scope, materials, budget, and estimated dates in writing." },
      { title: "Prepare", text: "Crew, materials, access, and prep coordinated before day one." },
      { title: "Execute", text: "Professional installation, with updates when something needs your attention." },
      { title: "Verify", text: "Inspection, cleanup, photos, and a final walkthrough with you." },
    ],
  },

  reels: {
    eyebrow: "Real projects, real crews",
    title: "See our work\nin motion." as RichText,
    intro: "Real installs from our own jobs: the prep, the details, and the finished floor.",
    button: "See Our Work",
    play: "Play project video {n}",
  },

  comparison: {
    eyebrow: "Why us and not others",
    title: "The difference is\nin how we work." as RichText,
    intro: "Plenty of crews can put a floor down. Here’s what you get with YHWH TRUERISE that you usually don’t.",
    included: "Included",
    includedMobile: "YHWH TRUERISE: included",
    others: "Other flooring companies",
    othersShort: "Other companies: ",
    whatYouGet: "What you get",
    rows: [
      ["Instant installation price online", "Call and wait for a price"],
      ["Free measurement and a written, itemized estimate", "A verbal number"],
      ["Same-day / next-day installation available", "Weeks of waiting"],
      ["Exclusive materials at discounted trade pricing", "Retail prices, or install only"],
      ["Options for every budget, side by side", "One option, take it or leave it"],
      ["Subfloor checked and prepped before we install", "Prep skipped to save time"],
      ["One point of contact from estimate to walkthrough", "A different person every call"],
      ["Final walkthrough with before-and-after photos", "Done when the truck leaves"],
    ],
  },

  commercial: {
    eyebrow: "Commercial flooring",
    title: "Flooring solutions that keep properties moving.",
    text: "Coordinated installation, replacement, and repair for offices, retail spaces, multifamily properties, and other commercial projects.",
    imageAlt: "Office corridor with commercial carpet tile",
    button: "Commercial Services",
  },

  /** Selling points for commercial clients (home page and the /commercial hero). */
  commercialChecks: [
    "Written scope with inclusions and exclusions",
    "Material and labor itemized",
    "A named point of contact",
    "Final walkthrough with photos",
  ],

  /** Who commercial work is for (home page and /commercial). */
  audiences: {
    pm: {
      title: "Property managers",
      tagline: "Get units ready. Keep operations running.",
      tags: ["Unit turnovers", "Common areas", "Repeat work", "Tenant-aware access"],
    },
    gc: {
      title: "General contractors",
      tagline: "A flooring partner you can build on.",
      tags: ["Scopes from your plans", "Your timeline", "Site-lead updates", "Clean handoff"],
    },
    biz: {
      title: "Business owners",
      tagline: "A refreshed space with less disruption.",
      tags: ["Offices", "Retail", "Planned scheduling", "Phased work"],
    },
  },

  reviews: {
    eyebrow: "Client reviews",
    title: "What our clients say.",
    intro: "Verified reviews from completed projects.",
    stars: "5 out of 5 stars",
    // The Figma file only has placeholder review copy. Replace with real, verified reviews before launch.
    items: [
      { quote: "Real client review: what the project was, how it went, and the result.", name: "Client name", meta: "Role · City, State · Google" },
      {
        quote: "Real client review: ideally from a property manager or contractor about scheduling and communication.",
        name: "Client name",
        meta: "Role · City, State · Google",
      },
      { quote: "Real client review: a homeowner on the experience in their home.", name: "Client name", meta: "Role · City, State · Google" },
    ],
  },

  area: {
    eyebrow: "Service area",
    title: "Proudly serving New Jersey, New York & Pennsylvania.",
    text: "Based in New Jersey. For projects outside our usual area, ask us about your location.",
    imageAlt: "Framed map of New York, New Jersey, and Pennsylvania in a living room",
    states: ["New Jersey", "New York", "Pennsylvania"],
    button: "Check Your Location",
  },

  purpose: {
    label: "Our commitment",
    seal: "Yhwh Truerise with purpose",
    line1: "Precision in every detail.",
    line2: "Integrity in every commitment.",
    promises: ["Free, no-obligation estimate", "Scope in writing", "Material and labor itemized"],
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions, Answered.",
    text: "Still have a question? Send us your project details and we’ll answer it with your estimate.",
    whatsapp: "Message Us on WhatsApp",
  },
};
