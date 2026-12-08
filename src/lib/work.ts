/**
 * Real job-site photos shown on /our-work, grouped by project (newest first).
 * Files live in public/img/work/<slug>-<n>.webp; the first photo is the card cover.
 * Titles and summaries are copy: see ourWork.projects in src/content/pages.ts (same order).
 */
export const workCategories = ["hardwood", "lvp", "carpet", "commercial", "remodeling"] as const;
export type WorkCategory = (typeof workCategories)[number];

export const workProjects: { slug: string; category: WorkCategory; photos: number }[] = [
  { slug: "commercial-unit", category: "commercial", photos: 7 },
  { slug: "bedroom-plank", category: "hardwood", photos: 3 },
  { slug: "kitchen-lvp", category: "lvp", photos: 4 },
  { slug: "bedroom-carpet", category: "carpet", photos: 5 },
  { slug: "stairs", category: "lvp", photos: 2 },
  { slug: "living-room", category: "lvp", photos: 4 },
  { slug: "carpet-replacement", category: "carpet", photos: 3 },
  { slug: "bathroom", category: "lvp", photos: 2 },
  { slug: "gray-plank", category: "lvp", photos: 5 },
  { slug: "hardwood-room", category: "hardwood", photos: 4 },
  { slug: "remodel", category: "remodeling", photos: 2 },
];

export const workPhoto = (slug: string, n: number) => `/img/work/${slug}-${n}.webp`;
