# Sam Joseph — Engineering Portfolio

**Identity:** Hardware-Integrated AI | Robotics | UAV Engineering | Embedded Systems | Mechanical Design

A production-quality Next.js (App Router) + TypeScript + Tailwind CSS engineering portfolio built for international research internship applications, university research laboratories, and robotics/aerospace/AI hardware R&D roles.

## Prerequisites

- **Node.js** `>= 20.x` (verified with `v26.14.0`)
- **npm** `>= 10.x` (verified with `11.21.3`)

## Local Development

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

> **Windows PowerShell note:** If `npm` is blocked by execution policy, use `npm.cmd` (e.g. `npm.cmd run dev`).

## Verification & Production Build

```bash
# TypeScript check
npx tsc --noEmit

# ESLint check
npm run lint

# Production build
npm run build

# Start production server
npm run start
```

## Project Structure

- `src/app/` — App Router pages (`/`, `/about`, `/experience`, `/projects`, `/projects/[slug]`, `/manufacturing`, `/research`, `/achievements`, `/contact`), `sitemap.ts`, `robots.ts`, `icon.svg`.
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `ProjectCard`, `ProjectsGallery`, `HeroSchematic`, `ProjectArchitectureDiagram`, `ContactComposer`, `SectionHeader`, `DomainBadge`).
- `src/data/` — Structured TypeScript content modules separated from presentation (`types.ts`, `profile.ts`, `experience.ts`, `projects.ts`, `manufacturing.ts`, `research.ts`, `achievements.ts`).
- `public/images/projects/` — Locally hosted project photographs, GIFs, and technical schematics verified from public GitHub repositories.

## Deployment

### Vercel (Recommended)
1. Push the `portfolio/` directory (or set Root Directory to `portfolio` in Vercel project settings).
2. Framework preset: **Next.js** (auto-detected).
3. Build command: `npm run build` | Output directory: `.next`.
4. No environment variables or database secrets are required (static SSG + client-side `mailto:` inquiry composer).

### Static / Self-Hosted Node
Run `npm run build && npm run start` behind Nginx, Caddy, or a cloud container platform.

## Installed Dependencies

- `next` (`16.5.0`)
- `react` (`19.x`) & `react-dom`
- `lucide-react`
- `@fontsource/space-grotesk`, `@fontsource/inter`, `@fontsource/ibm-plex-mono`
- DevDependencies: `typescript`, `tailwindcss`, `@tailwindcss/turbopack`, `eslint`, `eslint-config-next`, `@types/node`, `@types/react`, `@types/react-dom`
