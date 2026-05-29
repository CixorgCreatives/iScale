# iScale — AI Content & Performance Marketing Website

Production-ready marketing website for **iScale**, an AI content and performance marketing agency for DTC beauty brands.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion (parallax, scroll-triggered fades, hero entrance) |
| Smooth scroll | Lenis |
| Icons | Lucide React |
| Components | shadcn/ui (Accordion, Input, Textarea, Label, RadioGroup, Dialog) |
| Fonts | Fraunces (serif display) + Geist Sans (body) via next/font |
| Blog | MDX via next-mdx-remote |
| Forms | react-hook-form + Zod v4 |
| Theme | next-themes (light/dark toggle) |

---

## Local Development

```bash
cd iscale
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
app/
  page.tsx              Home (all 13 sections)
  about/                About page
  ourwork/              Case study grid + [slug] detail pages
  services/             Services overview + [slug] detail pages
  process/              6-step process page
  blog/                 MDX blog index + [slug] post pages
  careers/              Open roles
  contactus/            Contact page
  api/contact/          POST endpoint (Zod validation, Resend stub)
  sitemap.ts            Auto-generated sitemap.xml
  robots.ts             robots.txt

components/
  layout/Nav.tsx        Sticky nav with backdrop blur
  layout/Footer.tsx     Dark footer with image grid
  home/Hero.tsx         Hero with team avatars + parallax image
  home/Positioning.tsx  Positioning statement
  home/ServiceCards.tsx 4-card capability grid
  home/ParallaxStrip.tsx 4-image parallax gallery
  home/TaglineBand.tsx  "photorealistic, always" tagline
  home/WhyUs.tsx        Why iScale + stats
  home/WorkCarousel.tsx Horizontal work scroller
  home/ServicesDetail.tsx 3 service cards
  home/FAQ.tsx          Accordion FAQ
  home/Pricing.tsx      Editorial pricing list
  home/ContactForm.tsx  Full contact form
  ThemeProvider.tsx     next-themes wrapper
  SmoothScroll.tsx      Lenis wrapper

content/blog/
  ai-beauty-photography-2025.mdx
  performance-marketing-dtc-beauty.mdx
  ai-model-photography-guide.mdx

lib/
  fonts.ts              Fraunces + Geist font config
  mdx.ts                Blog post helpers (getAllPosts, getPostBySlug)
  utils.ts              cn() utility
```

---

## Adding Blog Posts

Create a new `.mdx` file in `content/blog/` with this frontmatter:

```mdx
---
title: "Your Post Title"
description: "One-sentence description for SEO and cards."
date: "2025-06-01"
author: "Aria Chen"
image: "https://images.unsplash.com/photo-XXXX?w=1200&q=80"
tags: ["AI Content", "Beauty Marketing"]
---

Your content here...
```

The post appears automatically at `/blog/[slug]` (slug = filename without `.mdx`).

---

## Adding Case Studies

Edit `app/ourwork/page.tsx` to add to the `caseStudies` array, then add detail content to `studyDetails` in `app/ourwork/[slug]/page.tsx`.

---

## Wiring up the Contact Form

The form POSTs to `/api/contact/route.ts`. To activate email sending via Resend:

1. `npm install resend`
2. Add `RESEND_API_KEY=re_xxxx` to `.env.local`
3. Uncomment the Resend block in `app/api/contact/route.ts`

---

## Deploying to Vercel

```bash
npm i -g vercel
vercel
```

Set `RESEND_API_KEY` in the Vercel dashboard under Project → Settings → Environment Variables.

The site statically pre-renders 26 routes at build time. Only `/api/contact` is server-rendered on demand.

---

## Customising Agency Details

| What to change | File |
|---|---|
| Agency name (meta/nav/footer) | `app/layout.tsx`, `components/layout/Nav.tsx`, `components/layout/Footer.tsx` |
| Team names & avatars | `components/home/Hero.tsx` + `app/about/page.tsx` |
| Contact email / social handles | `components/layout/Footer.tsx`, `components/home/ContactForm.tsx` |
| Brand accent color | `app/globals.css` — `--accent` and `--champagne` CSS vars under `:root` |
| Unsplash images | Search components for `images.unsplash.com` and swap URLs |

---

## Lighthouse Targets

- **Performance** ≥ 95 — all images use `next/image` with proper `sizes`, fonts use `display: swap`, static generation for all content pages
- **Accessibility** ≥ 95 — semantic HTML, ARIA labels on icon buttons, full keyboard navigation
- **SEO** ≥ 95 — per-page metadata, `sitemap.xml`, `robots.txt`, OpenGraph tags on every page

Run `npx @lhci/cli autorun` after deploying to verify.
