# CallTheDriver — Phase 1 (Marketing site + lead capture)

Instant cab / driver booking platform for Hyderabad. Built by
[Vision Thoughts](https://visionthoughts.in).

This repository is **Phase 1 only**: an SEO-optimised marketing site with a UI shell for booking.
There is no driver matching, live tracking, payment gateway, database or authentication yet — those
land in Phase 2.

---

## Stack

| Concern     | Choice                                                      |
| ----------- | ----------------------------------------------------------- |
| Framework   | Next.js 14 (App Router), React 18                           |
| Language    | TypeScript (strict)                                         |
| Styling     | Tailwind CSS 3                                              |
| SEO         | Native Next.js Metadata API + JSON-LD structured data       |
| Content     | MDX files on disk (`content/blog/`) read via `gray-matter`  |
| Forms       | [Web3Forms](https://web3forms.com) — no backend required    |
| Hosting     | Vercel (zero config)                                        |

Every indexable page is statically generated (SSG). The only dynamic route is
`/opengraph-image`, which renders the social share card.

---

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

### Scripts

| Command             | Does                                        |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Dev server on port 3000                     |
| `npm run build`     | Production build                            |
| `npm run start`     | Serve the production build                  |
| `npm run lint`      | ESLint (`next/core-web-vitals`)             |
| `npm run typecheck` | `tsc --noEmit`                              |

---

## Environment variables

All of these are `NEXT_PUBLIC_*` because they are rendered into the page. The Web3Forms access key
is a form target, not a secret.

| Variable                            | Purpose                                                  |
| ----------------------------------- | -------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`              | Canonical origin — drives canonicals, sitemap, OG URLs.   |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`  | Web3Forms key. **Forms fail loudly until this is set.**   |
| `NEXT_PUBLIC_CONTACT_PHONE`         | Phone shown in header, footer, CTAs and `LocalBusiness`.  |
| `NEXT_PUBLIC_CONTACT_EMAIL`         | Email shown in footer, contact page and legal pages.      |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`       | Optional — reserved for a WhatsApp CTA.                   |

Add the same variables in **Vercel → Project → Settings → Environment Variables** before deploying.

---

## Project structure

```
app/
  layout.tsx              Root layout: header, footer, sticky mobile CTA, global JSON-LD
  page.tsx                Home
  sitemap.ts              Auto-generated sitemap.xml (static + services + locations + posts)
  robots.ts               Auto-generated robots.txt
  opengraph-image.tsx     1200×630 social card, generated from code
  how-it-works/           Static page
  services/               Hub + [slug] → instant-ride | outstation | hourly-monthly
  pricing/  book/  drivers/  about/  contact/  faq/
  privacy-policy/  terms/  refund-policy/
  locations/              Hub + [city] → kukatpally | gachibowli | hitech-city
  blog/                   Index + [slug] rendered from MDX

components/
  layout/     Header, Footer, MobileCtaBar, Logo
  ui/         Container, Section, SectionHeading, CtaButton, Badge, Accordion,
              Breadcrumbs, Icon
  cards/      ServiceCard, StepCard, PricingCard, TestimonialCard
  sections/   Hero, ServicesGrid, HowItWorks, TrustSignals, Testimonials,
              ServiceAreas, FaqSection, CtaBanner, PageHero
  forms/      ContactForm, DriverSignupForm, BookingForm, Fields, useWeb3Form
  templates/  LocationPageTemplate, LegalPage
  seo/        JsonLd
  blog/       MdxContent (MDX → styled HTML)

lib/
  site.ts        Brand, contact details, stats — single source of truth
  seo.ts         buildMetadata() — canonical + OG + Twitter in one call
  schema.ts      JSON-LD builders (Organization, LocalBusiness, Service, FAQ, Breadcrumb, Article)
  services.ts    The three services, as data
  locations.ts   Locality landing page data
  pricing.ts     Rate card
  faqs.ts        Grouped FAQs (also feeds FAQPage schema)
  navigation.ts  Header + footer nav, derived from the data files
  blog.ts        Reads content/blog/*.mdx

content/blog/    Post source (.mdx + frontmatter)
```

---

## Common tasks

### Add a new locality landing page

Append an entry to `lib/locations.ts`. That is the whole job — the route, metadata, sitemap entry,
footer link and internal links all derive from it.

```ts
{
  slug: 'banjara-hills',
  name: 'Banjara Hills',
  district: 'Central Hyderabad',
  intro: '…',
  neighbourhoods: ['Road No. 1', '…'],
  popularRoutes: [{ from: '…', to: '…', note: '…' }],
  localAngle: '…',
  avgArrival: '10 min',
  driversNearby: '150+',
}
```

### Add a blog post

Drop a `.mdx` file into `content/blog/`. No code changes:

```mdx
---
title: 'Post title'
description: 'Meta description, 140–160 characters.'
publishedAt: '2026-09-01'
author: 'CallTheDriver Team'
category: 'Route guides'
readingTime: '5 min read'
# draft: true   ← hides the post everywhere
---

Body content. Markdown plus the `<CallToAction label="…" href="…" />` component.
```

### Change contact details or brand copy

Edit `.env.local` for phone/email, and `lib/site.ts` for everything else (stats, address, social
links, support hours).

### Add a service

Append to `lib/services.ts`. The services hub, nav dropdown, `/services/[slug]` page, sitemap and
booking form pick it up automatically. Add a matching plan in `lib/pricing.ts`.

---

## SEO notes

- Per-page `title`, `description`, canonical, Open Graph and Twitter tags via `buildMetadata()`.
- `Organization`, `WebSite` and `LocalBusiness`/`TaxiService` JSON-LD on every page (root layout).
- `Service` schema on each service and locality page; `FAQPage` on `/faq`, service pages and
  locality pages; `BreadcrumbList` wherever breadcrumbs render; `BlogPosting` on posts.
- One `<h1>` per page, ordered headings below it, alt text or `aria-hidden` on every graphic.
- FAQ accordions use native `<details>` — answers are in the HTML with no JavaScript.
- `sitemap.xml` and `robots.txt` are generated at build time from the same data files.

Set `NEXT_PUBLIC_SITE_URL` to the real domain before the first production deploy, otherwise
canonicals and the sitemap point at `https://callthedriver.in`.

---

## Deploying to Vercel

1. Push the repo to GitHub.
2. Import it in Vercel — the Next.js preset is detected automatically.
3. Add the environment variables listed above (Production + Preview).
4. Deploy. No `vercel.json` is required.

---

## Before launch

- [ ] Replace placeholder stats in `lib/site.ts` with real numbers.
- [ ] Replace placeholder testimonials in `components/sections/Testimonials.tsx` with attributed reviews.
- [ ] Confirm the rate card in `lib/pricing.ts` against actual pricing.
- [ ] Have a lawyer review `/privacy-policy`, `/terms` and `/refund-policy` — those are drafts.
- [ ] Point `NEXT_PUBLIC_SITE_URL` at the production domain.
- [ ] Submit `sitemap.xml` in Google Search Console.

## Not in this phase

Real-time driver matching, live tracking, payments, accounts, ratings and any database. The booking
form at `/book` collects the request and emails it through Web3Forms — Phase 2 replaces that with
the booking engine.
