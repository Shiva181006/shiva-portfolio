"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProjectMockup } from "@/components/projects/ProjectMockup";
import { MOTION_EASE } from "@/lib/constants";

interface FeaturedProjectProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function FeaturedProject({ project, onSelect }: FeaturedProjectProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, ease: MOTION_EASE }}
      className="group surface-card surface-card-interactive relative overflow-hidden rounded-3xl p-6 hover:border-[var(--border-primary)] sm:p-8 lg:p-10"
    >
      {/* Crisp top cobalt hairline */}
      <div
        className="pointer-events-none absolute top-0 right-12 left-12 h-[2px] bg-gradient-to-r from-transparent via-[rgba(232,80,58,0.68)] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Copy column */}
        <div className="space-y-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="cyan">{project.status}</Badge>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {project.category}
              </span>
            </div>
            <span className="font-display text-4xl font-semibold tracking-[-0.04em] text-[#1C1715]/[0.12] transition-colors duration-300 group-hover:text-[rgba(232,80,58,0.48)] sm:text-5xl">
              {project.number}
            </span>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
              {project.name}
            </h3>
            <p className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--accent-primary)]">
              {project.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {project.shortDescription}
            </p>
          </div>

          {/* Metrics strip */}
          {project.metrics && (
            <div className="grid grid-cols-3 gap-3 border-y border-[var(--border-subtle)] py-4">
              {project.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-xl font-semibold text-[var(--text-primary)] sm:text-2xl">
                    {metric.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Highlights */}
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {project.keyFeatures.slice(0, 4).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs text-[var(--text-secondary)] sm:text-sm"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-subtle)] bg-[#1C1715]/[0.03] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              variant="primary"
              size="md"
              onClick={() => onSelect(project)}
            >
              View Case Study
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            {project.githubUrl ? (
              <Button asChild variant="secondary" size="md">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  Source Code
                </a>
              </Button>
            ) : (
              <span
                className="inline-flex h-11 items-center gap-2 rounded-full border border-dashed border-[var(--border-strong)] bg-white/60 px-4 font-mono text-[11px] text-[var(--text-muted)]"
                title="Add verified repository URL in data/projects.ts"
              >
                <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Repo link pending
              </span>
            )}
          </div>
        </div>

        {/* Visual showcase column */}
        <div className="lg:col-span-6">
          <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
            <ProjectMockup mockup={project.mockup} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
