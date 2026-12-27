"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROW_TOP = [
  "Full-Stack Engineering",
  "AI Applications",
  "React & Next.js",
  "Node.js & Express",
  "Google Gemini API",
  "System Reliability",
];

const ROW_BOTTOM = [
  "DocuCheck",
  "HireLens AI",
  "Loop Learn",
  "200+ LeetCode DSA",
  "8.46 MCA Honours",
  "Privacy-First Systems",
];

export function ScrollMarquee() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (topTrackRef.current) {
          gsap.fromTo(
            topTrackRef.current,
            { xPercent: -4 },
            {
              xPercent: -24,
              ease: "none",
              scrollTrigger: {
                trigger: wrapperRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.45,
              },
            },
          );
        }

        if (bottomTrackRef.current) {
          gsap.fromTo(
            bottomTrackRef.current,
            { xPercent: -22 },
            {
              xPercent: -2,
              ease: "none",
              scrollTrigger: {
                trigger: wrapperRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.45,
              },
            },
          );
        }
      }, wrapperRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-[var(--border-subtle)] bg-[#EFEAE2]/55 py-7 select-none sm:py-9"
    >
      {/* Row 1 — slides left on scroll */}
      <div
        ref={topTrackRef}
        className="flex w-max items-center gap-8 whitespace-nowrap will-change-transform sm:gap-12"
      >
        {[...ROW_TOP, ...ROW_TOP, ...ROW_TOP].map((label, idx) => (
          <span
            key={`top-${idx}`}
            className="inline-flex items-center gap-8 font-display text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:gap-12 sm:text-5xl lg:text-6xl"
          >
            <span>{label}</span>
            <span className="h-2 w-2 rounded-full bg-[var(--accent-primary)] sm:h-2.5 sm:w-2.5" />
          </span>
        ))}
      </div>

      {/* Row 2 — slides right on scroll in italic editorial serif */}
      <div
        ref={bottomTrackRef}
        className="mt-2.5 flex w-max items-center gap-8 whitespace-nowrap will-change-transform sm:mt-3.5 sm:gap-12"
      >
        {[...ROW_BOTTOM, ...ROW_BOTTOM, ...ROW_BOTTOM].map((label, idx) => (
          <span
            key={`bot-${idx}`}
            className="inline-flex items-center gap-8 font-editorial text-3xl italic tracking-[-0.01em] text-[var(--text-muted)] sm:gap-12 sm:text-5xl lg:text-6xl"
          >
            <span>{label}</span>
            <span className="h-px w-8 bg-[var(--accent-tertiary)]/55 sm:w-12" />
          </span>
        ))}
      </div>
    </div>
  );
}
