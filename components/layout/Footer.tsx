"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { PageContainer } from "@/components/layout/PageContainer";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const lenis = useLenis();
  const reducedMotion = useReducedMotionPreference();
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>("");
  const year = new Date().getFullYear();

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(formatted.toUpperCase());
      } catch {
        setIstTime("");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleWordmarkMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !wordmarkRef.current) return;
    const rect = wordmarkRef.current.getBoundingClientRect();
    wordmarkRef.current.style.setProperty("--fx", `${event.clientX - rect.left}px`);
    wordmarkRef.current.style.setProperty("--fy", `${event.clientY - rect.top}px`);
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[#F2EEE8]/26 pt-12 pb-6 text-[var(--text-primary)] sm:pt-16 sm:pb-8">
      <PageContainer className="relative z-10 space-y-8">
        {/* Frosted editorial card matching the rest of the portfolio seamlessly */}
        <div className="surface-card rounded-2xl p-6 sm:rounded-[2rem] sm:p-10 lg:p-12">
          {/* Top live status + Back-to-top strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-tertiary)] bg-[var(--tint-tertiary)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--accent-tertiary)]">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-tertiary)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-tertiary)]" />
                </span>
                {personalInfo.availability.active
                  ? "Open to Software & AI Roles"
                  : "Available"}
              </span>

              {istTime && (
                <span className="font-mono text-[11px] tracking-[0.06em] text-[var(--text-muted)] tabular-nums">
                  Kanpur, IN &middot; {istTime} IST
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[#F9F7F4] px-4 py-1.5 font-mono text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Center editorial invitation + crisp navigation columns */}
          <div className="grid grid-cols-1 gap-10 pt-8 sm:pt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="space-y-6 lg:col-span-7">
              <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.3rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-[var(--text-primary)]">
                Let&apos;s build something{" "}
                <span className="font-editorial font-normal italic text-[var(--accent-primary)]">
                  worth shipping.
                </span>
              </h2>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[var(--accent-primary)] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(232,80,58,0.55)] transition-all hover:bg-[var(--accent-primary-hover)] active:scale-[0.98]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Email copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>{personalInfo.email}</span>
                    </>
                  )}
                </button>

                <a
                  href={personalInfo.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[#171412] px-5 py-3 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-primary)]"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
              <nav aria-label="Footer navigation">
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Index
                </p>
                <ul className="mt-4 space-y-2.5">
                  {navigationItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Work
                </p>
                <ul className="mt-4 space-y-2.5">
                  {projects.map((project) => (
                    <li key={project.id}>
                      <a
                        href={`#project-${project.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                      >
                        <span className="font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                          {project.number}
                        </span>
                        <span>{project.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  Social
                </p>
                <div className="mt-4">
                  <SocialLinks
                    links={personalInfo.socials.filter((s) => s.id !== "email")}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive full-width display wordmark floating directly over the live 3D starfield */}
        <div
          ref={wordmarkRef}
          onMouseMove={handleWordmarkMove}
          className="group/word relative overflow-hidden pt-2 pb-1 select-none"
          aria-hidden="true"
        >
          <p className="text-center font-display text-[clamp(1.85rem,8.2vw,8.2rem)] leading-[0.9] font-bold tracking-[-0.055em] whitespace-nowrap text-[#171412]/[0.09] transition-colors duration-300 group-hover/word:text-[#171412]/[0.14]">
            SHIVA KASAUDHAN
            <span className="text-[var(--accent-primary)]">.</span>
          </p>

          {!reducedMotion && (
            <p
              className="pointer-events-none absolute inset-x-0 top-2 text-center font-display text-[clamp(1.85rem,8.2vw,8.2rem)] leading-[0.9] font-bold tracking-[-0.055em] whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover/word:opacity-100"
              style={{
                background:
                  "radial-gradient(280px circle at var(--fx, 50%) var(--fy, 50%), #E8503A 0%, #B85D2B 42%, rgba(23,20,18,0.14) 76%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              SHIVA KASAUDHAN
              <span>.</span>
            </p>
          )}
        </div>

        {/* Minimal copyright strip */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-5 text-center font-mono text-[11px] text-[var(--text-muted)] sm:flex-row sm:text-left">
          <p>&copy; {year} {personalInfo.name}. All rights reserved.</p>
          <p>Next.js 16 &middot; TypeScript &middot; Three.js &middot; Lenis</p>
        </div>
      </PageContainer>
    </footer>
  );
}
