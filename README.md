# Shiva Kasaudhan — Developer Portfolio

Personal engineering portfolio built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Three.js / React Three Fiber, Lenis, GSAP, and Motion.

Designed with a light editorial palette (**Warm Sandstone** `#ECE5DA`, **Espresso Charcoal** `#171412`, **Vermilion Coral** `#E8503A`, **Botanical Pine** `#145A52`) and `Space Grotesk`, `Instrument Serif`, `Inter`, and `Geist Mono` loaded via `next/font/google`.

---

## Architecture & Engineering Notes

- **Server-first App Router**: Layout, metadata, SEO routes (`robots.ts`, `sitemap.ts`), and static sections render as React Server Components; `'use client'` is isolated to interactive UI, forms, animations, and WebGL.
- **Interactive 3D Hero Cube**: Dynamically imported (`ssr: false`) React Three Fiber scene rendering a 6-face Terminal/IDE glass cube (`DocuCheck`, `HireLens AI`, `Loop Learn`, `Stack`, `Stats`, `Contact`) with world-axis quaternion arcball drag, inertia, balanced `3×2` switcher controls, CSS ground shadow, and a layout-matched loading fallback (`SceneFallback`).
- **Lightweight Ambient Depth**: A single HTML5 2D `<canvas>` (`StarfieldCanvas`) renders a 3D perspective starfield with cursor-tracking constellation links over CSS aurora orbs and a subtle architectural grid — avoiding a second WebGL context and capping DPR on mobile.
- **Scroll Choreography & Modal Locking**: Lenis smooth scrolling is synced with GSAP ScrollTrigger and handles anchor offsets. Opening the Radix `Dialog` case-study modal pauses Lenis (`lenis.stop()`) and applies `data-lenis-prevent` + `overscroll-contain` so background scroll stays locked.
- **Tactile Interaction Layer**: Reusable `TiltCard` combines `react-parallax-tilt` with a zero-re-render CSS-variable radial spotlight (`--mx` / `--my`), disabled automatically under `prefers-reduced-motion`.
- **Single Source of Truth**: Personal details, projects, skills, education, achievements, certifications, and navigation live under `data/`.
- **Self-Hosted Resume Viewer**: `/resume` embeds and serves `public/resume/Shiva_Kasaudhan_Resume.pdf` directly from the app with one-click download and fallback links.
- **Contact Form**: React Hook Form + Zod validation with reserved error slots (zero layout shift), FormSubmit AJAX delivery, and a pre-filled `mailto:` fallback.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack), React 19.3 |
| Language | TypeScript 5.9 (strict mode) |
| Styling | Tailwind CSS 4.3, CSS custom properties |
| 3D & Graphics | Three.js 0.187, @react-three/fiber 9, @react-three/drei 10, HTML5 2D Canvas |
| Motion & Scroll | Lenis 1.3, GSAP 3.15, Motion 12, react-parallax-tilt |
| UI & Forms | Radix UI, lucide-react, React Hook Form 7, Zod 4 |
| Testing | Vitest 4, Testing Library, Playwright, @axe-core/playwright |
| Analytics | @vercel/analytics, @vercel/speed-insights |

---

## Featured Projects

- **DocuCheck** — Hybrid AI and deterministic rule-engine document verification platform with schema validation, model failover, Aadhaar masking, encryption at rest, bilingual guidance, and 65 automated tests.
- **HireLens AI** — AI-powered interview preparation platform featuring resume parsing, job-description analysis, skill matching, JWT auth, and personalized 7-day preparation plans.
- **Loop Learn** — Coding revision tracker built around a 4-11-21-day spaced repetition schedule with persistent local storage and upcoming revision reminders.

---

## Project Structure

```text
app/
  layout.tsx            # Fonts, metadata, JSON-LD, analytics, providers
  page.tsx              # Primary single-page composition
  resume/page.tsx       # Self-hosted PDF viewer route
  globals.css           # Design tokens, Lenis rules, ambient keyframes
  robots.ts / sitemap.ts
components/
  animations/           # ScrollReveal & GSAP provider
  layout/               # Navbar, Footer, PageContainer, AmbientBackground, StarfieldCanvas
  projects/             # ProjectDetails modal, ProjectMockup previews
  providers/            # MotionProvider, SmoothScrollProvider
  sections/             # Hero, About, Projects, Skills, Education, Achievements, Contact
  three/                # Scene, HeroScene, FloatingCore, cubeFaces, SceneFallback
  ui/                   # Button, Badge, SectionHeading, SocialLinks, TiltCard, BrandIcons
data/                   # Typed content modules (personal, projects, skills, education, achievements, navigation)
hooks/                  # useActiveSection, useReducedMotion, useWebGLSupport
lib/                    # constants, utils, validation
public/                 # images/, resume/
tests/                  # Vitest unit/component tests & Playwright E2E/a11y specs
types/                  # Shared TypeScript definitions
```

---

## Local Development

Requires Node.js 20+ and `pnpm` (via Corepack).

```bash
corepack enable
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

### Scripts

```bash
pnpm typecheck     # TypeScript strict check
pnpm lint          # ESLint
pnpm test          # Vitest unit & component tests
pnpm build         # Production build
pnpm start         # Run production server locally
pnpm test:e2e      # Playwright E2E & accessibility suite (requires built app)
pnpm format:check  # Prettier formatting check
```

---

## Environment Variables

Copy `.env.example` to `.env.local` if deploying to a custom domain:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

---

## Deployment

Deploy directly on [Vercel](https://vercel.com/new):

1. Import this repository and select the **Next.js** preset.
2. Install command: `pnpm install` · Build command: `pnpm build`.
3. Optionally configure `NEXT_PUBLIC_SITE_URL`.
4. Deploy. Analytics and Speed Insights activate automatically in Vercel deployments.

---

## Contact

- **Email**: [shivakasaudhan817@gmail.com](mailto:shivakasaudhan817@gmail.com)
- **GitHub**: [github.com/Shiva181006](https://github.com/Shiva181006)
- **LeetCode**: [leetcode.com/u/Shiva_kasaudhan](https://leetcode.com/u/Shiva_kasaudhan/)
