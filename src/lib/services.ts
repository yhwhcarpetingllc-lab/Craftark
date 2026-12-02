export type ServiceCategory = "flooring" | "renovation";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  category: ServiceCategory;
  /** Spans two columns in the services grid. */
  wide?: boolean;
  cta?: { label: string; href: string };
};

export const services: Service[] = [
  {
    slug: "hardwood-flooring",
    title: "Hardwood Flooring",
    tagline: "Natural character. Precision installation.",
    description:
      "Solid and engineered hardwood with careful preparation, clean transitions, and finished details.",
    image: "/img/svc-hardwood.webp",
    category: "flooring",
  },
  {
    slug: "luxury-vinyl-plank",
    title: "Luxury Vinyl Plank (LVP)",
    tagline: "Everyday durability, thoughtfully installed.",
    description:
      "The look of natural materials with practical performance, installed with attention to layout, subfloor, and transitions.",
    image: "/img/svc-lvp.webp",
    category: "flooring",
  },
  {
    slug: "tile-flooring",
    title: "Tile Flooring",
    tagline: "Precise lines. Lasting appeal.",
    description:
      "Ceramic and porcelain tile with proper preparation, consistent spacing, and aligned patterns.",
    image: "/img/svc-tile.webp",
    category: "flooring",
  },
  {
    slug: "carpet-installation",
    title: "Carpet Installation",
    tagline: "Comfort, professionally fitted.",
    description:
      "Residential and commercial carpet, fitted around room dimensions, seam placement, and transitions.",
    image: "/img/svc-carpet.webp",
    category: "flooring",
  },
  {
    slug: "carpet-tile-installation",
    title: "Carpet Tile Installation",
    tagline: "Flexible flooring for active spaces.",
    description:
      "Modular carpet tile for offices and multifamily properties, with careful alignment and easy selective replacement.",
    image: "/img/svc-carpet-tile.webp",
    category: "flooring",
  },
  {
    slug: "epoxy-flooring",
    title: "Epoxy Flooring",
    tagline: "A durable finish with a purposeful look.",
    description:
      "Epoxy systems for suitable residential, commercial, and utility spaces, planned around substrate condition and prep.",
    image: "/img/svc-epoxy.webp",
    category: "flooring",
  },
  {
    slug: "commercial-flooring",
    title: "Commercial Flooring",
    tagline: "Flooring solutions that keep business moving.",
    description:
      "Coordinated installation, replacement, and repair for offices, retail, and multifamily properties, with clear scopes and practical scheduling.",
    image: "/img/svc-commercial.webp",
    category: "flooring",
    wide: true,
    cta: { label: "Commercial projects", href: "/commercial" },
  },
  {
    slug: "stairs-handrails",
    title: "Stairs & Handrails",
    tagline: "Yhwh Truerise details for every step.",
    description:
      "Stair and handrail installation or improvement, from material selection to careful fitting and finishing.",
    image: "/img/svc-stairs.webp",
    category: "renovation",
  },
  {
    slug: "sanding-refinishing",
    title: "Sanding & Refinishing",
    tagline: "Renew the beauty of existing hardwood.",
    description:
      "Sanding and refinishing to restore suitable hardwood, refresh its look, and extend its life.",
    image: "/img/svc-sanding.webp",
    category: "renovation",
  },
  {
    slug: "room-remodeling",
    title: "Room Remodeling",
    tagline: "Reimagine the spaces you use every day.",
    description:
      "Interior improvements that may include flooring, surfaces, trim, and other finishes, according to the defined scope.",
    image: "/img/svc-remodeling.webp",
    category: "renovation",
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    tagline: "Thoughtful upgrades, carefully executed.",
    description:
      "Tile, flooring, and coordinated finish work for comfortable, functional bathrooms, subject to permits and scope.",
    image: "/img/svc-bathroom.webp",
    category: "renovation",
  },
];
