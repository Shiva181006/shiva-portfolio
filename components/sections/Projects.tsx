"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { projects } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { ProjectMockup } from "@/components/projects/ProjectMockup";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

interface StackingProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  onSelect: (project: ProjectItem) => void;
}

const cardThemes: Record<
  ProjectItem["id"],
  {
    surface: string;
    badge: string;
    number: string;
    title: string;
    body: string;
    meta: string;
    check: string;
    chip: string;
    primaryBtn: string;
    secondaryBtn: string;
    glow: string;
  }
> = {
  docucheck: {
    surface: "bg-[#151210] border border-white/10 text-[#FAF8F5]",
    badge: "bg-[#E8503A]/20 text-[#FF8A75] border border-[#E8503A]/40",
    number: "text-white/15",
    title: "text-white",
    body: "text-[#D4CBC5]",
    meta: "text-[#A79B93]",
    check: "text-[#FF8A75]",
    chip: "bg-white/[0.07] border border-white/12 text-[#F3EDE8]",
    primaryBtn: "bg-[#E8503A] text-white hover:bg-[#F25F49]",
    secondaryBtn: "border border-white/20 text-white hover:bg-white/10",
    glow: "bg-[radial-gradient(circle_at_80%_20%,rgba(232,80,58,0.28),transparent_58%)]",
  },
  "hirelens-ai": {
    surface:
      "bg-[linear-gradient(135deg,#E8503A_0%,#C8442C_58%,#962E1D_100%)] border border-white/20 text-white",
    badge: "bg-white/18 text-white border border-white/30",
    number: "text-white/20",
    title: "text-white",
    body: "text-white/88",
    meta: "text-white/75",
    check: "text-white",
    chip: "bg-white/15 border border-white/25 text-white",
    primaryBtn: "bg-[#171412] text-white hover:bg-[#29231F]",
    secondaryBtn: "border border-white/35 text-white hover:bg-white/15",
    glow: "bg-[radial-gradient(circle_at_20%_80%,rgba(255,237,213,0.25),transparent_58%)]",
  },
  "loop-learn": {
    surface:
      "bg-[linear-gradient(135deg,#16544B_0%,#11423B_60%,#0B2E29_100%)] border border-white/15 text-[#F6FAF9]",
    badge: "bg-white/14 text-[#A7F3D0] border border-[#6EE7B7]/35",
    number: "text-white/18",
    title: "text-white",
    body: "text-[#D3E5E2]",
    meta: "text-[#9BC1BA]",
    check: "text-[#6EE7B7]",
    chip: "bg-white/10 border border-white/20 text-[#ECFDF5]",
    primaryBtn: "bg-[#F9F7F4] text-[#11423B] hover:bg-white",
    secondaryBtn: "border border-white/25 text-white hover:bg-white/12",
    glow: "bg-[radial-gradient(circle_at_85%_75%,rgba(110,231,183,0.2),transparent_58%)]",
  },
};

