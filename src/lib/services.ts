export type ServiceCategory = "flooring" | "renovation";

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** Search-result snippet for the service page (keep under ~155 characters). */
  metaDescription: string;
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
    metaDescription:
      "Solid and engineered hardwood floor installation in NJ, NY & PA, on a properly prepared subfloor with clean transitions. Free written estimate.",
    image: "/img/svc-hardwood.webp",
    category: "flooring",
  },
  {
    slug: "luxury-vinyl-plank",
    title: "Luxury Vinyl Plank (LVP)",
    tagline: "Everyday durability, thoughtfully installed.",
    description:
      "The look of natural materials with practical performance, installed with attention to layout, subfloor, and transitions.",
    metaDescription:
      "Luxury vinyl plank (LVP) installation in NJ, NY & PA for homes, rentals, and offices. Subfloor prep, clean layout, and a free written estimate.",
    image: "/img/svc-lvp.webp",
    category: "flooring",
  },
  {
    slug: "tile-flooring",
    title: "Tile Flooring",
    tagline: "Precise lines. Lasting appeal.",
    description:
      "Ceramic and porcelain tile with proper preparation, consistent spacing, and aligned patterns.",
    metaDescription:
      "Ceramic and porcelain tile floor installation in NJ, NY & PA: kitchens, bathrooms, and entries, with proper prep and aligned lines. Free estimate.",
    image: "/img/svc-tile.webp",
    category: "flooring",
  },
  {
    slug: "carpet-installation",
    title: "Carpet Installation",
    tagline: "Comfort, professionally fitted.",
    description:
      "Residential and commercial carpet, fitted around room dimensions, seam placement, and transitions.",
    metaDescription:
      "Residential and commercial carpet installation in NJ, NY & PA, with careful seam placement and clean transitions. Free written estimate.",
    image: "/img/svc-carpet.webp",
    category: "flooring",
  },
  {
    slug: "carpet-tile-installation",
    title: "Carpet Tile Installation",
    tagline: "Flexible flooring for active spaces.",
    description:
      "Modular carpet tile for offices and multifamily properties, with careful alignment and easy selective replacement.",
    metaDescription:
      "Carpet tile installation for offices and multifamily properties in NJ, NY & PA, aligned for easy selective replacement. Free written estimate.",
    image: "/img/svc-carpet-tile.webp",
    category: "flooring",
  },
  {
    slug: "epoxy-flooring",
    title: "Epoxy Flooring",
    tagline: "A durable finish with a purposeful look.",
    description:
      "Epoxy systems for suitable residential, commercial, and utility spaces, planned around substrate condition and prep.",
    metaDescription:
      "Epoxy floor coating for garages, utility rooms, and light commercial spaces in NJ, NY & PA, planned around substrate prep. Free estimate.",
    image: "/img/svc-epoxy.webp",
    category: "flooring",
  },
  {
    slug: "commercial-flooring",
    title: "Commercial Flooring",
    tagline: "Flooring solutions that keep business moving.",
    description:
      "Coordinated installation, replacement, and repair for offices, retail, and multifamily properties, with clear scopes and practical scheduling.",
    metaDescription:
      "Commercial flooring installation, replacement, and repair in NJ, NY & PA for offices, retail, and multifamily, with clear written scopes.",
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
    metaDescription:
      "Stair and handrail installation and upgrades in NJ, NY & PA, from material selection to careful fitting and finishing. Free written estimate.",
    image: "/img/svc-stairs.webp",
    category: "renovation",
  },
  {
    slug: "sanding-refinishing",
    title: "Sanding & Refinishing",
    tagline: "Renew the beauty of existing hardwood.",
    description:
      "Sanding and refinishing to restore suitable hardwood, refresh its look, and extend its life.",
    metaDescription:
      "Hardwood floor sanding and refinishing in NJ, NY & PA. Restore worn floors, refresh the finish, and extend their life. Free written estimate.",
    image: "/img/svc-sanding.webp",
    category: "renovation",
  },
  {
    slug: "room-remodeling",
    title: "Room Remodeling",
    tagline: "Reimagine the spaces you use every day.",
    description:
      "Interior improvements that may include flooring, surfaces, trim, and other finishes, according to the defined scope.",
    metaDescription:
      "Room remodeling in NJ, NY & PA: new flooring, surfaces, trim, and finishes under one written scope and one point of contact. Free estimate.",
    image: "/img/svc-remodeling.webp",
    category: "renovation",
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    tagline: "Thoughtful upgrades, carefully executed.",
    description:
      "Tile, flooring, and coordinated finish work for comfortable, functional bathrooms, subject to permits and scope.",
    metaDescription:
      "Bathroom remodeling in NJ, NY & PA: tile, flooring, and coordinated finish work for functional, comfortable bathrooms. Free written estimate.",
    image: "/img/svc-bathroom.webp",
    category: "renovation",
  },
];
