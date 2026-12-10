import type { IconName } from "@/components/Icon";
import type { RichText } from "@/lib/service-pages";

/** Inner page copy (English source). */

export const servicesPage = {
  meta: {
    title: "Flooring Services in NJ, NY & PA | YHWH TRUERISE",
    description:
      "Hardwood, LVP, tile, carpet, epoxy, and commercial flooring, plus stairs, refinishing, and remodeling in New Jersey, New York, and Pennsylvania.",
  },
  hero: {
    imageAlt: "Newly installed flooring in a bright room",
    eyebrow: "Our services",
    title: [
      { text: "Every floor, done\nwith ", accent: false },
      { text: "precision.", accent: true },
    ] as RichText,
    lede: "Installation is our core. Explore what we install, repair, and renovate, then request a written estimate for your project.",
    stats: [
      { value: "11", label: "Flooring, surface, and finishing services" },
      { value: "3", label: "States served: NJ, NY, and PA" },
      { value: "2", label: "Ways to work: install only, or supply & install" },
      { value: "1", label: "Point of contact for your whole project" },
    ],
  },
  catalog: {
    eyebrow: "Browse by category",
    title: "Flooring and\nrenovation services." as RichText,
    intro: "Choose a service to see what’s included, who it’s right for, and how to get a free estimate.",
  },
  included: {
    eyebrow: "What’s included",
    title: "What every\ninstallation\nincludes." as RichText,
    text: "Whatever the material, the job follows the same standard, so the floor looks right on day one and holds up after.",
    imageAlt: "Finished flooring installation",
    items: [
      { icon: "ruler" as IconName, title: "Site assessment and measurements", text: "We measure the space and check the existing floor before recommending anything." },
      { icon: "trash" as IconName, title: "Removal and haul-away", text: "Old flooring removed and taken away when it’s part of your scope." },
      { icon: "level" as IconName, title: "Subfloor check and surface prep", text: "We address the conditions that affect how long a floor lasts." },
      {
        icon: "tools" as IconName,
        title: "Installation to manufacturer specs",
        text: "Clean layout, transitions, and trim details, installed the way the product requires.",
      },
      { icon: "camera-alt" as IconName, title: "Cleanup, walkthrough, and photos", text: "A tidy space, a final walkthrough with you, and before-and-after photos." },
    ],
  },
  materials: {
    eyebrow: "Materials",
    title: "Flooring we install.",
    intro: "Bring your own material or let us source it. Either way, we confirm it suits the space before we install.",
    action: "Need the material too?",
    items: [
      { title: "Hardwood", text: "Solid and engineered" },
      { title: "Luxury Vinyl Plank", text: "Practical for busy spaces" },
      { title: "Ceramic & Porcelain Tile", text: "Floors, entries, and baths" },
      { title: "Carpet", text: "Bedrooms and living areas" },
      { title: "Carpet Tile", text: "Offices and multifamily" },
      { title: "Epoxy", text: "Garages and utility spaces" },
      { title: "VCT", text: "Commercial and institutional" },
      { title: "Laminate", text: "Wood look on a budget" },
      { title: "Sheet Vinyl", text: "Seamless, easy to clean" },
      { title: "SPC / WPC", text: "Rigid-core plank" },
    ],
  },
  faq: {
    eyebrow: "Service questions",
    title: "Before you book.",
    text: "Quick answers about scope and timing. More in our full FAQ.",
  },
  final: {
    title: "Not sure which\nfloor is right?" as RichText,
    text: "Tell us about the space and how it’s used. We’ll recommend options and put everything in writing.",
  },
  og: { eyebrow: "Our services", title: "Every floor, done with precision." },
};

export const servicePageUi = {
  faqEyebrow: "{service} FAQ",
  imageAlt: "{service} project",
  detailAlt: "{service} detail",
  metaTitle: "{service} in NJ, NY & PA | YHWH TRUERISE",
  overview: "Overview",
  price: "Your price",
  fit: "Is it right for you?",
  fitYes: "A great fit if",
  fitNo: "Consider another option if",
  benefits: "Benefits",
  included: "What’s included",
  installOnly: { title: "Installation only", text: "You have the material. We prep and install it." },
  supplyInstall: { title: "Supply & install", text: "We help you choose it, order it, and install it." },
  howItWorks: "How it works",
  howItWorksTitle: "Simple, start\nto finish." as RichText,
  faqTitle: "Common\nquestions." as RichText,
  faqText: "Have a question about your space? Send it with your project details and we’ll answer it with your estimate.",
  related: "Related services",
};

