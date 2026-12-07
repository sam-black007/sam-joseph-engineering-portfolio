# Portfolio Architecture Documentation

## 1. Design System
- **Palette:** Deep Navy (`#081426`, `#0B1F3A`, `#132D52`) + Teal (`#0F766E`, `#115E59`, `#0D9488`, `#F0FDFA`) on White (`#FFFFFF`) and Neutral Greys (`#F8FAFC`, `#F1F5F9`, `#0F172A`, `#475569`, `#64748B`, `#E2E8F0`).
- **Typography:** Self-hosted via `@fontsource`:
  - Headings: `Space Grotesk` (500, 600, 700)
  - Body/UI: `Inter` (400, 500, 600)
  - Technical Telemetry/Specs: `IBM Plex Mono` (400, 500, 600)
- **Accessibility:** WCAG 2.2 AA contrast ratios, skip-to-main-content link, `#0F766E` `:focus-visible` outlines, semantic landmarks, keyboard-navigable mobile drawer, and `@media (prefers-reduced-motion: reduce)`.

## 2. Route Map (22 Prerendered Routes)
- `/` — Home (Hero + SVG Hardware-to-AI Stack Schematic, 6-Domain Matrix, Selected Projects, Experience Summary, Footer)
- `/about` — Academic profile, degree status (`B.E. CSE AI & Robotics`, `2024–2028`, `CGPA 7.36/10`), engineering philosophy
- `/experience` — Chronological timeline (`Edu-versity` → `Symbionic Pvt. Ltd.` → `Skylume Visions / Sky Lume` → `RoboHatch`)
- `/projects` — Interactive domain-filtered gallery (`Robotics`, `UAV Engineering`, `AI/ML`, `Embedded Systems`, `Mechanical Design`, `Agriculture`, `Assistive Technology`, `Manufacturing`) + compact repository archive
- `/projects/[slug]` — 8 SSG technical case-study pages with telemetry bar, sticky TOC, layered architecture diagram, hardware/mechanical/AI breakdown, implemented vs. planned scope, individual vs. team attribution, and media gallery
- `/manufacturing` — 6-stage physical realization & manufacturing workflow
- `/research` — 5 structured future research direction dossiers
- `/achievements` — Verification-tracked achievements & certifications table
- `/contact` — Direct links (GitHub, LinkedIn, placeholder email pending confirmation) + client-side `mailto:` inquiry composer
- `/sitemap.xml`, `/robots.txt`, `/icon.svg`

## 3. Data Separation
All portfolio content lives in `src/data/*.ts` and conforms to `src/data/types.ts`, allowing projects, experiences, and research directions to be updated without touching presentation components.
