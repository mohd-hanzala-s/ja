# People Architecture Academy

A premium interactive academy for designing, implementing, and governing an
organization's People Architecture — job architecture, job evaluation, career
architecture, competencies, skills, capabilities, and the operating system that
keeps them consistent.

## What's inside

- **How to Build It map** — a beginner-first journey from understanding the need
  through building the central spine to measuring and governing the finished system.
- **Learning Journey** — 25 sequenced stages (learn → see → practice → apply →
  check → reflect) with knowledge checks and assessments.
- **Framework Library** — 23 job-architecture frameworks with plain-language
  detail (Hay, IPE, GGS, Gradar, SFIA, ESCO, O*NET, CMMI, 9-Box, and more).
- **Tools & Templates** — a resource library of reusable templates, worked
  examples, and cheat sheets with preview and download.
- **Architecture detail** — per-topic definitions, purpose, decisions, process,
  examples, and dependencies for the whole connected spine.
- **Case simulation, consulting playbook, glossary, and progress dashboard.**

All content is grounded in the fictional **RegTech/SaaS** organization so every
framework has a concrete example. Proprietary scoring tables are described
conceptually only and clearly flagged.

## Tech stack

- React 18 + TypeScript + Vite
- React Router (client-side routing)
- Custom design system (design tokens + component library), no UI framework

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build
npm run preview    # preview the production build
```

## Deploy

### GitHub

1. Create a repository (e.g. `gh repo create people-architecture-academy --public --source=. --push`).
2. Push the default `main` branch.

### Vercel

1. Import the repository in the Vercel dashboard (or run `npx vercel`).
2. Vercel auto-detects **Vite**; the included `vercel.json` sets the build
   command to `npm run build`, output to `dist`, and adds SPA rewrites so all
   client-side routes (`/journey`, `/architecture`, `/frameworks`, …) work on
   refresh and direct navigation.

That's it — every push to `main` triggers a production deployment.
