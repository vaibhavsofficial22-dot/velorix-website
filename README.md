# Velorix Website

AI Automation Agency landing page — Next.js 14 (App Router) + Tailwind + Framer Motion.

## Prerequisites

- Node.js 18.17+ (recommended: 20 LTS) — https://nodejs.org

## Install & run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## Deploy

Push to GitHub and import into Vercel — zero configuration required.

## Structure

```
app/
  layout.tsx          fonts, meta, root layout
  page.tsx            assembles all sections in order
  globals.css         CSS variables, grain, ghost numbers, btn styles
  icon.svg            favicon (auto-detected by Next.js)
components/
  PageChrome.tsx      scroll progress bar + custom cursor dot
  Navbar.tsx          sticky nav, scroll behavior, mobile menu
  SectionLabel.tsx    reusable animated section label
  Hero.tsx            section 1
  PainSection.tsx     section 2
  HowItWorks.tsx      section 3
  Services.tsx        section 4
  TechStack.tsx       section 5
  Pricing.tsx         section 6
  About.tsx           section 7
  FAQ.tsx             section 8
  CTA.tsx             section 9
  Footer.tsx          section 10
```

## Brand tokens

Defined in `tailwind.config.ts` and `app/globals.css`:

- `dark-green` `#1e4514` — primary bg
- `lime` `#cbec8f` — accent (only accent allowed)
- `offwhite` `#f7f6f0` — light sections
- `deep-green` `#111e0a` — darkest sections / footer

Fonts (loaded via `next/font/google`): DM Serif Display, Space Grotesk, JetBrains Mono.

## Notes

- All CTAs point to `mailto:hello@velorix.biz`.
- Update Instagram / LinkedIn URLs in `components/Footer.tsx`.
- Grain texture is inline SVG — no asset files needed.