function StackingProjectCard({
  project,
  index,
  total,
  onSelect,
}: StackingProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  // Smooth depth compression when the next card slides up over this one
  const isLast = index === total - 1;
  const targetScale = isLast ? 1 : 0.94 - (total - 2 - index) * 0.015;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  const theme = cardThemes[project.id] ?? cardThemes.docucheck!;

  // Exact desktop sticky offsets tuned so all 3 cards stack evenly with visible colored top lips
  // and every card's bottom button clears a 768px laptop viewport comfortably.
  const stickyTopClass =
    index === 0
      ? "lg:top-[84px]"
      : index === 1
        ? "lg:top-[100px]"
        : "lg:top-[116px]";

  return (
    <div
      id={`project-${project.id}`}
      ref={cardRef}
      className={cn(
        "relative scroll-mt-24 pb-4 lg:sticky lg:pb-0",
        stickyTopClass,
      )}
      style={{ zIndex: 10 + index }}
    >
      <motion.article
        style={{ scale }}
        className={cn(
          "relative origin-top overflow-hidden rounded-2xl p-4 shadow-[0_24px_60px_-26px_rgba(23,20,18,0.38)] max-lg:!transform-none sm:rounded-3xl sm:p-7 lg:flex lg:min-h-[552px] lg:items-center lg:rounded-[2rem] lg:px-10 lg:py-9",
          theme.surface,
        )}
      >
        {/* Ambient spotlight wash */}
        <div
          className={cn("pointer-events-none absolute inset-0", theme.glow)}
          aria-hidden="true"
        />

        <div className="relative z-10 grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left project story */}
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <span
                  className={cn(
                    "inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-[0.06em]",
                    theme.badge,
                  )}
                >
                  {project.status}
                </span>
                <p className={cn("font-mono text-xs", theme.meta)}>
                  {project.category}
                </p>
              </div>
              <span
                className={cn(
                  "font-display text-4xl leading-none font-bold tracking-[-0.05em] sm:text-5xl",
                  theme.number,
                )}
              >
                {project.number}
              </span>
            </div>

            <div className="space-y-2">
              <h3
                className={cn(
                  "font-display text-[clamp(1.6rem,5vw,2.4rem)] leading-[1.08] font-semibold tracking-[-0.03em]",
                  theme.title,
                )}
              >
                {project.name}
              </h3>
              <p className={cn("text-sm leading-[1.62] sm:text-[15px]", theme.body)}>
                {project.shortDescription}
              </p>
            </div>

            {project.metrics && (
              <div className="grid grid-cols-2 gap-4 border-y border-white/15 py-3 sm:grid-cols-3">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-lg font-semibold text-white sm:text-xl">
                      {m.value}
                    </p>
                    <p className={cn("mt-0.5 font-mono text-[10px] tracking-[0.08em] uppercase", theme.meta)}>
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {project.keyFeatures.slice(0, 4).map((feature) => (
                <li
                  key={feature}
                  className={cn("flex items-start gap-2 text-xs sm:text-[13px]", theme.body)}
                >
                  <Check
                    className={cn("mt-0.5 h-3.5 w-3.5 shrink-0", theme.check)}
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 7).map((tech) => (
                <span
                  key={tech}
                  className={cn(
                    "rounded-full px-2.5 py-0.5 font-mono text-[10.5px]",
                    theme.chip,
                  )}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onSelect(project)}
                className={cn(
                  "inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-all duration-200 active:scale-[0.98]",
                  theme.primaryBtn,
                )}
              >
                View Case Study
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors",
                    theme.secondaryBtn,
                  )}
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  Source
                </a>
              ) : (
                <span className={cn("font-mono text-[11px]", theme.meta)}>
                  Repo link pending
                </span>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex h-11 items-center gap-1.5 rounded-xl px-4 text-sm font-medium transition-colors",
                    theme.secondaryBtn,
                  )}
                >
                  Live Demo
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Right crisp interactive mockup panel */}
          <div className="lg:col-span-6">
            <TiltCard className="rounded-2xl">
              <div className="rounded-2xl bg-white/[0.06] p-1.5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] backdrop-blur-sm">
                <ProjectMockup mockup={project.mockup} />
              </div>
            </TiltCard>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleSelect = (project: ProjectItem) => {
    setSelected(project);
    setDialogOpen(true);
  };

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--border-subtle)] bg-[#FAF8F5]/20 py-14 sm:py-16 lg:py-20"
    >
      <PageContainer className="space-y-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Featured Work"
            title="Products engineered to solve real problems."
            description="Scroll down to step through the stacking showcase — select any card to inspect its architecture and tradeoffs."
          />

          {/* Quick-jump pills so all 3 projects stay visible at a glance */}
          <div className="flex flex-wrap items-center gap-2">
            {projects.map((project) => (
              <a
                key={project.id}
                href={`#project-${project.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] shadow-[0_1px_2px_rgba(23,20,18,0.04)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <span className="text-[var(--accent-primary)]">{project.number}</span>
                <span>{project.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Uniform compact sticky deck — tight balanced spacing with zero dead white gaps */}
        <div className="relative space-y-6 pb-4 lg:space-y-10 lg:pb-12">
          {projects.map((project, index) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </PageContainer>

      <ProjectDetails
        project={selected}
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) {
            window.setTimeout(() => setSelected(null), 220);
          }
        }}
      />
    </section>
  );
}
