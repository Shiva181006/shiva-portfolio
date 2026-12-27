import Image from "next/image";
import { GraduationCap, Quote } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { educationList } from "@/data/education";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function About() {
  const mca = educationList[0];

  return (
    <section
      id="about"
      className="relative border-t border-[var(--border-subtle)] bg-[#F2EEE8] py-20 lg:py-28"
    >
      <PageContainer className="space-y-12">
        <ScrollReveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="Full-stack engineering grounded in clarity and reliability."
            description="Computer science fundamentals paired with practical React, Node.js, and Google Gemini API workflows."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Portrait card */}
          <ScrollReveal className="lg:col-span-4">
            <div className="surface-card flex h-full flex-col overflow-hidden rounded-3xl p-3.5">
              <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#FAF8F5]">
                <Image
                  src="/images/profile.jpg"
                  alt="Portrait of Shiva Kasaudhan"
                  fill
                  sizes="(max-width: 1024px) 100vw, 360px"
                  className="object-cover object-top"
                  priority={false}
                />
              </div>
              <div className="flex items-center justify-between gap-3 px-2 pt-4 pb-1.5">
                <div>
                  <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {personalInfo.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {personalInfo.location}
                  </p>
                </div>
                <span className="rounded-lg bg-[var(--accent-primary)] px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
                  MCA &apos;26
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Bio + KPI + Vivid Coral Quote */}
          <div className="grid grid-cols-1 gap-5 lg:col-span-8">
            <ScrollReveal delay={0.05}>
              <div className="surface-card space-y-4 rounded-3xl p-6 sm:p-8">
                {personalInfo.bioParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm leading-[1.78] text-[var(--text-secondary)] sm:text-[15.5px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {personalInfo.highlights.map((stat) => (
                  <div
                    key={stat.label}
                    className="surface-card surface-card-interactive rounded-2xl p-4 sm:p-5"
                  >
                    <p className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] tabular-nums sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--accent-primary)] uppercase">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--text-muted)]">
                      {stat.detail}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.14}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Vivid coral accent statement card */}
                <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#E8503A_0%,#C9422B_100%)] p-6 text-white shadow-[0_18px_40px_-20px_rgba(232,80,58,0.55)]">
                  <Quote className="h-5 w-5 text-white/75" aria-hidden="true" />
                  <p className="mt-3 font-display text-base leading-relaxed font-medium">
                    &ldquo;{personalInfo.philosophy.quote}&rdquo;
                  </p>
                </div>

                {mca && (
                  <div className="surface-card flex items-start gap-3.5 rounded-3xl p-6">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#171412] text-white">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {mca.shortDegree}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {mca.institution}
                      </p>
                      <p className="mt-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {mca.period} · CGPA {mca.cgpa}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* 3 Engineering pillar cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {personalInfo.philosophy.pillars.map((pillar, idx) => (
            <ScrollReveal key={pillar.id} delay={0.05 * idx}>
              <div className="surface-card surface-card-interactive flex h-full flex-col gap-3 rounded-2xl p-6">
                <span className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                  {pillar.index}
                </span>
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
