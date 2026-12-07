# Sam Joseph — Engineering Portfolio

Production portfolio website for **Sam Joseph** (`HARDWARE-INTEGRATED AI | ROBOTICS | UAV ENGINEERING | EMBEDDED SYSTEMS | MECHANICAL DESIGN & MANUFACTURING`), built with Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4, and Three.js.

- **Live Production URL:** https://sam-black007.github.io/sam-joseph-engineering-portfolio/
- **Source Repository:** https://github.com/sam-black007/sam-joseph-engineering-portfolio

---

## Architecture & Routes

1. `/` — Home (Hero, 4-Layer Hardware-to-AI Stack Schematic, Core Capabilities, Featured Case Studies, Experience Summary)
2. `/about` — Academic Profile (Sathyabama Institute of Science & Technology, B.E. CSE AI & Robotics, 2024–2028) & Engineering Philosophy
3. `/experience` — Chronological Timeline (Edu-versity → Symbionic Pvt. Ltd. → Skylume Visions → RoboHatch)
4. `/projects` — Interactive Engineering Case-Study Gallery (domain filters, search, side-by-side comparison)
5. `/projects/[slug]` — Full Technical Dossier (Specs, Media Lightbox & Diagram Zoom, Interactive 3D `.STL` CAD Viewer, Architecture Diagram, Manufacturing Sequence, Testing/Limitations, Live/Cached GitHub Sync)
6. `/ai-robotics` — Curated AI, Robotics, UAV & Embedded Systems Showcase
7. `/manufacturing` — 6-Stage Physical Realization Pipeline & Exposure Matrix
8. `/skills` — 10-Domain Technical Skills Matrix with Project Proof Links
9. `/research` — Structured Future Research Proposal Dossiers
10. `/achievements` — Verification-Scoped Achievements & Credentials Ledger
11. `/contact` — Verified Channels & `mailto:` Structured Inquiry Composer

---

## Local Development

### Prerequisites
- Node.js `>= 20`
- npm `>= 10`

### Install & Run

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

### Typecheck, Lint & Production Static Export

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The static export is generated in `./out` (configured with `output: "export"` and `trailingSlash: true` in `next.config.ts`).

---

## Deployment

Pushing to `main` triggers `.github/workflows/deploy-pages.yml`, which sets `NEXT_PUBLIC_BASE_PATH=/sam-joseph-engineering-portfolio`, runs `npm run build`, and publishes `./out` to GitHub Pages.