export const about = {
  meta: {
    title: "About Our Flooring Company | YHWH TRUERISE",
    description:
      "YHWH TRUERISE (formerly YHWH Carpeting LLC) installs, removes, and repairs floors in New Jersey, New York, and Pennsylvania. Built on faith.",
  },
  og: { eyebrow: "About us", title: "Built on faith. Finished with precision." },
  hero: {
    imageAlt: "YHWH TRUERISE flooring crew on a job site",
    crumb: "About us",
    eyebrow: "About us",
    title: [
      { text: "Built on faith.\n", accent: false },
      { text: "Finished with\nprecision.", accent: true },
    ] as RichText,
    lede:
      "YHWH TRUERISE is a flooring installation company serving New Jersey, New York, and Pennsylvania. We started as YHWH Carpeting LLC, and the name still carries the faith our company was founded on: do the work right and honor every commitment.",
    stats: [
      { value: "NJ · NY · PA", label: "States we serve" },
      { value: "11", label: "Flooring and renovation services" },
      { value: "Same-day", label: "or next-day installation, when available" },
      { value: "1", label: "Point of contact per project" },
    ],
  },
  story: {
    imageAlt: "YHWH TRUERISE crew at work",
    eyebrow: "Our story",
    title: "From one crew\nto a team you\ncan count on." as RichText,
    p1: "We began as a small installation crew doing carpet and flooring work, one job at a time, for property managers, contractors, and homeowners who needed a crew they could rely on.",
    p2: "Today we install, remove, and repair floors for homes, rentals, offices, and commercial properties, and we supply the material too, at trade pricing. The goal hasn’t changed: make every project easier for the people who hired us.",
    whyUs: "Why Choose Us",
    process: "Our Process",
  },
  principles: {
    eyebrow: "Mission, vision & purpose",
    title: "What drives\nour work." as RichText,
    intro: "The principles behind every estimate we write and every floor we install.",
    items: [
      {
        label: "Our mission",
        text: "Deliver precise, dependable flooring and surface solutions through skilled craftsmanship, efficient execution, and transparent communication.",
      },
      { label: "Our vision", text: "To become a trusted name in flooring, surface solutions, and construction across the United States." },
      {
        label: "Our purpose",
        text: "To build confidence through craftsmanship, so every client feels sure about the work before, during, and after the job.",
      },
    ],
    promise: "Our promise",
    line1: "Precision in every detail.",
    line2: "Integrity in every commitment.",
  },
  values: {
    eyebrow: "Our values",
    title: "Five values,\non every job." as RichText,
    intro: "Values only matter if you can see them on site. Here’s what each one looks like in practice.",
    items: [
      { title: "Integrity", text: "Clear proposals, honest communication, and ownership when something goes wrong." },
      { title: "Precision", text: "We assess conditions, prep correctly, and inspect before we call a job done." },
      { title: "Excellence", text: "Professional standards, the right techniques, and clean, careful work." },
      { title: "Efficiency", text: "Good planning and coordinated crews, so projects move without avoidable delays." },
      { title: "Purpose", text: "Long-term relationships, respect for people, and responsible decisions." },
    ],
  },
  reasons: {
    eyebrow: "Why choose us",
    title: "Why choose\nYHWH TRUERISE?" as RichText,
    intro: "Six reasons homeowners, property managers, and contractors choose us over other flooring companies.",
    items: [
      {
        icon: "spark" as IconName,
        title: "Instant installation price",
        text: "Individual clients see their installation-only price online in seconds. No waiting for a callback.",
      },
      {
        icon: "box" as IconName,
        title: "Exclusive materials, trade prices",
        text: "Lines from our supplier network that big-box stores don’t carry, at discounted trade pricing.",
      },
      {
        icon: "calendar" as IconName,
        title: "Same-day or next-day starts",
        text: "When crew and material are available, we can start fast, for rentals, turnovers, and urgent jobs.",
      },
      {
        icon: "document" as IconName,
        title: "Everything in writing",
        text: "Free measurement and a written, itemized estimate before any work starts. No surprises.",
      },
      { icon: "level" as IconName, title: "Prep done right", text: "We check and prepare the subfloor first, because that’s what makes a floor last." },
      {
        icon: "person" as IconName,
        title: "One point of contact",
        text: "One person keeps you informed from the estimate to the final walkthrough and photos.",
      },
    ],
  },
  comparison: {
    eyebrow: "Side by side",
    title: "YHWH TRUERISE\nvs. other flooring\ncompanies." as RichText,
    intro: "Plenty of companies can put a floor down. Here’s what you get with us that you usually don’t.",
  },
  crew: {
    eyebrow: "Meet the crew",
    title: "The people\nbehind your floor." as RichText,
    intro: "Real footage from our job sites. Short videos build more trust than any sentence we could write.",
  },
  final: {
    title: "Let’s talk about\nyour project." as RichText,
    text: "Tell us about the space and your timeline. We’ll put the scope and price in writing.",
  },
};

