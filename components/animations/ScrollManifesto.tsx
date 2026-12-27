"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScrollManifestoProps {
  text: string;
  accentWord?: string;
  className?: string;
}

export function ScrollManifesto({
  text,
  accentWord,
  className,
}: ScrollManifestoProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const wordEls = gsap.utils.toArray<HTMLElement>("[data-manifesto-word]");
        if (wordEls.length === 0) return;

        gsap.fromTo(
          wordEls,
          { opacity: 0.16 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 82%",
              end: "bottom 42%",
              scrub: 0.4,
            },
          },
        );
      }, containerRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <p
      ref={containerRef}
      className={cn(
        "font-display text-2xl leading-[1.22] font-medium tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.85rem]",
        className,
      )}
    >
      {words.map((word, idx) => {
        const cleaned = word.replace(/[.,;—]/g, "");
        const isAccent =
          accentWord && cleaned.toLowerCase() === accentWord.toLowerCase();

        return (
          <span key={`${word}-${idx}`}>
            <span
              data-manifesto-word
              className={cn(
                "inline-block transition-colors",
                isAccent &&
                  "font-editorial font-normal italic text-[var(--accent-primary)]",
              )}
            >
              {word}
            </span>
            {idx < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
