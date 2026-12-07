# Vivoki

> Assess, practice and learn in real workplace environments.

Vivoki is a workforce capability platform. It measures what people actually know, watches how they perform inside realistic workplace sandboxes, and closes every gap with an AI tutor and personalized learning paths — backed by evidence-based readiness reports.

This repository contains the marketing site: a polished, animated, single-page Next.js experience that walks through the four pillars of the product.

## Highlights

- **01 · Assess** — competency assessments with a readiness index, competency breakdown and per-question evaluation preview.
- **02 · Practice in real environments** — hands-on workplace sandboxes (HR workspace, finance app, engineering IDE) that capture real actions.
- **03 · Learn & improve** — every skill gap turns into a personal learning path, complete with an AI tutor.
- **04 · Intelligent evaluation** — automated AI interviews, scoring and candidate reports that issue verified certificates.

## Tech Stack

| Area        | Choice                                             |
| ----------- | -------------------------------------------------- |
| Framework   | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI          | [React 19](https://react.dev)                      |
| Styling     | [Tailwind CSS v4](https://tailwindcss.com)         |
| Components  | [shadcn/ui](https://ui.shadcn.com) + [Base UI](https://base-ui.com) |
| Animation   | [Motion](https://motion.dev)                       |
| Icons       | [Lucide](https://lucide.dev)                       |
| Fonts       | Inter + Sora via `next/font`                       |
| Analytics   | [Vercel Analytics](https://vercel.com/analytics)   |

## Getting Started

### Prerequisites

- Node.js 20+
- npm (or pnpm)

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> Using pnpm instead? `pnpm install && pnpm dev`. Note that `package.json` currently pins `packageManager: pnpm@12.3.4`, which does not exist — if `pnpm` fails through Corepack, either use npm or update that field to a valid pnpm version.

### Available scripts

| Script          | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the dev server (Turbopack) |
| `npm run build` | Create a production build       |
| `npm run start` | Run the production build        |

## Project Structure

```
app/
  layout.tsx          # Root layout, fonts, metadata, analytics
  page.tsx            # Landing page composition
  globals.css         # Tailwind theme tokens and base styles
components/
  ui/                 # shadcn/ui primitives
  vivoki/             # Page sections and shared building blocks
    hero.tsx          # Animated hero with rotating stages
    assess-section.tsx
    practice-section.tsx
    learn-section.tsx
    evaluate-section.tsx
    final-cta.tsx     # CTA + footer
    site-header.tsx   # Responsive navigation
    primitives.tsx    # AppWindow, ScoreRing, SectionHeader, etc.
    sandboxes.tsx     # Interactive sandbox mockups
lib/
  utils.ts            # cn() class merge helper
public/               # Icons, images and static assets
```

## Deployment

The site is a standard Next.js app and deploys to [Vercel](https://vercel.com/new) with zero configuration. Build with `npm run build` and serve with `npm run start` on any Node host.

## License

All rights reserved. This project and its content are proprietary to Vivoki.
