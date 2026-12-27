"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProjectMockup } from "@/components/projects/ProjectMockup";
import { MOTION_EASE } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: MOTION_EASE }}
      className={cn(
        "group surface-card surface-card-interactive flex h-full flex-col justify-between rounded-3xl p-6 hover:-translate-y-1 sm:p-7",
        project.accent === "violet" && "hover:border-[var(--border-secondary)]",
        project.accent === "lime" && "hover:border-[var(--border-tertiary)]",
        project.accent === "cyan" && "hover:border-[var(--border-primary)]",
      )}
    >
      <div className="space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <Badge tone={project.accent}>{project.status}</Badge>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              {project.category}
            </p>
          </div>
          <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-[#1C1715]/[0.12] transition-colors duration-300 group-hover:text-[#1C1715]/[0.3]">
            {project.number}
          </span>
        </div>

        <ProjectMockup mockup={project.mockup} compact />

        <div className="space-y-2.5">
          <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
            {project.name}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>
        </div>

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
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onSelect(project)}
        >
          Inspect Details
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.name} source code on GitHub`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white text-[var(--text-secondary)] transition-colors hover:border-[var(--border-primary)] hover:text-[var(--accent-primary)]"
            >
              <GithubIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live demo`}
              className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--border-primary)] bg-[var(--tint-primary)] px-3.5 font-mono text-[11px] font-medium text-[#C63B27] transition-colors hover:bg-[rgba(232,80,58,0.16)]"
            >
              Live
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
