# Shiva Kasaudhan — Interactive 3D Developer Portfolio (v2)

A production-ready personal developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript (strict)**, **Tailwind CSS 4**, **Three.js / React Three Fiber v9**, **GSAP + ScrollTrigger**, and **Motion for React**.

Art direction: **OBSIDIAN / ELECTRIC AURORA** — near-black atmospheric surfaces, electric cyan highlights, aurora violet depth, restrained lime indicators, fine technical grids, and `Space Grotesk` + `Inter` + `Geist Mono` typography via `next/font`.

## Key Features

- **Interactive 3D Hero Centerpiece**: Translucent faceted glass prism, glowing inner core, orbital torus rings, instanced data constellation nodes, mouse-based tilt parallax, and subtle bloom (desktop only) with an accessible SVG/CSS fallback (`SceneFallback`) for WebGL-unavailable or `prefers-reduced-motion` environments.
- **Centralized Content Layer**: Every section reads from typed data modules under `data/` so updates require zero layout edits.
- **Bespoke Project Showcases**: Featured full-width case study for **DocuCheck** plus secondary showcases for **HireLens AI** and **Loop Learn**, each featuring interactive illustrative previews and accessible Radix Dialog detail views.
- **Ecosystem Skills Bento**: Seven architectural layers (no arbitrary percentage bars).
- **Education, Journey & Verified Credentials**: Clean academic cards, chronological timeline, honors, and certifications.
- **Validated Contact Flow**: React Hook Form + Zod schema validation with live FormSubmit AJAX delivery and a pre-filled `mailto:` fallback.
- **Performance, SEO & Accessibility**: Dynamic SSR-disabled 3D imports, `next/image` optimization, JSON-LD `Person` schema, `robots.ts`, `sitemap.ts`, keyboard focus indicators, skip-to-content link, and reduced-motion support.

## Project Structure

```text
app/                # App Router pages, layout, metadata, error/loading/not-found, robots, sitemap
components/
  animations/       # GSAP ScrollTrigger provider & Motion reveal primitives
  layout/           # Navbar, Footer, PageContainer
  projects/         # FeaturedProject, ProjectCard, ProjectDetails modal, ProjectMockup
  providers/        # MotionConfig reduced-motion wrapper
  sections/         # Hero, About, Projects, Skills, Education, Achievements, Contact
  three/            # Scene, HeroScene, FloatingCore, SceneFallback
  ui/               # Button, Badge, SectionHeading, AnimatedText, SocialLinks
data/               # Typed centralized portfolio data
hooks/              # useActiveSection, useReducedMotion, useWebGLSupport
lib/                # cn utils, constants, Zod validation
types/              # Shared TypeScript interfaces
public/             # images/, models/, icons/, resume/, favicon.svg
tests/              # Vitest unit/component tests & Playwright E2E/axe suite
```

## Editable Placeholders

Check these fields before publishing:

- `data/personal.ts` — `availability.label`, `resume.url` (or place a PDF at `public/resume/Shiva_Kasaudhan_Resume.pdf`), and `socials` (`leetcode` URL is marked `isPlaceholder: true`).
- `data/projects.ts` — `DocuCheck` GitHub/live demo links and `Loop Learn` live demo link are intentionally left `null` rather than invented.
- `.env.example` — set `NEXT_PUBLIC_SITE_URL` to your deployed domain.

## Local Development

```bash
# 1. Enable Corepack / pnpm if not already active
corepack enable

# 2. Install dependencies
pnpm install

# 3. Run the development server
pnpm dev
```

## Quality & Testing Commands

```bash
pnpm typecheck     # Strict TypeScript check
pnpm lint          # ESLint check
pnpm test          # Vitest unit & component tests
pnpm build         # Production Next.js build
pnpm test:e2e      # Playwright E2E & axe accessibility checks (after build)
```

## Deploying to Vercel

1. Push the branch (`v2-development` or merged `main`) to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset is automatically detected as **Next.js**.
4. Install command: `pnpm install` · Build command: `pnpm build`.
5. Add optional environment variable `NEXT_PUBLIC_SITE_URL` (e.g. `https://your-domain.vercel.app`).
6. Deploy. `@vercel/analytics` and `@vercel/speed-insights` activate automatically on Vercel deployments.
