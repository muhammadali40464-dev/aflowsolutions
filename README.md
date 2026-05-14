# A Flow Solutions — Marketing Site

The marketing site for [aflowsolutions.com](https://aflowsolutions.com) — a senior-only app development studio.

Built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **Embla Carousel**. TypeScript strict, self-hosted Inter + JetBrains Mono via `next/font`, no external font links.

## Quick start

```bash
nvm use --lts      # Node 20+ required (this repo was built on Node 24 LTS)
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint
```

## Editing content

All page copy lives in typed `.ts` files under `src/data/`. Touch one file, every section that uses it updates.

| File | What it controls |
| --- | --- |
| `src/data/services.ts` | 6 services on home + the `/services` page |
| `src/data/clients.ts` | Logos in both ticker rows and the static logo strip |
| `src/data/testimonials.ts` | Testimonial slider |
| `src/data/caseStudies.ts` | Featured case studies + `/work` page |
| `src/data/process.ts` | 6-step process timeline |
| `src/data/tech.ts` | Tech-stack tabs (Mobile / Web / Backend / Cloud) |
| `src/data/engagement.ts` | Three engagement-model cards |
| `src/data/pricing.ts` | Three pricing tiers |
| `src/data/stats.ts` | Four headline stats |
| `src/data/faqs.ts` | FAQ accordion |

Brand tokens (colors, fonts, radii, shadows) live in **`src/app/globals.css`** inside the `@theme { … }` block. Tailwind v4 reads them directly — no `tailwind.config.ts` needed.

## Project layout

```
src/
  app/
    layout.tsx          # root layout, fonts, metadata, JSON-LD, Header + Footer
    page.tsx            # homepage — composes all 13 sections
    sitemap.ts          # /sitemap.xml
    robots.ts           # /robots.txt
    opengraph-image.tsx # /opengraph-image (1200×630, generated on the fly)
    services/           # /services
    work/               # /work
    about/              # /about
    contact/            # /contact + ContactForm client component
    signin/             # /signin
    blog/               # /blog (placeholder posts)
    careers/            # /careers
    privacy/            # /privacy
    terms/              # /terms
    cookies/            # /cookies
  components/
    layout/             # Container, Header, Footer, Logo
    sections/           # Hero, ClientLogos, Services, WhyAFlow, …, FinalCTA
    ui/                 # Button, Badge, Card, SectionHeading, Reveal,
                        # ClientLogo, TechLogo, CaseStudyCover
  data/                 # typed content files (see table above)
  lib/utils.ts          # cn() className joiner
```

## Deployment (Vercel)

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo. No env vars required.
3. Vercel auto-detects Next.js — accept the defaults.
4. Add `aflowsolutions.com` (and `www.aflowsolutions.com`) under **Project → Settings → Domains**.
5. Point your DNS at Vercel per their instructions.

`vercel.json` enables `cleanUrls`. No other config needed.

## Wiring the contact form

The contact form (`src/app/contact/ContactForm.tsx`) currently simulates submission client-side. To wire it to a real backend, replace the `setTimeout(…)` block with a `fetch("/api/contact", { method: "POST", body: data })` call and add an API route at `src/app/api/contact/route.ts`.

Suggested integrations: Resend, Plunk, Postmark, Formspark, or a Slack webhook.

## Accessibility

- WCAG 2.1 AA contrast, keyboard navigation, visible focus rings (`outline: 2px var(--color-primary)`).
- Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`, plus `<section>` per panel.
- Respects `prefers-reduced-motion` (animations are short-circuited globally).

## SEO

- Per-page `metadata` exports with title/description and template inheritance.
- Open Graph image generated at `/opengraph-image` (1200×630, brand gradient).
- `Organization` JSON-LD in the root layout.
- `sitemap.xml` + `robots.txt` auto-generated.

## License

© 2026 A Flow Solutions. All rights reserved.