export const commercial = {
  meta: {
    title: "Commercial Flooring Contractor in NJ, NY & PA | YHWH TRUERISE",
    description:
      "Commercial flooring installation and repair for offices, retail, and multifamily in NJ, NY & PA, with written scopes and scheduling around your operations.",
  },
  og: { eyebrow: "Commercial flooring", title: "Flooring solutions that keep properties moving." },
  hero: {
    imageAlt: "Commercial lobby with a newly installed floor",
    crumb: "Commercial",
    eyebrow: "Commercial flooring",
    title: [
      { text: "Flooring solutions\nthat keep\nproperties ", accent: false },
      { text: "moving.", accent: true },
    ] as RichText,
    lede: "Coordinated installation, replacement, and repair for offices, retail spaces, multifamily properties, and other commercial projects.",
  },
  audiences: {
    eyebrow: "Who we work with",
    title: "Built around how\nyour property runs." as RichText,
    intro: "Different teams need different things from a flooring partner. Here’s what each one gets.",
  },
  propertyTypes: {
    eyebrow: "Property types",
    title: "Where we install.",
    intro: "From a single unit turnover to full common-area replacements.",
    items: [
      { icon: "building" as IconName, title: "Offices", text: "Carpet tile, LVP, and VCT for workspaces and suites." },
      { icon: "box" as IconName, title: "Retail spaces", text: "Durable floors for customer-facing areas." },
      { icon: "layers" as IconName, title: "Multifamily units", text: "Turnovers and replacements, unit by unit." },
      { icon: "person" as IconName, title: "Common areas & corridors", text: "Lobbies, hallways, and shared spaces." },
      { icon: "tools" as IconName, title: "Build-outs & renovations", text: "Flooring scopes within a larger project." },
      { icon: "chat" as IconName, title: "Other commercial", text: "Tell us about the space and we’ll confirm the fit." },
    ],
  },
  process: {
    imageAlt: "Project lead reviewing a commercial job site with the client",
    eyebrow: "How commercial projects run",
    title: "Clear scopes.\nPractical scheduling." as RichText,
    text: "Commercial work has more people involved. We keep the scope, the schedule, and the updates in one place.",
    items: [
      { icon: "ruler" as IconName, title: "Site walk and plan review", text: "We review the space, your plans, and access before quoting." },
      { icon: "document" as IconName, title: "Written scope", text: "Inclusions, exclusions, material, and labor itemized." },
      { icon: "calendar" as IconName, title: "Schedule around operations", text: "Phasing and access planned with your team." },
      { icon: "camera-alt" as IconName, title: "Walkthrough and photos", text: "Final walkthrough and before-and-after documentation." },
    ],
  },
  featured: {
    eyebrow: "Featured project",
    title: "Commercial\nbefore and after." as RichText,
    intro: "Drag the slider to compare.",
    // TODO: placeholder project from Figma. Replace name, details, and photos with a real commercial job.
    alt: "Commercial floor",
    name: "Project name",
    type: "Office · Carpet tile",
    place: "City, NJ · timeline",
    summaryEyebrow: "Project summary",
    summary: "Short summary of the scope, the challenge, and the result. Replace with a real commercial project.",
    facts: [
      ["Property", "Office · City, NJ"],
      ["Scope", "Removal, prep, carpet tile installation"],
      ["Timeline", "— weeks"],
    ],
  },
  quote: {
    eyebrow: "Commercial quote",
    title: "Need a price for your property?",
    text: "Send us your project details and we’ll reply with a written scope and price.",
    highlight: "Multi-unit and recurring work can qualify for contract rates after a site walk.",
    button: "Request a Commercial Quote",
  },
  faq: {
    eyebrow: "Commercial questions",
    title: "For property and\nproject teams." as RichText,
    text: "Send us your plans or a unit list and we’ll put together a written scope.",
    first: {
      q: "Do you work with property managers and general contractors?",
      a: "Yes. We work on unit turnovers, common areas, and flooring scopes within larger projects.",
    },
  },
  final: {
    title: "Have a\ncommercial\nproject\ncoming up?" as RichText,
    text: "Send us the property type, the scope, and your timeline. We’ll come back with a written scope and estimate.",
  },
};

