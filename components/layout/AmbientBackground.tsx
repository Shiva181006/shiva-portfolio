"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { StarfieldCanvas } from "@/components/layout/StarfieldCanvas";

export function AmbientBackground() {
  const reducedMotion = useReducedMotionPreference();
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !auraRef.current) return;
      auraRef.current.style.setProperty("--bx", `${event.clientX}px`);
      auraRef.current.style.setProperty("--by", `${event.clientY}px`);
      auraRef.current.style.opacity = "1";
    };

    const handlePointerLeave = () => {
      if (auraRef.current) {
        auraRef.current.style.opacity = "0";
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#ECE5DA]"
      aria-hidden="true"
    >
      {/* Slowly drifting Vermilion Coral mesh orb (top-left) */}
      <div
        className="animate-aurora-one absolute -top-[12%] -left-[8%] h-[54vw] max-h-[700px] min-h-[340px] w-[54vw] max-w-[700px] min-w-[340px] rounded-full blur-[76px]"
        style={{
          background:
            "radial-gradient(circle, rgba(232, 80, 58, 0.34) 0%, rgba(232, 80, 58, 0.14) 48%, transparent 72%)",
        }}
      />

      {/* Slowly drifting Botanical Pine mesh orb (mid-right) */}
      <div
        className="animate-aurora-two absolute top-[24%] -right-[10%] h-[50vw] max-h-[660px] min-h-[320px] w-[50vw] max-w-[660px] min-w-[320px] rounded-full blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, rgba(20, 90, 82, 0.28) 0%, rgba(20, 90, 82, 0.11) 50%, transparent 74%)",
        }}
      />

      {/* Slowly drifting Warm Terracotta Bronze orb (bottom-center) */}
      <div
        className="animate-aurora-three absolute -bottom-[14%] left-[22%] h-[48vw] max-h-[640px] min-h-[300px] w-[48vw] max-w-[640px] min-w-[300px] rounded-full blur-[80px]"
        style={{
          background:
            "radial-gradient(circle, rgba(184, 93, 43, 0.28) 0%, rgba(244, 162, 97, 0.14) 48%, transparent 74%)",
        }}
      />

      {/* Ultra-lightweight 3D perspective starfield + constellation depth layer */}
      <StarfieldCanvas />

      {/* Soft cursor-tracking editorial light halo (desktop mouse only) */}
      {!reducedMotion && (
        <div
          ref={auraRef}
          className="absolute inset-0 opacity-0 transition-opacity duration-500"
          style={{
            background:
              "radial-gradient(460px circle at var(--bx, 50%) var(--by, 50%), rgba(232, 80, 58, 0.085), transparent 68%)",
          }}
        />
      )}

      {/* Fine architectural grid lines masked subtly */}
      <div
        className="absolute inset-0 opacity-[0.88]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(23, 20, 18, 0.068) 1px, transparent 1px), linear-gradient(to bottom, rgba(23, 20, 18, 0.068) 1px, transparent 1px)",
          backgroundSize: "76px 76px",
          maskImage:
            "radial-gradient(ellipse 96% 90% at 50% 42%, #000 45%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 96% 90% at 50% 42%, #000 45%, transparent 100%)",
        }}
      />

      {/* Ultra-fine editorial paper grain */}
      <div
        className="absolute inset-0 opacity-[0.028] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "240px 240px",
        }}
      />
    </div>
  );
}
