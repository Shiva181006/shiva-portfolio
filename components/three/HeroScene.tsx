"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { TerminalCube } from "@/components/three/FloatingCore";
import { CUBE_FACES } from "@/components/three/cubeFaces";
import { SceneFallback } from "@/components/three/SceneFallback";
import { TiltCard } from "@/components/ui/TiltCard";
import { cn } from "@/lib/utils";

interface BoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  BoundaryState
> {
  override state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function HeroScene() {
  const [contextLost, setContextLost] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [presetVersion, setPresetVersion] = useState(0);
  const scrollProgressRef = useRef(0);

  const activeFace = CUBE_FACES[activeIndex] ?? CUBE_FACES[0]!;

  useEffect(() => {
    const onScroll = () => {
      const heroH = Math.max(window.innerHeight, 600);
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / heroH, 0), 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSelectFace = useCallback((idx: number) => {
    setActiveIndex(idx);
    setPresetVersion((v) => v + 1);
  }, []);

  const handleCycle = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % CUBE_FACES.length);
    setPresetVersion((v) => v + 1);
  }, []);

  const handleFreeFaceChange = useCallback((idx: number) => {
    setActiveIndex(idx);
  }, []);

  if (contextLost) {
    return <SceneFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<SceneFallback />}>
      <div className="relative mx-auto w-full max-w-[460px] space-y-4">
        {/* 3D IDE Glass Cube Stage — Drag anywhere to rotate freely */}
        <div
          className="relative mx-auto aspect-square max-h-[310px] w-full cursor-grab touch-none active:cursor-grabbing sm:max-h-[420px]"
          role="img"
          aria-label="Interactive 3D Terminal Glass Cube displaying DocuCheck, HireLens AI, Loop Learn, stack, stats, and contact details"
        >
          <div
            className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(232,80,58,0.18),rgba(20,90,82,0.08)_58%,transparent_76%)] blur-2xl"
            aria-hidden="true"
          />

          {/* Seamless soft CSS ground shadow — avoids WebGL ContactShadows plane edge/line */}
          <div
            className="pointer-events-none absolute bottom-3 left-1/2 h-10 w-[56%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(41,32,28,0.22)_0%,rgba(41,32,28,0.08)_46%,transparent_74%)] blur-lg sm:bottom-4 sm:h-12"
            aria-hidden="true"
          />

          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.12, 5.0], fov: 38 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              const onLost = (event: Event) => {
                event.preventDefault();
                setContextLost(true);
              };
              canvas.addEventListener("webglcontextlost", onLost, false);
            }}
            className="relative z-10 h-full w-full"
          >
            <ambientLight intensity={0.9} color="#FFFBF7" />
            <directionalLight position={[5, 7, 6]} intensity={2.0} color="#FFFFFF" />
            <directionalLight position={[-5, 2, 4]} intensity={1.1} color="#FFE4D6" />

            <Environment resolution={128} frames={1}>
              <Lightformer
                form="rect"
                intensity={2.6}
                color="#FFFFFF"
                position={[0, 6, 3]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={[12, 8, 1]}
              />
              <Lightformer
                form="rect"
                intensity={2.0}
                color="#FFEDD5"
                position={[6, 1, 2]}
                rotation={[0, -Math.PI / 2, 0]}
                scale={[8, 6, 1]}
              />
              <Lightformer
                form="rect"
                intensity={1.5}
                color="#E2E8F0"
                position={[-6, 1, 3]}
                rotation={[0, Math.PI / 2, 0]}
                scale={[8, 6, 1]}
              />
            </Environment>

            <TerminalCube
              activeFaceIndex={activeIndex}
              presetVersion={presetVersion}
              onActiveFaceChange={handleFreeFaceChange}
              onCycleFace={handleCycle}
              scrollProgressRef={scrollProgressRef}
            />
          </Canvas>
        </div>

        {/* Crisp Interactive Face Switcher Control Bar — balanced 3×2 grid with comfortable padding */}
        <TiltCard className="rounded-2xl">
          <div className="surface-card rounded-2xl p-3.5 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--border-subtle)] pb-3 sm:gap-3 sm:pb-3.5">
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: activeFace.accent }}
                aria-hidden="true"
              />
              <span className="truncate font-display text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                {activeFace.label}
              </span>
              <span className="shrink-0 font-mono text-[10px] text-[var(--text-muted)] sm:text-[11px]">
                0{activeIndex + 1}/06
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handleCycle}
                aria-label="Flip cube to next face"
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[#F9F7F4] px-2.5 font-mono text-[10px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] sm:gap-1.5 sm:px-3 sm:text-[11px]"
              >
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                Flip
              </button>
              <a
                href={activeFace.href}
                className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#171412] px-2.5 font-mono text-[10px] font-medium whitespace-nowrap text-white transition-colors hover:bg-[var(--accent-primary)] sm:gap-1.5 sm:px-3.5 sm:text-[11px]"
              >
                {activeFace.ctaLabel}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-3.5 sm:gap-2">
            {CUBE_FACES.map((face, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={face.id}
                  type="button"
                  onClick={() => handleSelectFace(idx)}
                  className={cn(
                    "flex h-9 cursor-pointer items-center justify-center rounded-lg px-1.5 font-mono text-[10px] font-medium whitespace-nowrap transition-all sm:px-3 sm:text-[11px]",
                    isSelected
                      ? "bg-[var(--accent-primary)] text-white shadow-[0_2px_10px_-2px_rgba(232,80,58,0.5)]"
                      : "bg-[#F4F0EA] text-[var(--text-secondary)] hover:bg-[#EAE3D8] hover:text-[var(--text-primary)]",
                  )}
                >
                  {face.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
        </TiltCard>
      </div>
    </CanvasErrorBoundary>
  );
}
