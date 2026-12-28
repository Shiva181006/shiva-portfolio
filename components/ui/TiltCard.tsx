"use client";

import { useRef } from "react";
import Tilt from "react-parallax-tilt";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  spotlight?: boolean;
}

export function TiltCard({
  children,
  className,
  spotlight = false,
}: TiltCardProps) {
  const reducedMotion = useReducedMotionPreference();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = wrapperRef.current;
    if (!el || reducedMotion) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <Tilt
      tiltEnable={!reducedMotion}
      tiltMaxAngleX={7}
      tiltMaxAngleY={7}
      perspective={1100}
      transitionSpeed={1100}
      scale={reducedMotion ? 1 : 1.015}
      glareEnable={false}
      className={cn("group/tilt h-full", className)}
    >
      <div
        ref={wrapperRef}
        onMouseMove={handleMouseMove}
        className="relative h-full overflow-hidden rounded-[inherit]"
      >
        {children}

        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{
              background: spotlight
                ? "radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 138, 117, 0.2), transparent 68%)"
                : "radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), rgba(232, 80, 58, 0.14), transparent 68%)",
            }}
          />
        )}
      </div>
    </Tilt>
  );
}
