import { Award, ExternalLink, ShieldCheck, Trophy } from "lucide-react";
import { achievements, certifications } from "@/data/achievements";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { TiltCard } from "@/components/ui/TiltCard";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="relative border-t border-[var(--border-subtle)] bg-[#F2EEE8]/55 py-14 sm:py-16 lg:py-20"
    >
      <PageContainer className="space-y-12">
        <div className="space-y-8">
          <ScrollReveal>
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent-tertiary)] uppercase">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                Achievements
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                Honors &amp; academic recognitions
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.04}>
                <TiltCard className="rounded-2xl">
                  <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[var(--border-tertiary)]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone={item.featured ? "lime" : "neutral"}>
                          {item.badge}
                        </Badge>
                        <Award className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-base font-semibold leading-snug text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                    <p className="mt-4 font-mono text-[11px] text-[var(--text-muted)]">
                      {item.issuer} · {item.category}
                    </p>
                  </div>
                </TiltCard>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div className="space-y-8 border-t border-[var(--border-subtle)] pt-12">
          <ScrollReveal>
            <div className="space-y-2">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-[var(--accent-secondary)] uppercase">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Certifications
              </p>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-3xl">
                Verified credentials
              </h3>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => {
              const card = (
                <TiltCard className="rounded-2xl">
                  <div className="surface-card group flex h-full flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[var(--border-secondary)]">
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <Badge tone="violet">{cert.badge}</Badge>
                        {cert.verifyUrl && (
                          <ExternalLink
                            className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <h4 className="font-display text-sm font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)]">
                        {cert.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                        {cert.description}
                      </p>
                    </div>
                    <p className="mt-4 font-mono text-[11px] text-[var(--text-muted)]">
                      {cert.issuer}
                    </p>
                  </div>
                </TiltCard>
              );

              return (
                <ScrollReveal key={cert.id} delay={idx * 0.035}>
                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full rounded-2xl"
                      aria-label={`View certificate for ${cert.title} by ${cert.issuer}`}
                    >
                      {card}
                    </a>
                  ) : (
                    card
                  )}
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
