# AGENTS.md — Project Rules & Architecture Guide

This repository contains the v2 interactive 3D developer portfolio for **Shiva Kasaudhan**, built with Next.js 16 (App Router), React 19, TypeScript (strict mode), Tailwind CSS 4, Three.js / React Three Fiber v9, GSAP, and Motion for React.

## Core Principles

1. **Source of Truth**: All personal info, skills, projects, education, achievements, certifications, and links MUST live in `src/data/` (or `data/`). Never invent employment history, client projects, testimonials, awards, unverified URLs, or fake metrics.
2. **Design System ("WARM IVORY / VERMILION CORAL" — Editorial Light Theme)**:
   - Background palette: Warm Ivory `#F7F3ED`, Linen Stone `#EFEAE2`, Warm Cotton White `#FFFDF9`.
   - Accents: Vermilion Coral `#E8503A`, Terracotta Bronze `#B85D2B`, Deep Botanical Pine `#1D5B52`.
   - Text: Espresso Charcoal `#1C1715`, Warm Slate `#4B403B`, Stone Muted `#70625B`.
   - Always reference semantic CSS variables from `app/globals.css` rather than arbitrary hex codes or random spacing values.
   - Keep section bands subtly translucent (`bg-[rgba(239,234,226,0.46)]` or `bg-transparent`) so the persistent scroll-linked sculptural 3D coral glass centerpiece (`ScrollScene`) stays visible behind frosted cotton cards.
   - Spacing follows the 4px rhythm token scale (`4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128`).
3. **Typography**:
   - Primary Headings: `Space Grotesk` (`--font-space-grotesk`)
   - Editorial Display Accent: `Instrument Serif` (`--font-instrument-serif`)
   - Body Text: `Inter` (`--font-inter`)
   - Technical Metadata / Labels: `Geist Mono` (`--font-geist-mono`)
   - Loaded strictly through `next/font/google` in `app/layout.tsx`.
4. **Server vs. Client Components**:
   - Default to React Server Components (`app/page.tsx`, static wrappers, SEO routes).
   - Add `'use client'` only where browser APIs, state, event listeners, animations, or WebGL are required.
5. **3D & WebGL Discipline**:
   - Every Three.js / React Three Fiber component MUST be dynamically imported with `{ ssr: false }`.
   - Always provide a high-craft static fallback (`SceneFallback.tsx`) for WebGL-unavailable, reduced-motion, or low-power environments.
   - Cap DPR (`dpr={[1, 1.75]}` on desktop, `[1, 1.25]` on mobile).
   - Reuse geometries/materials and dispose custom resources on unmount.
   - Avoid excessive particles, neon bloom abuse, cartoon meshes, or floating logo clutter.
6. **Motion & Accessibility**:
   - Respect `prefers-reduced-motion` across GSAP, Motion (`<MotionConfig reducedMotion="user">`), and 3D animations.
   - Maintain keyboard navigability, visible `:focus-visible` outlines, semantic landmarks, and WCAG AA contrast.
   - Never use hover-only interactions for essential information or actions.
7. **Links & Forms**:
   - Never fabricate URLs. Use `null` or clearly marked `isPlaceholder: true` entries for missing links and render non-broken UI states.
   - Contact form validates with Zod + React Hook Form and supports real FormSubmit AJAX dispatch plus a reliable `mailto:` fallback.
8. **Verification Checklist Before Completion**:
   - `pnpm typecheck`
   - `pnpm lint`
   - `pnpm test`
   - `pnpm build`
   - Manual visual inspection across mobile (360/390px), tablet (768px), laptop (1024px), and desktop (1440px/1920px).
   - Zero console errors, zero horizontal overflow, clean accessibility tree.

## Directory Structure

- `app/` — Next.js App Router layout, page, error/loading/not-found, `globals.css`, `robots.ts`, `sitemap.ts`.
- `components/layout/` — `Navbar`, `Footer`, `PageContainer`.
- `components/sections/` — `Hero`, `About`, `Projects`, `Skills`, `Education`, `Achievements`, `Contact`.
- `components/three/` — `Scene`, `HeroScene`, `FloatingCore`, `SceneFallback`.
- `components/projects/` — `FeaturedProject`, `ProjectCard`, `ProjectDetails`, `ProjectMockup`.
- `components/ui/` — Reusable UI primitives (`Button`, `SectionHeading`, `SocialLinks`, `AnimatedText`, `Badge`).
- `components/animations/` — `ScrollReveal`, `AnimationProvider`.
- `components/providers/` — `MotionProvider`.
- `data/` — Centralized typed content files (`personal`, `projects`, `skills`, `education`, `achievements`, `navigation`).
- `hooks/` — `useActiveSection`, `useReducedMotion`, `useWebGLSupport`.
- `lib/` — `utils`, `constants`, `validation`.
- `types/` — `portfolio.ts`.
- `public/` — Static assets (`images/`, `models/`, `icons/`, `resume/`).
- `tests/` — Vitest unit & component tests + Playwright E2E/a11y tests.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
