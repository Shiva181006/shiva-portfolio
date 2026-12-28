"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

interface StarNode {
  x: number;
  y: number;
  z: number;
  radius: number;
  speed: number;
  color: string;
  alpha: number;
}

const PALETTE = [
  "232, 80, 58", // Vermilion Coral
  "20, 90, 82", // Botanical Pine
  "184, 93, 43", // Warm Terracotta
  "23, 20, 18", // Espresso Ink
];

export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let pointerScreenX = -9999;
    let pointerScreenY = -9999;
    let pointerActive = false;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;

    const createStars = (count: number): StarNode[] =>
      Array.from({ length: count }, (_, idx) => ({
        x: (Math.random() - 0.5) * 2.2,
        y: (Math.random() - 0.5) * 2.2,
        z: Math.random() * 0.95 + 0.05,
        radius: Math.random() * 1.65 + 1.05,
        speed: Math.random() * 0.0005 + 0.0003,
        color: PALETTE[idx % PALETTE.length] ?? "23, 20, 18",
        alpha: Math.random() * 0.35 + 0.45,
      }));

    let stars: StarNode[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const desiredCount = width < 768 ? 40 : 78;
      if (stars.length !== desiredCount) {
        stars = createStars(desiredCount);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerActive = true;
      pointerScreenX = event.clientX;
      pointerScreenY = event.clientY;
      targetMouseX = (event.clientX / Math.max(width, 1) - 0.5) * 2;
      targetMouseY = (event.clientY / Math.max(height, 1) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const onScroll = () => {
      const current = window.scrollY;
      const delta = current - lastScrollY;
      lastScrollY = current;
      scrollVelocity += Math.max(-45, Math.min(45, delta)) * 0.0001;
    };

    const draw = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.045;
      mouseY += (targetMouseY - mouseY) * 0.045;
      scrollVelocity *= 0.92;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const spread = Math.max(width, height) * 0.68;
      const projected: Array<{
        x: number;
        y: number;
        depth: number;
        color: string;
        r: number;
        a: number;
      }> = [];

      for (const star of stars) {
        star.z -= star.speed + Math.abs(scrollVelocity) * 0.65;
        if (star.z <= 0.04) {
          star.z = 1;
          star.x = (Math.random() - 0.5) * 2.2;
          star.y = (Math.random() - 0.5) * 2.2;
        }

        const scale = 1 / (star.z + 0.28);
        const px =
          cx + (star.x - mouseX * 0.16 * (1 - star.z)) * spread * scale * 0.58;
        const py =
          cy + (star.y - mouseY * 0.16 * (1 - star.z)) * spread * scale * 0.58;

        if (px < -40 || px > width + 40 || py < -40 || py > height + 40) continue;

        const depthFactor = 1 - star.z;
        const r = star.radius * (0.7 + depthFactor * 1.25);
        const a = star.alpha * Math.min(1, depthFactor * 1.55);

        projected.push({ x: px, y: py, depth: depthFactor, color: star.color, r, a });
      }

      // Crisp constellation links between nearby depth stars
      const maxDist = width < 768 ? 105 : 148;
      const maxDistSq = maxDist * maxDist;
      ctx.lineWidth = 0.85;

      for (let i = 0; i < projected.length; i++) {
        const a = projected[i]!;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < maxDistSq) {
            const linkAlpha =
              (1 - Math.sqrt(dSq) / maxDist) * 0.3 * Math.min(a.depth, b.depth) * 1.5;
            if (linkAlpha > 0.02) {
              const strokeColor =
                a.color === "232, 80, 58" || b.color === "232, 80, 58"
                  ? "232, 80, 58"
                  : a.color === "20, 90, 82" || b.color === "20, 90, 82"
                    ? "20, 90, 82"
                    : "23, 20, 18";
              ctx.strokeStyle = `rgba(${strokeColor}, ${Math.min(linkAlpha, 0.36).toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }

      // Interactive coral cursor constellation tether
      if (pointerActive && width >= 768) {
        const cursorRange = 175;
        const cursorRangeSq = cursorRange * cursorRange;
        ctx.lineWidth = 0.9;
        for (const p of projected) {
          const dx = p.x - pointerScreenX;
          const dy = p.y - pointerScreenY;
          const dSq = dx * dx + dy * dy;
          if (dSq < cursorRangeSq) {
            const alpha = (1 - Math.sqrt(dSq) / cursorRange) * 0.34;
            ctx.strokeStyle = `rgba(232, 80, 58, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pointerScreenX, pointerScreenY);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      // Crisp 3D stars with soft luminous halo
      for (const p of projected) {
        ctx.fillStyle = `rgba(${p.color}, ${Math.min(p.a, 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (p.depth > 0.5 && p.color !== "23, 20, 18") {
          ctx.fillStyle = `rgba(${p.color}, ${(p.a * 0.26).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
