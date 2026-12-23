# The Mullings Team — Website

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Framer Motion

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

Deploys to Vercel with no extra configuration. Copy `.env.example` to `.env.local` (and to the host's environment settings).

## Before launch

Everything to fill in lives in two files and is marked `TODO`.

| What | Where |
| --- | --- |
| Phone, email, office address, social links | `src/lib/site.ts` |
| Brokerage name / license disclosure (shown in footer) | `src/lib/site.ts` → `brokerageDisclosure` |
| Production domain | `NEXT_PUBLIC_SITE_URL` |
| Real listings (the grid currently shows asset classes, not listings) | `src/lib/content.ts` → `properties` |
| Community profiles and market figures (update as new monthly data is published) | `src/lib/communities.ts` |
| Address-level property estimates | `RENTCAST_API_KEY` |
| Client testimonials (section switches over automatically) | `src/lib/content.ts` → `testimonials` |
| Principal portrait | `public/team/marc-mullings.jpg` (path set in `src/lib/site.ts`) |
| Photography for services | `src/lib/content.ts` → `services[].image` |
| Inquiry email delivery | `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL` |
| Privacy and Terms text (template; needs legal review) | `src/app/privacy`, `src/app/terms` |

Empty contact fields are hidden on the site and left out of the structured data, so nothing invented is ever published.

## Imagery

Stock photographs are served from Unsplash (see `photo()` in `src/lib/content.ts`) and credited in the footer. Swap any of them for your own by changing its `image` value.

Put photographs in `public/` and reference them by path (for example `image: "/properties/main-st.jpg"`). They render through `next/image`. Where no photograph is set, the site draws a brand illustration (`src/components/ArchitecturalArt.tsx`) in the logo's navy-and-gold vocabulary.

## Brand assets

Derived from the supplied logo file:

- `public/brand/logo-full.png` — full lockup, transparent background (hero, footer)
- `public/brand/logo-mark.png` — skyline mark (header)
- `src/app/icon.png`, `src/app/apple-icon.png` — favicon from the skyline mark
- `src/app/opengraph-image.png` — social share image

The logo is designed for light backgrounds; it is only placed on the off-white surfaces.

## Structure

```
src/app            routes, metadata, sitemap, robots, /api/inquiry
src/components     page sections and shared UI
src/lib/site.ts    brand + contact configuration
src/lib/content.ts services, properties, differentiators, testimonials
```

Design tokens (navy, gold, type, easing) are defined in `src/app/globals.css` under `@theme`.
