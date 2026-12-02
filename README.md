# Craftark — YHWH TRUERISE website

Marketing site for YHWH TRUERISE, a flooring installation and remodeling company serving New Jersey, New York, and Pennsylvania. Built from the Craftark Figma design.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (design tokens in `src/app/globals.css`)
- GSAP (ScrollTrigger, SplitText) and Lenis for animation and smooth scrolling

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Do not run `npm run build` while the dev server is running in the same folder; it can leave the dev server serving stale CSS. Stop it first.

## Structure

| Path | What it holds |
| --- | --- |
| `src/app/` | Routes: home, `/services`, `/services/[slug]` (11 service pages), `/supply-install`, `/commercial`, `/process`, `/about`, sitemap, robots |
| `src/components/home/` | Home page sections |
| `src/components/service/` | Service detail page sections |
| `src/components/motion/` | Animations, preloader, cursor, smooth scrolling |
| `src/lib/site.ts` | Contact details, navigation, site URL |
| `src/lib/services.ts` | Service catalog (cards) |
| `src/lib/service-pages.ts` | Content of each service detail page |
| `public/img/` | Optimized WebP photos |

## Before launch

- Replace placeholder contact details in `src/lib/site.ts` (phone, email).
- Replace placeholder reviews, project videos, and the featured commercial project.
- Add answers for FAQ questions that have none (marked in the code).
- Connect the estimate form (`src/components/home/EstimateRequest.tsx`) to an email service or backend; it is visual only.
- Set `NEXT_PUBLIC_SITE_URL` to the production domain.
