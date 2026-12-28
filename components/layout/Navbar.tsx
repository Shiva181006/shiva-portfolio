"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import { personalInfo } from "@/data/personal";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(
    () => navigationItems.map((item) => item.id),
    [],
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 right-0 left-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto flex h-14 max-w-[1280px] items-center justify-between rounded-2xl border px-3.5 transition-all duration-300 sm:h-[60px] sm:px-4",
          scrolled
            ? "border-[var(--border-strong)] bg-white/92 shadow-[var(--shadow-nav)] backdrop-blur-xl"
            : "border-[var(--border-subtle)] bg-white/76 shadow-[0_1px_2px_rgba(23,20,18,0.03)] backdrop-blur-lg",
        )}
      >
        {/* Wordmark */}
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "#home")}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          aria-label={`${personalInfo.name} — Home`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#171412] font-mono text-xs font-semibold text-white transition-transform duration-200 group-hover:scale-105">
            {personalInfo.monogram}
          </span>
          <span className="font-display text-sm font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {personalInfo.firstName}{" "}
            <span className="font-normal text-[var(--text-muted)]">
              {personalInfo.lastName}
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 rounded-xl bg-[#F4F0EA]/80 p-1 lg:flex">
          {navigationItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative z-10 inline-flex items-center rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                    isActive
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-surface"
                      className="absolute inset-0 -z-10 rounded-lg bg-[var(--accent-primary)] shadow-[0_2px_8px_-2px_rgba(232,80,58,0.5)]"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            variant="secondary"
            size="sm"
            className="hidden rounded-lg sm:inline-flex"
          >
            <a
              href={personalInfo.resume.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
              Resume
            </a>
          </Button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-strong)] bg-white text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 -z-10 bg-[#171412]/25 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2 max-w-[1280px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-white p-3 shadow-[0_24px_50px_-20px_rgba(23,20,18,0.22)] lg:hidden"
            >
              <ul className="space-y-0.5">
                {navigationItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => scrollToSection(e, item.href)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-[var(--tint-primary)] text-[var(--accent-primary)]"
                            : "text-[var(--text-secondary)] hover:bg-[#F4F0EA] hover:text-[var(--text-primary)]",
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                <Button asChild variant="primary" size="md" className="w-full rounded-xl">
                  <a
                    href={personalInfo.resume.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    {personalInfo.resume.label}
                  </a>
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