export const processPage = {
  meta: {
    title: "Our Flooring Installation Process | YHWH TRUERISE",
    description:
      "Assess, define, prepare, execute, and verify: the same five steps on every flooring job, so you always know where your project stands.",
  },
  og: { eyebrow: "Our process", title: "Simple, start to finish." },
  hero: {
    imageAlt: "Flooring installation in progress",
    crumb: "Process",
    eyebrow: "Our process",
    title: [
      { text: "Simple, start\n", accent: false },
      { text: "to finish.", accent: true },
    ] as RichText,
    lede: "Five steps, the same on every job, so you always know where your project stands and what happens next.",
    stats: [
      { value: "01", label: "Assess" },
      { value: "02", label: "Define" },
      { value: "03", label: "Prepare" },
      { value: "04 · 05", label: "Execute and verify" },
    ],
  },
  stepsLabel: "The five steps",
  steps: [
    {
      id: "assess",
      title: "Assess",
      text: "We visit the space, measure, and inspect the existing floor and subfloor before recommending anything.",
      checks: ["Measurements and photos", "Existing floor and subfloor check", "Your goals, budget, and timing", "Conditions that affect the install flagged"],
    },
    {
      id: "define",
      title: "Define",
      text: "You get a written estimate with the scope, materials, budget, and estimated dates before any work starts.",
      checks: ["Scope with inclusions and exclusions", "Material and labor itemized", "Estimated dates", "Install only or supply & install"],
    },
    {
      id: "prepare",
      title: "Prepare",
      text: "Crew, materials, access, and prep are coordinated before day one, so installation starts on schedule.",
      checks: ["Material ordered and delivered", "Crew and schedule confirmed", "Access and protection planned", "Removal and surface prep"],
    },
    {
      id: "execute",
      title: "Execute",
      text: "Professional installation to manufacturer specs, with updates when something needs your attention.",
      checks: ["Installation to manufacturer specs", "Clean transitions and trim", "Updates when decisions are needed", "A tidy work area each day"],
    },
    {
      id: "verify",
      title: "Verify",
      text: "We inspect the work, clean up, document the result, and walk the finished space with you.",
      checks: ["Final inspection", "Cleanup", "Before-and-after photos", "Walkthrough with you"],
    },
  ],
  commitments: {
    eyebrow: "What you can expect",
    title: "Our commitments\non every job." as RichText,
    intro: "No guesswork and no surprises: a flooring experience built on clear commitments and dependable execution.",
  },
  final: {
    title: "Ready for\nstep one?" as RichText,
    text: "Send us the details and a few photos. We’ll schedule the assessment and put the plan in writing.",
  },
};

