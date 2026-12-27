"use client";

import { ArrowUp } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { PageContainer } from "@/components/layout/PageContainer";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[var(--border-subtle)] bg-white py-12">
      <PageContainer className="space-y-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-display text-sm font-semibold text-[var(--text-primary)]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#171412] font-mono text-[11px] font-semibold text-white">
                {personalInfo.monogram}
              </span>
              <span>{personalInfo.name}</span>
            </a>
            <p className="text-xs text-[var(--text-muted)]">
              Full-Stack Developer &amp; AI Application Developer
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <SocialLinks links={personalInfo.socials.filter((s) => s.id !== "email")} />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-[var(--text-muted)]">
            &copy; {year} {personalInfo.name}. Built with Next.js 16, TypeScript, Lenis &amp; Three.js.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[#F9F7F4] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
          >
            Back to top
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </PageContainer>
    </footer>
  );
}
