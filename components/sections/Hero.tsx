"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Scene } from "@/components/three/Scene";
import { MOTION_EASE } from "@/lib/constants";

export function Hero() {
  const heroSocials = personalInfo.socials.filter((s) => s.id !== "email");

  return (
    <section
      id="home"
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-[linear-gradient(180deg,#FFFDFB_0%,#F8F4EE_100%)] pt-22 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Subtle architectural dot grid + vibrant warm studio glows */}
      <div
        className="dot-grid-masked pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 right-[5%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(232,80,58,0.16),rgba(251,146,60,0.08)_46%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[4%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(20,90,82,0.08),transparent_68%)] blur-3xl"
        aria-hidden="true"
      />

      <PageContainer className="relative z-10 my-auto py-4 sm:py-8 lg:py-10">
        <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left column — Bold modern product headline */}
          <div className="space-y-4 sm:space-y-6 lg:col-span-6">
            {personalInfo.availability.active && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: MOTION_EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white px-3.5 py-1.5 shadow-[0_1px_3px_rgba(23,20,18,0.06)]"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-tertiary)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-tertiary)]" />
                </span>
                <span className="font-mono text-[11px] font-medium text-[var(--text-secondary)]">
                  {personalInfo.availability.label}
                </span>
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: MOTION_EASE }}
              className="font-display text-[2.15rem] leading-[1.03] font-semibold tracking-[-0.038em] text-[var(--text-primary)] sm:text-[3.5rem] lg:text-[4rem] xl:text-[4.45rem]"
            >
              Engineering{" "}
              <span className="bg-[linear-gradient(120deg,#E8503A_0%,#D9482F_55%,#B85D2B_100%)] bg-clip-text text-transparent">
                Intelligent
              </span>{" "}
              Digital Experiences.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2, ease: MOTION_EASE }}
              className="max-w-lg text-[15px] leading-[1.68] text-[var(--text-secondary)] sm:text-[17px] sm:leading-[1.7]"
            >
              {personalInfo.heroSubheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3, ease: MOTION_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Button asChild variant="primary" size="lg" className="rounded-xl">
                <a href="#projects">
                  Explore My Work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>

              <Button asChild variant="secondary" size="lg" className="rounded-xl">
                <a
                  href={personalInfo.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  {personalInfo.resume.label}
                </a>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.42 }}
              className="pt-1"
            >
              <SocialLinks links={heroSocials} />
            </motion.div>
          </div>

          {/* Right column — Interactive 3D Recruiter Constellation Globe */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.16, ease: MOTION_EASE }}
            className="lg:col-span-6"
          >
            <Scene />
            <p className="mt-2.5 text-center font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
              Drag to rotate freely · Click or use tabs to flip
            </p>
          </motion.div>
        </div>
      </PageContainer>

      {/* Crisp bottom proof strip */}
      <PageContainer className="relative z-10 mt-4">
        <div className="surface-card flex flex-col items-start justify-between gap-3 rounded-2xl px-4 py-3.5 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:gap-x-8">
            {[
              { value: "8.46/10", label: "MCA Honours" },
              { value: "200+", label: "LeetCode DSA" },
              { value: "65", label: "Tests in DocuCheck" },
            ].map((item) => (
              <div key={item.label} className="flex items-baseline gap-2">
                <span className="font-mono text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                  {item.value}
                </span>
                <span className="text-xs text-[var(--text-muted)]">{item.label}</span>
              </div>
            ))}
          </div>

          <a
            href="#about"
            className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
          >
            <span>Scroll to explore</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </PageContainer>
    </section>
  );
}