export const supply = {
  meta: {
    title: "Supply & Install Flooring at Trade Prices | YHWH TRUERISE",
    description:
      "Exclusive flooring lines at discounted trade pricing, measured, ordered, delivered, and installed under one estimate in NJ, NY & PA.",
  },
  og: { eyebrow: "Supply & install", title: "Exclusive floors, trade prices." },
  hero: {
    imageAlt: "Flooring samples to choose from",
    crumb: "Supply & Install",
    eyebrow: "Supply & install",
    title: [
      { text: "Exclusive floors,\n", accent: false },
      { text: "trade prices.", accent: true },
    ] as RichText,
    lede:
      "We source flooring through our supplier network, including exclusive lines you won’t find in big-box stores, at discounted trade pricing, and we pass the savings on to you. Whatever your budget, we find the right floor and install it under one estimate.",
    checks: ["Exclusive material lines", "Discounted trade pricing", "Every budget, no exceptions", "Material + labor on one estimate"],
  },
  options: {
    eyebrow: "Get your price",
    title: "How do you want\nto work with us?" as RichText,
    intro:
      "Choose an option. Individual installation-only prices appear instantly. Commercial and supply & install projects send us a message for a written quote.",
    items: [
      { eyebrow: "You have the flooring", title: "Installation Only", text: "We remove, prep, and install. Individual projects see their price instantly." },
      { eyebrow: "Material + labor", title: "Supply & Install", text: "Exclusive materials at trade prices, any budget, on one quote." },
    ],
  },
  reasons: {
    eyebrow: "Why buy through us",
    title: "Better material.\nBetter price.\nOne team." as RichText,
    intro: "Buying the floor from the same team that installs it saves you money, trips to the store, and the risk of ordering the wrong thing.",
    items: [
      { icon: "box" as IconName, title: "Exclusive lines", text: "Collections from our supplier network that big-box stores don’t carry." },
      { icon: "spark" as IconName, title: "Discounted trade pricing", text: "We buy at contractor rates and pass the discount on, itemized on your estimate." },
      { icon: "ruler" as IconName, title: "The right quantity", text: "We measure and order what the job needs, with the right overage. No overbuying." },
      { icon: "truck" as IconName, title: "Ready on install day", text: "Material arrives when the crew does, and we check it before it goes down." },
    ],
  },
  budget: {
    eyebrow: "Every budget",
    title: "Tell us your budget.\nWe’ll make it work." as RichText,
    intro: "We don’t turn projects away because of budget. We show you what each level gets, side by side, and you choose.",
    note: "Every level is installed by the same crew, to the same standard. Already have the material?",
    link: "Get an instant installation price",
  },
  comparison: {
    eyebrow: "Side by side",
    title: "Buying it yourself vs.\nbuying it through us." as RichText,
    intro: "The installation is the same. The difference is what you pay for the floor, what you can choose from, and who handles it.",
    compare: "Compare",
    whatYouGet: "What you get",
    ownEyebrow: "You have the flooring",
    own: "Installation Only",
    oursEyebrow: "Material + labor",
    ours: "Supply & Install",
    ownShort: "Installation only",
    oursShort: "Supply & install",
    getMyPrice: "Get My Price",
    rows: [
      ["Material price", "Retail price", "Discounted trade pricing"],
      ["Selection", "What the store has in stock", "Exclusive lines from our supplier network, plus leading brands"],
      ["Budget", "You search on your own", "Options at every budget, side by side"],
      ["Quantities", "We confirm them before we start", "We measure and order the right amount"],
      ["Delivery", "You arrange it", "Coordinated with your install date"],
      ["Estimate", "Labor, prep, and removal", "Material and labor itemized on one estimate"],
      ["Installation", "Same crew, same standard", "Same crew, same standard"],
    ],
  },
  steps: {
    eyebrow: "How supply works",
    title: "From samples to\na finished floor." as RichText,
    intro: "Four steps when we supply the material. You see options, approve them in writing, and we handle the rest.",
    items: [
      { title: "Measure and assess", text: "We measure, check the subfloor, and learn how the space is used." },
      { title: "Choose your material", text: "Options for your space, budget, and use, with samples when available." },
      { title: "Order and deliver", text: "We order the right quantity and coordinate delivery with your install date." },
      { title: "Install and walk through", text: "Installation to manufacturer specs, cleanup, and a final walkthrough with you." },
    ],
  },
  materials: {
    eyebrow: "Materials we can supply",
    title: "Options for every\nspace and budget." as RichText,
    intro: "Exclusive and name-brand lines at discounted trade pricing. We recommend by traffic, moisture, and maintenance, not just looks.",
    items: [
      { image: "hardwood", title: "Hardwood", tagline: "Solid and engineered", tags: ["Living areas", "Bedrooms", "Dining rooms"] },
      { image: "lvp", title: "Luxury Vinyl Plank", tagline: "Practical, everyday durability", tags: ["Kitchens", "Rentals", "Busy homes"] },
      { image: "tile", title: "Ceramic & Porcelain Tile", tagline: "Precise and long-lasting", tags: ["Bathrooms", "Entries", "Kitchens"] },
      { image: "carpet", title: "Carpet & Carpet Tile", tagline: "Comfort and easy replacement", tags: ["Bedrooms", "Offices", "Multifamily"] },
      { image: "laminate", title: "Laminate & SPC / WPC", tagline: "Wood look, rigid core", tags: ["Basements", "Remodels", "Budget projects"] },
      { image: "epoxy", title: "Epoxy Systems", tagline: "Planned around the substrate", tags: ["Garages", "Utility rooms", "Light commercial"] },
    ],
  },
  faq: {
    eyebrow: "Supply questions",
    title: "Material\nquestions,\nanswered." as RichText,
    text: "Not sure whether to buy the flooring yourself? Ask us before you order.",
    first: {
      q: "How can you offer discounted material prices?",
      a: "We buy through our supplier network at trade rates and pass the discount on to you. Material and labor are itemized, so you see exactly what you pay for the floor.",
    },
  },
  final: {
    title: "Tell us your\nbudget. We’ll\nshow you\nwhat it gets." as RichText,
    text: "Send your room sizes, a few photos, and your budget. We’ll recommend options and quote material and labor on one estimate.",
    secondary: "Installation-Only Price",
  },
};

