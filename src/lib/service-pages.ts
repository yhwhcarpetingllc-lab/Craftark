// Content for the service detail pages, extracted from the Figma file (one frame per service).
import type { IconName } from "@/components/Icon";

/** A heading: plain text, or segments where `accent` renders in the sage accent colour. Newlines are intentional line breaks. */
export type RichText = string | { text: string; accent: boolean }[];

export type ServicePage = {
  slug: string;
  eyebrow: string;
  title: RichText;
  lede: string;
  stats: { value: string; label: string }[];
  overview: { title: RichText; lead: string; body: string };
  price: { title: RichText; text: string };
  fit: {
    title: RichText;
    intro: string;
    yesTitle: string;
    yes: string[];
    noTitle: string;
    no: { text: string; alternative?: string }[];
  };
  benefits: { title: RichText; intro: string; items: { icon: IconName; title: string; text: string }[] };
  included: { title: RichText; text: string; items: { icon: IconName; title: string; text: string }[] };
  stepsIntro: string;
  steps: { title: string; text: string }[];
  /** Only the first answer exists in Figma; questions without `a` still need an answer from the client. */
  faq: { q: string; a?: string }[];
  related: { title: RichText; items: { slug: string; text: string }[] };
  final: { title: RichText; text: string };
};

export const servicePages: ServicePage[] = [
  {
    "slug": "hardwood-flooring",
    "eyebrow": "Flooring · NJ · NY · PA",
    "title": [
      {
        "text": "Hardwood floor\ninstallation ",
        "accent": false
      },
      {
        "text": "with\nlasting character.",
        "accent": true
      }
    ],
    "lede": "Solid and engineered hardwood installed on a properly prepared subfloor, with clean transitions and finished details. Warmth that adds value to your home or property, installed to last.",
    "stats": [
      {
        "value": "Solid & engineered",
        "label": "Both installed"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "2 ways",
        "label": "Install only or supply & install"
      }
    ],
    "overview": {
      "title": "Real wood, installed\nthe right way.",
      "lead": "Hardwood is one of the few floors that gets better with time. It adds warmth and character to a room, it can be sanded and refinished instead of replaced, and buyers and tenants recognize its value. That only holds true when it’s installed correctly.",
      "body": "Most hardwood problems, like gaps, cupping, or squeaks, start before the first plank goes down. That’s why every installation begins with a subfloor check, moisture awareness, and a layout plan, then finishes with clean transitions, trim, and a walkthrough with you."
    },
    "price": {
      "title": "Priced after we\nsee the space.",
      "text": "Hardwood Flooring depends on the condition, layout, and finish you choose, so we quote it in writing after a free measurement."
    },
    "fit": {
      "title": "When hardwood\nflooring\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "You want a floor that adds long-term value to the property",
        "You plan to stay, sell, or rent at a higher price point",
        "The space is a living room, bedroom, dining room, or hallway",
        "You like the idea of refinishing instead of replacing in the future"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "The area stays wet, like a full bathroom or laundry room",
          "alternative": "tile-flooring"
        },
        {
          "text": "You need maximum scratch resistance on a tighter budget",
          "alternative": "luxury-vinyl-plank"
        }
      ]
    },
    "benefits": {
      "title": "Why clients choose\nhardwood flooring.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "spark",
          "title": "Timeless look",
          "text": "Natural grain and tone that suit classic and modern interiors."
        },
        {
          "icon": "layers",
          "title": "Can be refinished",
          "text": "Solid and many engineered floors can be sanded and refinished over the years."
        },
        {
          "icon": "building",
          "title": "Adds property value",
          "text": "A feature buyers and tenants actively look for."
        },
        {
          "icon": "level",
          "title": "Solid or engineered",
          "text": "Engineered options suit more subfloors and conditions."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every hardwood flooring job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Measurements and layout plan",
          "text": "Plank direction, starting line, and transitions planned before we start."
        },
        {
          "icon": "trash",
          "title": "Removal of the old floor",
          "text": "Taken out and hauled away when it’s part of your scope."
        },
        {
          "icon": "level",
          "title": "Subfloor check and prep",
          "text": "Flatness and condition addressed so the floor stays tight and quiet."
        },
        {
          "icon": "tools",
          "title": "Installation to manufacturer specs",
          "text": "Nail-down, glue-down, or floating, depending on the product."
        },
        {
          "icon": "camera-alt",
          "title": "Trim, transitions, and walkthrough",
          "text": "Clean finishing details, cleanup, and before-and-after photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your hardwood flooring project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "Solid or engineered hardwood: which one should I choose?",
        "a": "Solid hardwood can be refinished more times; engineered hardwood is more stable and works over more subfloor types. We recommend one based on your space and subfloor."
      },
      {
        "q": "Can you install hardwood in a basement?"
      },
      {
        "q": "How long does hardwood installation take?"
      },
      {
        "q": "Can I supply my own hardwood?"
      }
    ],
    "related": {
      "title": "Often paired with\nhardwood flooring.",
      "items": [
        {
          "slug": "sanding-refinishing",
          "text": "Restore worn, scratched, or dull hardwood without replacing it."
        },
        {
          "slug": "stairs-handrails",
          "text": "Stair and handrail installation or upgrades, from material selection to careful fitting and finishing."
        },
        {
          "slug": "luxury-vinyl-plank",
          "text": "The look of natural wood or stone with the practical performance busy spaces need."
        }
      ]
    },
    "final": {
      "title": "Ready to start\nyour hardwood\nflooring project?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "luxury-vinyl-plank",
    "eyebrow": "Flooring · NJ · NY · PA",
    "title": [
      {
        "text": "Luxury vinyl plank\ninstallation ",
        "accent": false
      },
      {
        "text": "built\nfor everyday life.",
        "accent": true
      }
    ],
    "lede": "The look of natural wood or stone with the practical performance busy spaces need. Installed with attention to layout, subfloor, and transitions, so it looks right and stays right.",
    "stats": [
      {
        "value": "Homes & rentals",
        "label": "Residential and multifamily"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "Fast",
        "label": "Turnover-friendly installs"
      }
    ],
    "overview": {
      "title": "The look of wood. The\npracticality of vinyl.",
      "lead": "Luxury vinyl plank is one of the most requested floors for a reason. It looks like real wood, it’s comfortable underfoot, and it handles kids, pets, and tenants better than most materials. Many products are water-resistant or waterproof, depending on the line you choose.",
      "body": "The difference between an LVP floor that lasts and one that separates is the installation. We check the subfloor for flatness, plan the layout so seams and ends look natural, leave the right expansion gaps, and finish with clean transitions between rooms."
    },
    "price": {
      "title": "Get your LVP\ninstallation price\nin 30 seconds.",
      "text": "Already have the material? Choose Installation Only and Individual, enter your square footage, and see your starting price right away. Commercial projects and supply & install get a written quote."
    },
    "fit": {
      "title": "When LVP\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "You want a wood look with less maintenance",
        "You have kids, pets, or high foot traffic",
        "You manage rentals or units that turn over often",
        "You need a practical floor for kitchens or basements (product-dependent)"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "You want a floor that can be sanded and refinished for decades",
          "alternative": "hardwood-flooring"
        },
        {
          "text": "The space needs a seamless, chemical-resistant surface like a garage",
          "alternative": "epoxy-flooring"
        }
      ]
    },
    "benefits": {
      "title": "Why clients\nchoose LVP.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "spark",
          "title": "Realistic finishes",
          "text": "Wood and stone looks in many tones and plank sizes."
        },
        {
          "icon": "layers",
          "title": "Practical performance",
          "text": "Many lines are water-resistant or waterproof (product-dependent)."
        },
        {
          "icon": "person",
          "title": "Comfortable and quiet",
          "text": "Softer and warmer underfoot than tile."
        },
        {
          "icon": "calendar",
          "title": "Turnover-friendly",
          "text": "A good fit for unit turnovers and quick refreshes."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every LVP job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Measurements and layout",
          "text": "Plank direction and seam pattern planned for a natural look."
        },
        {
          "icon": "trash",
          "title": "Removal of the old floor",
          "text": "Carpet, tile, or old vinyl removed when included."
        },
        {
          "icon": "level",
          "title": "Subfloor flattening",
          "text": "The most important step for click-lock floors."
        },
        {
          "icon": "tools",
          "title": "Installation to manufacturer specs",
          "text": "Expansion gaps, underlayment, and transitions done right."
        },
        {
          "icon": "camera-alt",
          "title": "Trim, cleanup, and walkthrough",
          "text": "Baseboard or quarter round, cleanup, and photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your LVP project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "Is LVP waterproof?",
        "a": "It depends on the product. Many LVP lines are water-resistant or waterproof at the surface. We confirm the product rating on your estimate."
      },
      {
        "q": "Can LVP go over my existing floor?"
      },
      {
        "q": "Is LVP good for rental units?"
      },
      {
        "q": "How long does LVP installation take?"
      }
    ],
    "related": {
      "title": "Often paired\nwith LVP.",
      "items": [
        {
          "slug": "hardwood-flooring",
          "text": "Solid and engineered hardwood installed on a properly prepared subfloor, with clean transitions and finished details."
        },
        {
          "slug": "tile-flooring",
          "text": "Ceramic and porcelain tile installed on a properly prepared base, with consistent spacing, aligned patterns, and detailed finishes."
        },
        {
          "slug": "commercial-flooring",
          "text": "Installation, replacement, and repair for offices, retail spaces, multifamily properties, and other commercial projects."
        }
      ]
    },
    "final": {
      "title": "Ready to start\nyour LVP project?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "tile-flooring",
    "eyebrow": "Flooring · NJ · NY · PA",
    "title": [
      {
        "text": "Tile floor\ninstallation ",
        "accent": false
      },
      {
        "text": "with\nprecise lines.",
        "accent": true
      }
    ],
    "lede": "Ceramic and porcelain tile installed on a properly prepared base, with consistent spacing, aligned patterns, and detailed finishes. A floor that looks sharp for years.",
    "stats": [
      {
        "value": "Ceramic & porcelain",
        "label": "Floors and entries"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "Patterns",
        "label": "Straight, offset, herringbone"
      }
    ],
    "overview": {
      "title": "Tile is only as good as\nwhat’s underneath it.",
      "lead": "Tile is one of the most durable and moisture-friendly floors you can choose. It’s ideal for bathrooms, kitchens, entries, and laundry rooms, and porcelain in particular stands up to heavy daily use.",
      "body": "Cracked tiles and loose grout usually come from a weak base or rushed layout. We start with the substrate, plan the layout so cuts are balanced and patterns line up, and finish with consistent grout lines and clean edges."
    },
    "price": {
      "title": "Get your tile flooring\ninstallation price\nin 30 seconds.",
      "text": "Already have the material? Choose Installation Only and Individual, enter your square footage, and see your starting price right away. Commercial projects and supply & install get a written quote."
    },
    "fit": {
      "title": "When tile flooring\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "The area gets wet: bathrooms, laundry rooms, entries",
        "You want a very durable, easy-to-clean surface",
        "You want large-format tile or a defined pattern",
        "You need a floor that pairs with a tile shower or backsplash"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "You want something warmer and softer underfoot",
          "alternative": "luxury-vinyl-plank"
        },
        {
          "text": "You’re remodeling the whole bathroom, not just the floor",
          "alternative": "bathroom-remodeling"
        }
      ]
    },
    "benefits": {
      "title": "Why clients choose\ntile flooring.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "layers",
          "title": "Moisture-friendly",
          "text": "A natural choice for wet and high-traffic areas."
        },
        {
          "icon": "spark",
          "title": "Design flexibility",
          "text": "Sizes, finishes, and patterns for any style."
        },
        {
          "icon": "level",
          "title": "Long-lasting",
          "text": "Porcelain stands up to heavy daily use."
        },
        {
          "icon": "tools",
          "title": "Easy maintenance",
          "text": "Simple to clean with the right grout and sealer."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every tile flooring job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Layout plan",
          "text": "Balanced cuts, centered patterns, and aligned lines."
        },
        {
          "icon": "trash",
          "title": "Removal of the old floor",
          "text": "Old tile, vinyl, or carpet removed when included."
        },
        {
          "icon": "level",
          "title": "Substrate preparation",
          "text": "A flat, solid base, the key to tile that doesn’t crack."
        },
        {
          "icon": "tools",
          "title": "Setting, spacing, and grout",
          "text": "Consistent joints and clean grout lines."
        },
        {
          "icon": "camera-alt",
          "title": "Edges, transitions, and walkthrough",
          "text": "Clean finishing details, cleanup, and photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your tile flooring project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "Ceramic or porcelain: what’s the difference?",
        "a": "Porcelain is denser and more resistant to moisture and wear. Ceramic is a great value for lighter-traffic areas. We help you choose based on the space."
      },
      {
        "q": "Can you install large-format tile?"
      },
      {
        "q": "Do you seal the grout?"
      },
      {
        "q": "How long before I can walk on new tile?"
      }
    ],
    "related": {
      "title": "Often paired\nwith tile flooring.",
      "items": [
        {
          "slug": "bathroom-remodeling",
          "text": "Tile, flooring, and coordinated finish work for a bathroom that’s comfortable, functional, and easy to keep clean."
        },
        {
          "slug": "luxury-vinyl-plank",
          "text": "The look of natural wood or stone with the practical performance busy spaces need."
        },
        {
          "slug": "room-remodeling",
          "text": "Interior improvements that may include flooring, surfaces, trim, and other finishes, coordinated under one defined scope."
        }
      ]
    },
    "final": {
      "title": "Ready to\nstart your tile\nflooring project?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "carpet-installation",
    "eyebrow": "Flooring · NJ · NY · PA",
    "title": [
      {
        "text": "Carpet installation\n",
        "accent": false
      },
      {
        "text": "professionally\nfitted.",
        "accent": true
      }
    ],
    "lede": "Comfortable, quiet floors fitted around your room dimensions, with smart seam placement, the right padding, and clean transitions. Residential and commercial.",
    "stats": [
      {
        "value": "Homes & offices",
        "label": "Residential and commercial"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "Seams",
        "label": "Planned for less visibility"
      }
    ],
    "overview": {
      "title": "Comfort you notice.\nSeams you don’t.",
      "lead": "Carpet makes a room warmer, quieter, and more comfortable, which is why it’s still a favorite for bedrooms, family rooms, and many offices. It’s also one of the most cost-effective ways to refresh a space.",
      "body": "A good carpet job is mostly planning: where the seams fall, which direction the pile runs, what padding goes underneath, and how it meets the floors around it. We plan all of that before cutting, so the result looks tailored, not patched."
    },
    "price": {
      "title": "Get your carpet\ninstallation price\nin 30 seconds.",
      "text": "Already have the material? Choose Installation Only and Individual, enter your square footage, and see your starting price right away. Commercial projects and supply & install get a written quote."
    },
    "fit": {
      "title": "When carpet\ninstallation\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "You want a warm, quiet, comfortable room",
        "The space is a bedroom, family room, or office",
        "You want a cost-effective refresh",
        "You need sound reduction between floors"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "The space gets wet or needs frequent spill cleanup",
          "alternative": "luxury-vinyl-plank"
        },
        {
          "text": "You want easy replacement of damaged sections in a commercial space",
          "alternative": "carpet-tile-installation"
        }
      ]
    },
    "benefits": {
      "title": "Why clients choose\ncarpet installation.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "person",
          "title": "Comfort underfoot",
          "text": "Soft, warm, and inviting."
        },
        {
          "icon": "layers",
          "title": "Sound reduction",
          "text": "Helps quiet rooms and floors above."
        },
        {
          "icon": "spark",
          "title": "Cost-effective",
          "text": "A strong refresh for the investment."
        },
        {
          "icon": "ruler",
          "title": "Tailored fit",
          "text": "Seams and transitions planned around the room."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every carpet installation job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Measurements and seam plan",
          "text": "Seams placed where they’re least visible."
        },
        {
          "icon": "trash",
          "title": "Removal of old carpet and pad",
          "text": "Hauled away when it’s part of your scope."
        },
        {
          "icon": "layers",
          "title": "Padding and tack strip",
          "text": "The right cushion for the carpet and the room."
        },
        {
          "icon": "tools",
          "title": "Stretching and fitting",
          "text": "Properly stretched to reduce wrinkles and ripples."
        },
        {
          "icon": "camera-alt",
          "title": "Transitions and walkthrough",
          "text": "Clean edges, cleanup, and photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your carpet installation project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "Is padding included?",
        "a": "Padding is listed on your estimate. We recommend the right type and thickness for the carpet and the space."
      },
      {
        "q": "Will there be seams?"
      },
      {
        "q": "Do you install carpet on stairs?"
      },
      {
        "q": "Do you move furniture?"
      }
    ],
    "related": {
      "title": "Often paired with\ncarpet installation.",
      "items": [
        {
          "slug": "carpet-tile-installation",
          "text": "Modular carpet tile for offices, multifamily properties, and commercial spaces."
        },
        {
          "slug": "stairs-handrails",
          "text": "Stair and handrail installation or upgrades, from material selection to careful fitting and finishing."
        },
        {
          "slug": "luxury-vinyl-plank",
          "text": "The look of natural wood or stone with the practical performance busy spaces need."
        }
      ]
    },
    "final": {
      "title": "Ready to start your carpet tile installation project?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "carpet-tile-installation",
    "eyebrow": "Flooring · NJ · NY · PA",
    "title": [
      {
        "text": "Carpet tile\ninstallation ",
        "accent": false
      },
      {
        "text": "for\nactive spaces.",
        "accent": true
      }
    ],
    "lede": "Modular carpet tile for offices, multifamily properties, and commercial spaces. Repeatable layouts, easy selective replacement, and careful alignment from wall to wall.",
    "stats": [
      {
        "value": "Offices & multifamily",
        "label": "Commercial environments"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "Replaceable",
        "label": "Tile by tile"
      }
    ],
    "overview": {
      "title": "Flooring that\nadapts to how the\nspace is used.",
      "lead": "Carpet tile gives commercial spaces the comfort and acoustics of carpet with a big practical advantage: when one area gets stained or worn, you replace a few tiles, not the whole room. It also opens up design options with patterns, borders, and wayfinding.",
      "body": "Commercial installs depend on alignment and planning. We set clean reference lines, follow the manufacturer’s installation method, and coordinate phasing so your team can keep working around the project."
    },
    "price": {
      "title": "Get your carpet tile\ninstallation price\nin 30 seconds.",
      "text": "Already have the material? Choose Installation Only and Individual, enter your square footage, and see your starting price right away. Commercial projects and supply & install get a written quote."
    },
    "fit": {
      "title": "When carpet\ntile installation\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "You manage an office, corridor, or common area",
        "You want to replace worn sections without redoing the room",
        "You need a design with patterns or zones",
        "You want acoustics and comfort in a workspace"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "It’s a bedroom or living room where broadloom feels better",
          "alternative": "carpet-installation"
        },
        {
          "text": "The area needs a hard, wipeable surface",
          "alternative": "commercial-flooring"
        }
      ]
    },
    "benefits": {
      "title": "Why clients\nchoose carpet\ntile installation.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "layers",
          "title": "Selective replacement",
          "text": "Swap damaged tiles instead of the whole floor."
        },
        {
          "icon": "spark",
          "title": "Design options",
          "text": "Patterns, borders, and zones for wayfinding."
        },
        {
          "icon": "person",
          "title": "Comfort and acoustics",
          "text": "Quieter, more comfortable workspaces."
        },
        {
          "icon": "calendar",
          "title": "Phased installation",
          "text": "Planned around how the space operates."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every carpet tile installation job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Layout and reference lines",
          "text": "Patterns and alignment planned before install."
        },
        {
          "icon": "trash",
          "title": "Removal of old flooring",
          "text": "Old carpet or tile removed when included."
        },
        {
          "icon": "level",
          "title": "Floor preparation",
          "text": "A clean, flat base for adhesive and tiles."
        },
        {
          "icon": "tools",
          "title": "Installation by method",
          "text": "Monolithic, quarter-turn, or ashlar, per the product."
        },
        {
          "icon": "camera-alt",
          "title": "Transitions and walkthrough",
          "text": "Clean edges, cleanup, and photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your carpet tile installation project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "Can you install carpet tile in an occupied office?",
        "a": "Yes. We plan phasing and access with your team to limit disruption."
      },
      {
        "q": "Do you keep spare tiles?"
      },
      {
        "q": "Which installation pattern should I choose?"
      },
      {
        "q": "Can carpet tile go over an existing floor?"
      }
    ],
    "related": {
      "title": "Often paired\nwith carpet\ntile installation.",
      "items": [
        {
          "slug": "commercial-flooring",
          "text": "Installation, replacement, and repair for offices, retail spaces, multifamily properties, and other commercial projects."
        },
        {
          "slug": "carpet-installation",
          "text": "Comfortable, quiet floors fitted around your room dimensions, with smart seam placement, the right padding, and clean transitions."
        },
        {
          "slug": "luxury-vinyl-plank",
          "text": "The look of natural wood or stone with the practical performance busy spaces need."
        }
      ]
    },
    "final": {
      "title": "Ready to start your carpet tile installation project?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "epoxy-flooring",
    "eyebrow": "Flooring · NJ · NY · PA",
    "title": [
      {
        "text": "Epoxy\nflooring ",
        "accent": false
      },
      {
        "text": "with a\npurposeful finish.",
        "accent": true
      }
    ],
    "lede": "Seamless epoxy systems for garages, basements, and suitable commercial and utility spaces. Planned around the condition of your concrete, because prep is what makes epoxy last.",
    "stats": [
      {
        "value": "Garages & utility",
        "label": "Residential and commercial"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "Seamless",
        "label": "Easy-to-clean finish"
      }
    ],
    "overview": {
      "title": "A seamless floor\nthat’s easy to live with.",
      "lead": "Epoxy turns bare concrete into a clean, seamless, easy-to-maintain surface. It’s a popular upgrade for garages, basements, workshops, and suitable commercial spaces, and it can be finished in solid colors or with decorative flakes.",
      "body": "Most epoxy failures come from skipped prep. We assess the concrete first, look for moisture and existing coatings, and prepare the surface before applying the selected system. Performance depends on the product and the conditions, and we explain both on your estimate."
    },
    "price": {
      "title": "Get your epoxy\nflooring installation\nprice in 30 seconds.",
      "text": "Already have the material? Choose Installation Only and Individual, enter your square footage, and see your starting price right away. Commercial projects and supply & install get a written quote."
    },
    "fit": {
      "title": "When epoxy flooring\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "You have a concrete garage, basement, or utility room",
        "You want a seamless, easy-to-clean surface",
        "You want a cleaner, finished look for a workspace",
        "You’re upgrading a suitable commercial or light-industrial area"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "You want a warm, wood-look floor for living spaces",
          "alternative": "luxury-vinyl-plank"
        },
        {
          "text": "The floor is wood, not concrete",
          "alternative": "hardwood-flooring"
        }
      ]
    },
    "benefits": {
      "title": "Why clients choose\nepoxy flooring.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "layers",
          "title": "Seamless surface",
          "text": "No joints where dirt can collect."
        },
        {
          "icon": "tools",
          "title": "Easy maintenance",
          "text": "Simple to sweep and mop."
        },
        {
          "icon": "spark",
          "title": "Finish options",
          "text": "Solid colors or decorative flakes."
        },
        {
          "icon": "level",
          "title": "Planned for the substrate",
          "text": "Prep chosen for your concrete’s condition."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every epoxy flooring job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Concrete assessment",
          "text": "Condition, moisture, cracks, and existing coatings checked."
        },
        {
          "icon": "trash",
          "title": "Surface preparation",
          "text": "Cleaning and profiling so the coating bonds."
        },
        {
          "icon": "level",
          "title": "Crack and repair work",
          "text": "Repairs addressed before coating, when included."
        },
        {
          "icon": "tools",
          "title": "Coating application",
          "text": "The selected system applied in the right sequence."
        },
        {
          "icon": "camera-alt",
          "title": "Cure time and walkthrough",
          "text": "Clear return-to-use guidance, cleanup, and photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your epoxy flooring project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "How long does epoxy last?",
        "a": "It depends on the product, the prep, and how the space is used. We explain what to expect for the system we recommend."
      },
      {
        "q": "Can epoxy go over a cracked or stained floor?"
      },
      {
        "q": "How long before I can use the floor?"
      },
      {
        "q": "Is epoxy slippery?"
      }
    ],
    "related": {
      "title": "Often paired with\nepoxy flooring.",
      "items": [
        {
          "slug": "commercial-flooring",
          "text": "Installation, replacement, and repair for offices, retail spaces, multifamily properties, and other commercial projects."
        },
        {
          "slug": "tile-flooring",
          "text": "Ceramic and porcelain tile installed on a properly prepared base, with consistent spacing, aligned patterns, and detailed finishes."
        },
        {
          "slug": "room-remodeling",
          "text": "Interior improvements that may include flooring, surfaces, trim, and other finishes, coordinated under one defined scope."
        }
      ]
    },
    "final": {
      "title": "Ready to start\nyour epoxy\nflooring project?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "commercial-flooring",
    "eyebrow": "Flooring · NJ · NY · PA",
    "title": [
      {
        "text": "Commercial\nflooring installation\n",
        "accent": false
      },
      {
        "text": "that keeps\nbusiness moving.",
        "accent": true
      }
    ],
    "lede": "Installation, replacement, and repair for offices, retail spaces, multifamily properties, and other commercial projects. Clear scopes, practical scheduling, and fewer avoidable disruptions.",
    "stats": [
      {
        "value": "Offices · retail · multifamily",
        "label": "Property types"
      },
      {
        "value": "Written",
        "label": "Scope with inclusions"
      },
      {
        "value": "1",
        "label": "Named point of contact"
      }
    ],
    "overview": {
      "title": "The right floor for\nthe space, on a\nschedule that works.",
      "lead": "Commercial floors take more traffic and have less room for downtime. We help you choose materials that fit the use, from carpet tile and LVP to VCT and sheet vinyl, and we plan the installation around how your property operates.",
      "body": "Every commercial project comes with a written scope that lists inclusions and exclusions, material and labor itemized, and a named point of contact. For property managers and general contractors, that means fewer surprises and a clean handoff."
    },
    "price": {
      "title": "Tell us about your\ncommercial project.",
      "text": "Commercial installations are quoted per project. Send us the property type, the size, and your timeline, and we’ll reply with a written scope and price."
    },
    "fit": {
      "title": "When commercial\nflooring\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "You manage offices, retail, or multifamily properties",
        "You need phased work around tenants or operations",
        "You’re a GC looking for a flooring partner",
        "You need repeatable results across many units"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "It’s a single room in your home",
          "alternative": "luxury-vinyl-plank"
        },
        {
          "text": "You only need a garage or utility coating",
          "alternative": "epoxy-flooring"
        }
      ]
    },
    "benefits": {
      "title": "Why clients choose\ncommercial flooring.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "document",
          "title": "Clear written scopes",
          "text": "Inclusions, exclusions, material, and labor."
        },
        {
          "icon": "calendar",
          "title": "Practical scheduling",
          "text": "Phasing and access planned with your team."
        },
        {
          "icon": "building",
          "title": "Commercial materials",
          "text": "Carpet tile, LVP, VCT, sheet vinyl, and more."
        },
        {
          "icon": "person",
          "title": "One point of contact",
          "text": "Updates for your site lead or property manager."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every commercial flooring job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Site walk and plan review",
          "text": "Space, plans, access, and constraints reviewed."
        },
        {
          "icon": "document",
          "title": "Written scope and estimate",
          "text": "Material and labor itemized."
        },
        {
          "icon": "calendar",
          "title": "Phasing plan",
          "text": "Work sequenced around operations."
        },
        {
          "icon": "tools",
          "title": "Installation and repair",
          "text": "To manufacturer specs, area by area."
        },
        {
          "icon": "camera-alt",
          "title": "Punch list and walkthrough",
          "text": "Final walkthrough and documentation."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your commercial flooring project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "Which flooring materials do you install in commercial spaces?",
        "a": "Carpet tile, LVP and LVT, VCT, sheet vinyl, tile, and epoxy for suitable areas. We recommend based on traffic and use."
      },
      {
        "q": "Can you work after hours or in phases?"
      },
      {
        "q": "Do you work with general contractors?"
      },
      {
        "q": "Do you handle multifamily unit turnovers?"
      }
    ],
    "related": {
      "title": "Often paired with\ncommercial flooring.",
      "items": [
        {
          "slug": "carpet-tile-installation",
          "text": "Modular carpet tile for offices, multifamily properties, and commercial spaces."
        },
        {
          "slug": "luxury-vinyl-plank",
          "text": "The look of natural wood or stone with the practical performance busy spaces need."
        },
        {
          "slug": "epoxy-flooring",
          "text": "Seamless epoxy systems for garages, basements, and suitable commercial and utility spaces."
        }
      ]
    },
    "final": {
      "title": "Ready to start\nyour commercial\nflooring project?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "stairs-handrails",
    "eyebrow": "Renovation · NJ · NY · PA",
    "title": [
      {
        "text": "Stairs and\nhandrails ",
        "accent": false
      },
      {
        "text": "crafted\nfor every step.",
        "accent": true
      }
    ],
    "lede": "Stair and handrail installation or upgrades, from material selection to careful fitting and finishing. The staircase is the centerpiece of a home, so the details matter.",
    "stats": [
      {
        "value": "Treads & risers",
        "label": "Wood and matching finishes"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "Cohesive",
        "label": "Matched to your floors"
      }
    ],
    "overview": {
      "title": "The staircase is where\neveryone looks.",
      "lead": "Carpeted or worn stairs can make a whole home feel dated. Replacing treads and risers, or upgrading handrails and balusters, is one of the most visible improvements you can make, especially when it matches new floors.",
      "body": "Stairs are precision work: every tread has to fit, every nosing has to align, and the handrail has to feel solid. Applicable safety and code requirements are assessed on each project before work begins."
    },
    "price": {
      "title": "Get your stairs &\nhandrails installation\nprice in 30 seconds.",
      "text": "Already have the material? Choose Installation Only and Individual, enter your square footage, and see your starting price right away. Commercial projects and supply & install get a written quote."
    },
    "fit": {
      "title": "When stairs\n& handrails\nmake sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "You’re installing new floors and want stairs to match",
        "Your stairs are carpeted and you want wood",
        "Your handrail or balusters look dated or feel loose",
        "You want a stronger first impression at the entry"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "You only want to refresh the existing wood finish",
          "alternative": "sanding-refinishing"
        },
        {
          "text": "You prefer carpet on the stairs",
          "alternative": "carpet-installation"
        }
      ]
    },
    "benefits": {
      "title": "Why clients choose\nstairs & handrails.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "spark",
          "title": "A focal point",
          "text": "The upgrade guests notice first."
        },
        {
          "icon": "layers",
          "title": "Matched finishes",
          "text": "Treads and nosings that match your floors."
        },
        {
          "icon": "tools",
          "title": "Careful fitting",
          "text": "Each tread measured and fitted."
        },
        {
          "icon": "building",
          "title": "Adds value",
          "text": "A visible improvement buyers notice."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every stairs & handrails job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Measurements and design",
          "text": "Each step measured; materials and style chosen."
        },
        {
          "icon": "trash",
          "title": "Removal of old covering",
          "text": "Carpet or worn treads removed when included."
        },
        {
          "icon": "tools",
          "title": "Treads, risers, and nosings",
          "text": "Fitted and secured for a clean, quiet result."
        },
        {
          "icon": "level",
          "title": "Handrail and balusters",
          "text": "Installed or upgraded per the agreed scope."
        },
        {
          "icon": "camera-alt",
          "title": "Finishing and walkthrough",
          "text": "Stain or finish, cleanup, and photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your stairs & handrails project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "Can you replace carpeted stairs with wood?",
        "a": "Yes. We remove the carpet, assess the stair structure, and install new treads and risers that match your floors."
      },
      {
        "q": "Can you match my existing floor color?"
      },
      {
        "q": "Do you install new handrails and balusters?"
      },
      {
        "q": "How long does a staircase project take?"
      }
    ],
    "related": {
      "title": "Often paired with\nstairs & handrails.",
      "items": [
        {
          "slug": "hardwood-flooring",
          "text": "Solid and engineered hardwood installed on a properly prepared subfloor, with clean transitions and finished details."
        },
        {
          "slug": "sanding-refinishing",
          "text": "Restore worn, scratched, or dull hardwood without replacing it."
        },
        {
          "slug": "room-remodeling",
          "text": "Interior improvements that may include flooring, surfaces, trim, and other finishes, coordinated under one defined scope."
        }
      ]
    },
    "final": {
      "title": "Ready to start\nyour stairs &\nhandrails project?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "sanding-refinishing",
    "eyebrow": "Renovation · NJ · NY · PA",
    "title": [
      {
        "text": "Hardwood\nsanding and\nrefinishing ",
        "accent": false
      },
      {
        "text": "like\nnew again.",
        "accent": true
      }
    ],
    "lede": "Restore worn, scratched, or dull hardwood without replacing it. We sand, refresh, and refinish suitable floors to bring back their beauty and extend their life.",
    "stats": [
      {
        "value": "Restore",
        "label": "Instead of replacing"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "Color",
        "label": "Change the tone if you want"
      }
    ],
    "overview": {
      "title": "Your floors may only\nneed a second life.",
      "lead": "Many hardwood floors that look worn out are still perfectly sound underneath. Sanding removes scratches, stains, and old finish, and a new finish brings back the grain, or changes the color completely, for a fraction of the cost of new floors.",
      "body": "Not every floor can be sanded the same way. Wood type, board thickness, and condition decide the approach, so we assess the floor first and tell you honestly whether refinishing or replacement makes more sense."
    },
    "price": {
      "title": "Priced after we\nsee the space.",
      "text": "Sanding & Refinishing depends on the condition, layout, and finish you choose, so we quote it in writing after a free measurement."
    },
    "fit": {
      "title": "When sanding\n& refinishing\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "Your hardwood is scratched, dull, or discolored",
        "You want a new color without replacing the floor",
        "You’re preparing a home or unit to sell or rent",
        "The boards are still structurally sound"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "Boards are badly damaged, cupped, or water-soaked",
          "alternative": "hardwood-flooring"
        },
        {
          "text": "The floor is laminate or vinyl, which can’t be sanded",
          "alternative": "luxury-vinyl-plank"
        }
      ]
    },
    "benefits": {
      "title": "Why clients\nchoose sanding\n& refinishing.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "spark",
          "title": "Like-new look",
          "text": "Scratches and wear removed."
        },
        {
          "icon": "layers",
          "title": "Change the color",
          "text": "Lighter, darker, or natural tones."
        },
        {
          "icon": "building",
          "title": "Lower cost than replacing",
          "text": "Keep the floor you already have."
        },
        {
          "icon": "level",
          "title": "Extends floor life",
          "text": "A fresh protective finish."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every sanding & refinishing job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Floor assessment",
          "text": "Wood type, thickness, and condition checked."
        },
        {
          "icon": "tools",
          "title": "Sanding",
          "text": "Old finish and surface wear removed."
        },
        {
          "icon": "level",
          "title": "Minor repairs",
          "text": "Small repairs and board replacements when included."
        },
        {
          "icon": "spark",
          "title": "Stain and finish",
          "text": "Color sample approved, then finish coats applied."
        },
        {
          "icon": "camera-alt",
          "title": "Cure guidance and walkthrough",
          "text": "Return-to-use guidance, cleanup, and photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your sanding & refinishing project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "How many times can a hardwood floor be refinished?",
        "a": "It depends on the wood and the wear layer. Solid hardwood can usually be refinished several times; engineered floors depend on the top layer."
      },
      {
        "q": "Can you change the color of my floors?"
      },
      {
        "q": "How long before I can walk on refinished floors?"
      },
      {
        "q": "Can engineered hardwood be refinished?"
      }
    ],
    "related": {
      "title": "Often paired\nwith sanding\n& refinishing.",
      "items": [
        {
          "slug": "hardwood-flooring",
          "text": "Solid and engineered hardwood installed on a properly prepared subfloor, with clean transitions and finished details."
        },
        {
          "slug": "stairs-handrails",
          "text": "Stair and handrail installation or upgrades, from material selection to careful fitting and finishing."
        },
        {
          "slug": "room-remodeling",
          "text": "Interior improvements that may include flooring, surfaces, trim, and other finishes, coordinated under one defined scope."
        }
      ]
    },
    "final": {
      "title": "Ready to start\nyour sanding\n& refinishing\nproject?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "room-remodeling",
    "eyebrow": "Renovation · NJ · NY · PA",
    "title": [
      {
        "text": "Room remodeling\n",
        "accent": false
      },
      {
        "text": "for the spaces you\nuse every day.",
        "accent": true
      }
    ],
    "lede": "Interior improvements that may include flooring, surfaces, trim, and other finishes, coordinated under one defined scope. One team, one estimate, one point of contact.",
    "stats": [
      {
        "value": "Floors · trim · finishes",
        "label": "Coordinated scope"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "1",
        "label": "Point of contact"
      }
    ],
    "overview": {
      "title": "A finished room,\nnot just a new floor.",
      "lead": "Sometimes a new floor is the start, not the whole project. Room remodeling brings the floor, trim, surfaces, and finishing details together, so the space feels complete and works better for how you use it.",
      "body": "Every remodel starts with a defined scope: what’s included, what isn’t, materials, and dates, all in writing. Work is limited to the capabilities confirmed for your project, so expectations are clear from day one."
    },
    "price": {
      "title": "Priced after we\nsee the space.",
      "text": "Room Remodeling depends on the condition, layout, and finish you choose, so we quote it in writing after a free measurement."
    },
    "fit": {
      "title": "When room\nremodeling\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "You want to refresh a living room, bedroom, or basement",
        "You’re updating floors and want trim and finishes to match",
        "You’re preparing a property to sell or rent",
        "You want one team instead of coordinating several"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "You only need the floor replaced",
          "alternative": "luxury-vinyl-plank"
        },
        {
          "text": "The room is a bathroom",
          "alternative": "bathroom-remodeling"
        }
      ]
    },
    "benefits": {
      "title": "Why clients choose\nroom remodeling.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "layers",
          "title": "Coordinated finishes",
          "text": "Floors, trim, and surfaces that work together."
        },
        {
          "icon": "document",
          "title": "One written scope",
          "text": "Clear inclusions and exclusions."
        },
        {
          "icon": "person",
          "title": "One point of contact",
          "text": "No juggling multiple contractors."
        },
        {
          "icon": "building",
          "title": "Adds value",
          "text": "A finished room buyers and tenants notice."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every room remodeling job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Walkthrough and scope",
          "text": "Goals, budget, and priorities defined."
        },
        {
          "icon": "trash",
          "title": "Demolition and removal",
          "text": "When it’s part of the scope."
        },
        {
          "icon": "tools",
          "title": "Flooring and surfaces",
          "text": "Installed to manufacturer specs."
        },
        {
          "icon": "level",
          "title": "Trim and finishing details",
          "text": "Baseboards, transitions, and finish work."
        },
        {
          "icon": "camera-alt",
          "title": "Final walkthrough",
          "text": "Punch list, cleanup, and photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your room remodeling project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "What can a room remodel include?",
        "a": "It may include flooring, surfaces, trim, and other finishes, depending on the defined scope and confirmed capabilities for your project."
      },
      {
        "q": "Do you handle permits?"
      },
      {
        "q": "Can I live in the house during the remodel?"
      },
      {
        "q": "How long does a room remodel take?"
      }
    ],
    "related": {
      "title": "Often paired with\nroom remodeling.",
      "items": [
        {
          "slug": "bathroom-remodeling",
          "text": "Tile, flooring, and coordinated finish work for a bathroom that’s comfortable, functional, and easy to keep clean."
        },
        {
          "slug": "hardwood-flooring",
          "text": "Solid and engineered hardwood installed on a properly prepared subfloor, with clean transitions and finished details."
        },
        {
          "slug": "stairs-handrails",
          "text": "Stair and handrail installation or upgrades, from material selection to careful fitting and finishing."
        }
      ]
    },
    "final": {
      "title": "Ready to start\nyour room\nremodeling\nproject?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  },
  {
    "slug": "bathroom-remodeling",
    "eyebrow": "Renovation · NJ · NY · PA",
    "title": [
      {
        "text": "Bathroom remodeling ",
        "accent": false
      },
      {
        "text": "carefully executed.",
        "accent": true
      }
    ],
    "lede": "Tile, flooring, and coordinated finish work for a bathroom that’s comfortable, functional, and easy to keep clean. Clear scope, careful details, and a finish you’ll enjoy every day.",
    "stats": [
      {
        "value": "Tile · floors · finishes",
        "label": "Coordinated scope"
      },
      {
        "value": "Free",
        "label": "Written estimate"
      },
      {
        "value": "Detail",
        "label": "Clean lines and edges"
      }
    ],
    "overview": {
      "title": "The room you use\nevery morning\ndeserves the details.",
      "lead": "A bathroom remodel is one of the upgrades homeowners feel most, and one buyers notice first. New tile, a new floor, and coordinated finishes can make a dated bathroom feel clean, bright, and new.",
      "body": "Bathrooms are about water and precision. We focus on proper preparation, consistent tile work, and clean edges. Project scopes are subject to applicable permits, qualified trades, and confirmed service availability, all defined before work starts."
    },
    "price": {
      "title": "Priced after we\nsee the space.",
      "text": "Bathroom Remodeling depends on the condition, layout, and finish you choose, so we quote it in writing after a free measurement."
    },
    "fit": {
      "title": "When bathroom\nremodeling\nmakes sense.",
      "intro": "We’d rather recommend the right solution than sell you the wrong one. Here’s how to tell.",
      "yesTitle": "You’ll love it when…",
      "yes": [
        "Your bathroom tile or floor looks dated or damaged",
        "You want a cleaner, easier-to-maintain bathroom",
        "You’re preparing a home or unit to sell or rent",
        "You want tile, floor, and finishes coordinated by one team"
      ],
      "noTitle": "Maybe not if…",
      "no": [
        {
          "text": "You only need a new bathroom floor",
          "alternative": "tile-flooring"
        },
        {
          "text": "The project is another room in the house",
          "alternative": "room-remodeling"
        }
      ]
    },
    "benefits": {
      "title": "Why clients\nchoose bathroom\nremodeling.",
      "intro": "What you get from the material, and from installing it the right way.",
      "items": [
        {
          "icon": "layers",
          "title": "Moisture-ready surfaces",
          "text": "Tile and floors chosen for wet areas."
        },
        {
          "icon": "spark",
          "title": "A fresh, modern look",
          "text": "Coordinated tile and finishes."
        },
        {
          "icon": "building",
          "title": "High return",
          "text": "One of the upgrades buyers notice most."
        },
        {
          "icon": "tools",
          "title": "Careful detail work",
          "text": "Clean grout lines, edges, and transitions."
        }
      ]
    },
    "included": {
      "title": "Everything your\nproject needs.",
      "text": "Every bathroom remodeling job follows the same standard, listed on your written estimate before we start.",
      "items": [
        {
          "icon": "ruler",
          "title": "Design and scope",
          "text": "Tile, layout, and finishes defined in writing."
        },
        {
          "icon": "trash",
          "title": "Demolition and removal",
          "text": "Old tile and flooring removed when included."
        },
        {
          "icon": "level",
          "title": "Surface preparation",
          "text": "A proper base for floors and walls."
        },
        {
          "icon": "tools",
          "title": "Tile and flooring installation",
          "text": "Consistent spacing and aligned patterns."
        },
        {
          "icon": "camera-alt",
          "title": "Finishing and walkthrough",
          "text": "Trim, cleanup, and before-and-after photos."
        }
      ]
    },
    "stepsIntro": "Four steps from first visit to final walkthrough.",
    "steps": [
      {
        "title": "Assess",
        "text": "We visit, measure, and check the existing floor and subfloor before recommending your bathroom remodeling project."
      },
      {
        "title": "Define",
        "text": "A written estimate with scope, materials, prep, and estimated dates. Material and labor itemized."
      },
      {
        "title": "Install",
        "text": "Prep and installation to manufacturer specs, with updates when something needs your attention."
      },
      {
        "title": "Verify",
        "text": "Inspection, cleanup, before-and-after photos, and a final walkthrough with you."
      }
    ],
    "faq": [
      {
        "q": "What does a bathroom remodel include?",
        "a": "Scopes may include tile, flooring, and coordinated finish work. Everything is defined in writing before work starts."
      },
      {
        "q": "Do you handle plumbing and electrical?"
      },
      {
        "q": "How long does a bathroom remodel take?"
      },
      {
        "q": "Can you just retile the shower or the floor?"
      }
    ],
    "related": {
      "title": "Often paired\nwith bathroom\nremodeling.",
      "items": [
        {
          "slug": "tile-flooring",
          "text": "Ceramic and porcelain tile installed on a properly prepared base, with consistent spacing, aligned patterns, and detailed finishes."
        },
        {
          "slug": "room-remodeling",
          "text": "Interior improvements that may include flooring, surfaces, trim, and other finishes, coordinated under one defined scope."
        },
        {
          "slug": "luxury-vinyl-plank",
          "text": "The look of natural wood or stone with the practical performance busy spaces need."
        }
      ]
    },
    "final": {
      "title": "Ready to start\nyour bathroom\nremodeling\nproject?",
      "text": "Send us the space, a few photos, and your timeline. We’ll come back with a clear, written estimate."
    }
  }
];

export function getServicePage(slug: string) {
  return servicePages.find((p) => p.slug === slug);
}
