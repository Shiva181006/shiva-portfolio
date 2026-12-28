import {
  BrainCircuit,
  Code2,
  Compass,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { skillCategories } from "@/data/skills";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Code2,
  frontend: Layout,
  backend: Server,
  ai: BrainCircuit,
  databases: Database,
  tools: Wrench,
  fundamentals: Compass,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="relative border-t border-[var(--border-subtle)] bg-[#F2EEE8]/26 py-14 sm:py-16 lg:py-20"
    >
      <PageContainer className="space-y-10">
        <ScrollReveal>
          <SectionHeading
            index="03"
            eyebrow="Technical Ecosystem"
            title="Languages, frameworks, AI APIs, and core tools."
            description="Grouped by architectural layer rather than arbitrary percentage bars — reflecting the real stack behind my projects."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const isSpotlight = category.id === "ai";

            return (
              <ScrollReveal
                key={category.id}
                delay={idx * 0.04}
                className={cn(
                  category.span === "wide" && "md:col-span-2 lg:col-span-2",
                )}
              >
                <TiltCard
                  spotlight={isSpotlight}
                  className="rounded-2xl sm:rounded-3xl"
                >
                  <div
                    className={cn(
                      "flex h-full flex-col justify-start rounded-2xl p-5 transition-shadow duration-300 sm:rounded-3xl sm:p-7",
                      isSpotlight
                        ? "border border-white/10 bg-[#151210] text-white shadow-[0_24px_54px_-24px_rgba(23,20,18,0.45)]"
                        : "surface-card surface-card-interactive",
                    )}
                  >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
                          isSpotlight &&
                            "border-[#E8503A]/40 bg-[#E8503A]/20 text-[#FF8A75]",
                          !isSpotlight &&
                            category.accent === "cyan" &&
                            "border-[var(--border-primary)] bg-[var(--tint-primary)] text-[var(--accent-primary)]",
                          !isSpotlight &&
                            category.accent === "violet" &&
                            "border-[var(--border-secondary)] bg-[var(--tint-secondary)] text-[var(--accent-secondary)]",
                          !isSpotlight &&
                            category.accent === "lime" &&
                            "border-[var(--border-tertiary)] bg-[var(--tint-tertiary)] text-[var(--accent-tertiary)]",
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p
                          className={cn(
                            "font-mono text-[10px] tracking-[0.12em] uppercase",
                            isSpotlight ? "text-[#FF8A75]" : "text-[var(--text-muted)]",
                          )}
                        >
                          Layer {category.index}
                        </p>
                        <h3
                          className={cn(
                            "font-display text-lg font-semibold",
                            isSpotlight ? "text-white" : "text-[var(--text-primary)]",
                          )}
                        >
                          {category.title}
                        </h3>
                      </div>
                    </div>

                    <p
                      className={cn(
                        "mt-4 text-sm leading-relaxed",
                        isSpotlight ? "text-[#CFC6BF]" : "text-[var(--text-secondary)]",
                      )}
                    >
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={cn(
                          "rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors",
                          isSpotlight
                            ? "border-white/15 bg-white/[0.08] text-white hover:border-[#E8503A] hover:bg-[#E8503A]/25"
                            : "border-[var(--border-subtle)] bg-[#F9F7F4] text-[var(--text-primary)] hover:border-[var(--border-primary)] hover:bg-[var(--tint-primary)] hover:text-[#C63B27]",
                        )}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