export const ourWork = {
  meta: {
    title: "Our Work: Flooring Projects in NJ, NY & PA | YHWH TRUERISE",
    description:
      "Photos from real YHWH TRUERISE jobs: hardwood, luxury vinyl plank, carpet, stairs, and commercial floors installed in New Jersey, New York, and Pennsylvania.",
  },
  og: { eyebrow: "Our work", title: "Floors we’ve installed across NJ, NY & PA." },
  hero: {
    eyebrow: "Our work",
    title: "Floors we’ve installed\nacross NJ, NY & PA." as RichText,
    lede: "Real projects from homes and businesses, from a single kitchen to a full commercial space. Filter by material to find work like yours.",
  },
  filters: {
    label: "Filter projects by material",
    all: "All",
    hardwood: "Hardwood",
    lvp: "LVP",
    carpet: "Carpet",
    commercial: "Commercial",
    remodeling: "Remodeling",
  },
  card: {
    view: "View project",
    photos: "{n} photos",
  },
  loadMore: "Load more projects",
  showing: "Showing {shown} of {total} projects",
  gallery: {
    close: "Close",
    previous: "Previous photo",
    next: "Next photo",
    counter: "Photo {n} of {total}",
    photoAlt: "{title}, photo {n}",
  },
  projects: [
    { title: "Commercial unit, slab to finish", summary: "Old tile removed, slab ground and leveled, then light oak LVP throughout." },
    { title: "Bedroom plank floor", summary: "Warm oak-tone planks with clean baseboard lines in a bright bedroom." },
    { title: "Kitchen in gray oak LVP", summary: "Water-resistant plank around the cabinets and appliances, swept clean and ready to use." },
    { title: "Bedroom carpet", summary: "New pad and a soft neutral carpet, stretched and trimmed wall to wall." },
    { title: "Stair treads and risers", summary: "Worn stairs refaced with matching plank treads and nosing." },
    { title: "Living room over old tile", summary: "Subfloor repaired and sheathed before the new planks went down." },
    { title: "Carpet replacement", summary: "Old carpet pulled up and replaced, with a clean transition to the hallway floor." },
    { title: "Bathroom floor", summary: "Waterproof plank fitted tight around the tub, toilet, and vanity." },
    { title: "Gray plank apartment", summary: "A cool gray LVP carried through the rooms for one continuous look." },
    { title: "Hardwood room, prep to finish", summary: "Old floor cleared and the base leveled before the new floor went in." },
    { title: "Room remodel", summary: "New wall framing and layout changes before the flooring phase." },
  ],
  commitments: {
    eyebrow: "What you can expect",
    title: "Our commitments\non every job." as RichText,
    intro: "No guesswork and no surprises: a flooring experience built on clear commitments and dependable execution.",
  },
  final: {
    title: "Ready for\nstep one?" as RichText,
    text: "Send us the details and a few photos. We’ll schedule the assessment and put the plan in writing.",
  },
};
