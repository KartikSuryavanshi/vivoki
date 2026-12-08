# Vivoki

> Assess, practice and learn in real workplace environments.

**Live demo:** https://vivoki-pi.vercel.app/

Vivoki is a workforce capability platform. It measures what people actually know, watches how they perform inside realistic workplace sandboxes, and closes every gap with an AI tutor and personalized learning paths — backed by evidence-based readiness reports.

This repository contains the marketing site: a polished, animated, single-page Next.js experience that walks through the complete product journey — from the workplace AI gap, through assessment, hands-on practice and learning, to intelligent evaluation, enterprise teams and pricing.

## Highlights

- **Hero** — animated Assess / Practice / Learn showcase with realistic product UI mockups and dual CTAs.
- **The need** — why knowledge, training and a single score are not the same as real capability.
- **Workplace reality** — sourced stats on the current AI skills gap.
- **01 · Assess** — competency assessments with a readiness index, competency breakdown and per-question evaluation preview.
- **02 · Practice in real environments** — hands-on workplace sandboxes (HR workspace, finance app, engineering IDE) that capture real actions.
- **03 · Learn & improve** — personalized learning paths and curriculum, complete with an AI tutor.
- **04 · Intelligent evaluation** — automated AI interviews, scoring and candidate reports that issue verified certificates.
- **Strategic pillars** — the four domains of everyday AI readiness: Foundational AI, Functional AI, Compliance & Ethics, Security & Risk.
- **For teams & organizations** — cohort capability, precision learning, governance and LMS/SSO deployment.
- **Pricing & FAQ** — individual and organization plans, plus common questions.
- **Final CTA** — a strong closing call to experience the platform.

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
- npm 10+

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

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
    need-section.tsx  # The need — knowledge vs capability
    reality-section.tsx # Workplace AI gap stats
    assess-section.tsx
    practice-section.tsx
    learn-section.tsx
    evaluate-section.tsx
    pillars-section.tsx # Four AI-readiness domains
    teams-section.tsx  # Enterprise teams & organizations
    pricing-section.tsx
    faq-section.tsx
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

Live deployment: [https://vivoki-pi.vercel.app/](https://vivoki-pi.vercel.app/)

## License

Proprietary — see [LICENSE](./LICENSE). All rights reserved by Vivoki by IWIL Ignite.
