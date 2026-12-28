"use client";

import { useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, CheckCircle2, Layers, X } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProjectMockup } from "@/components/projects/ProjectMockup";

interface ProjectDetailsProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDetails({
  project,
  open,
  onOpenChange,
}: ProjectDetailsProps) {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (open) {
      lenis.stop();
    } else {
      lenis.start();
    }
    return () => {
      lenis.start();
    };
  }, [open, lenis]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                data-lenis-prevent
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[80] bg-[#1C1715]/32 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild>
              <motion.div
                data-lenis-prevent
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.98 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-x-4 top-1/2 z-[90] mx-auto max-h-[88svh] max-w-3xl -translate-y-1/2 overflow-y-auto overscroll-contain rounded-3xl border border-[var(--border-strong)] bg-[#FFFDF9] p-6 shadow-[0_32px_90px_-24px_rgba(28,23,21,0.3)] sm:p-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={project.accent}>
                        {project.number} · {project.status}
                      </Badge>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {project.category}
                      </span>
                    </div>
                    <Dialog.Title className="font-display text-2xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-3xl">
                      {project.name}
                    </Dialog.Title>
                    <Dialog.Description className="text-sm text-[var(--text-secondary)]">
                      {project.tagline}
                    </Dialog.Description>
                  </div>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Close project details"
                      className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-slate-50 text-[var(--text-secondary)] transition-colors hover:border-[var(--border-primary)] hover:text-[var(--accent-primary)]"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="mt-6 space-y-6">
                  <ProjectMockup mockup={project.mockup} />

                  <div className="space-y-3">
                    <h3 className="font-mono text-xs font-medium tracking-[0.16em] text-[var(--accent-primary)] uppercase">
                      Overview
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                      {project.detailedOverview}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#F7F3ED] p-5">
                    <h3 className="font-mono text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                      Problem Statement
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.problem}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="space-y-3">
                      <h3 className="flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase">
                        <Layers className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                        Architecture
                      </h3>
                      <ul className="space-y-2.5">
                        {project.architectureHighlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h3 className="flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" aria-hidden="true" />
                        Key Features
                      </h3>
                      <ul className="space-y-2.5">
                        {project.keyFeatures.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-tertiary)]"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-3 border-t border-[var(--border-subtle)] pt-5">
                    <h3 className="font-mono text-xs tracking-[0.16em] text-[var(--text-muted)] uppercase">
                      Technologies Used
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} tone="neutral">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                    {project.liveDemoUrl ? (
                      <Button asChild variant="primary" size="md">
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </Button>
                    ) : (
                      <span className="inline-flex h-11 items-center rounded-full border border-dashed border-[var(--border-strong)] px-4 font-mono text-xs text-[var(--text-muted)]">
                        Live demo URL pending (editable in data/projects.ts)
                      </span>
                    )}

                    {project.githubUrl ? (
                      <Button asChild variant="secondary" size="md">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <GithubIcon className="h-4 w-4" aria-hidden="true" />
                          View Source
                        </a>
                      </Button>
                    ) : (
                      <span className="inline-flex h-11 items-center rounded-full border border-dashed border-[var(--border-strong)] px-4 font-mono text-xs text-[var(--text-muted)]">
                        GitHub link pending (editable in data/projects.ts)
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
