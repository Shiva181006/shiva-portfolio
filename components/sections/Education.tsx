"use client";

import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import { educationList, journeyTimeline } from "@/data/education";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

const kindMeta = {
  education: { icon: GraduationCap, tone: "cyan" as const },
  achievement: { icon: Award, tone: "lime" as const },
  project: { icon: BadgeCheck, tone: "violet" as const },
  certification: { icon: BadgeCheck, tone: "violet" as const },
};

export function Education() {
  return (
    <section
      id="journey"
      className="relative border-t border-[var(--border-subtle)] bg-[#FAF8F5]/20 py-14 sm:py-16 lg:py-20"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sticky left chapter header + degree summary */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <ScrollReveal>
              <SectionHeading
                index="04"
                eyebrow="Education & Journey"
                title="Academic foundation and key milestones."
                description="Scroll to step through each degree, honor, and technical milestone."
              />
            </ScrollReveal>

            <div className="space-y-4">
              {educationList.map((edu, idx) => (
                <ScrollReveal key={edu.id} delay={idx * 0.06}>
                  <TiltCard className="rounded-3xl">
                    <article className="surface-card rounded-3xl p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge tone={idx === 0 ? "cyan" : "violet"}>
                          {edu.period}
                        </Badge>
                        <span className="font-mono text-xs font-semibold text-[var(--accent-tertiary)] tabular-nums">
                          {edu.cgpa}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {edu.institution}
                      </p>
                      {edu.honors && (
                        <p className="mt-1 font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                          {edu.honors}
                        </p>
                      )}
                    </article>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right sticky-stacking milestone cards */}
          <div className="relative space-y-5 lg:col-span-7">
            {journeyTimeline.map((entry, idx) => {
              const meta = kindMeta[entry.kind];
              const Icon = meta.icon;

              return (
                <div
                  key={entry.id}
                  className="relative lg:sticky"
                  style={{
                    top: `${96 + idx * 14}px`,
                    zIndex: 10 + idx,
                  }}
                >
                  <TiltCard className="rounded-2xl sm:rounded-3xl">
                    <article
                      className={cn(
                        "rounded-2xl border p-4 shadow-[0_14px_34px_-22px_rgba(23,20,18,0.16)] sm:rounded-3xl sm:p-6 lg:p-7",
                        idx % 2 === 0
                          ? "border-[var(--border-subtle)] bg-white"
                          : "border-[var(--border-primary)]/20 bg-[#FFF8F5]",
                      )}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--tint-primary)] text-[var(--accent-primary)]">
                            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>
                          <div>
                            <span className="font-mono text-[11px] font-semibold text-[var(--accent-primary)]">
                              {entry.period}
                            </span>
                            <p className="font-mono text-[10px] text-[var(--text-muted)]">
                              Step 0{idx + 1} / 0{journeyTimeline.length}
                            </p>
                          </div>
                        </div>
                        {entry.meta && <Badge tone={meta.tone}>{entry.meta}</Badge>}
                      </div>

                      <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[var(--text-primary)] sm:text-xl">
                        {entry.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">
                        {entry.organization}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {entry.description}
                      </p>
                    </article>
                  </TiltCard>
                </div>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
