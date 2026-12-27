"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { ArrowUpRight, RotateCw } from "lucide-react";
import { TerminalCube } from "@/components/three/FloatingCore";
import { CUBE_FACES } from "@/components/three/cubeFaces";
import { SceneFallback } from "@/components/three/SceneFallback";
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

  if (contextLost) {
    return <SceneFallback />;
  }

  const handleCycle = () => {
    setActiveIndex((prev) => (prev + 1) % CUBE_FACES.length);
  };

  return (
    <CanvasErrorBoundary fallback={<SceneFallback />}>
      <div className="relative mx-auto w-full max-w-[440px] space-y-4">
        {/* 3D IDE Glass Cube Stage */}
        <div
          className="relative aspect-square w-full max-h-[380px] mx-auto"
          role="img"
          aria-label="Interactive 3D Terminal Glass Cube displaying DocuCheck, HireLens AI, Loop Learn, stack, stats, and contact details"
        >
          <div
            className="pointer-events-none absolute inset-8 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(232,80,58,0.18),rgba(20,90,82,0.08)_58%,transparent_76%)] blur-2xl"
            aria-hidden="true"
          />

          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0, 0.12, 4.9], fov: 38 }}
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
              onCycleFace={handleCycle}
              scrollProgressRef={scrollProgressRef}
            />

            <ContactShadows
              position={[0, -1.48, 0]}
              opacity={0.28}
              scale={5.2}
              blur={2.4}
              far={3.2}
              color="#29201C"
            />
          </Canvas>
        </div>

        {/* Crisp Interactive Face Switcher Control Bar */}
        <div className="surface-card rounded-2xl p-3.5 sm:p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
            <div className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeFace.accent }}
                aria-hidden="true"
              />
              <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {activeFace.label}
              </span>
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                Face 0{activeIndex + 1}/06
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCycle}
                aria-label="Flip cube to next face"
                className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[#F9F7F4] px-2.5 font-mono text-[10px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
              >
                <RotateCw className="h-3 w-3" aria-hidden="true" />
                Flip
              </button>
              <a
                href={activeFace.href}
                className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#171412] px-3 font-mono text-[10px] font-medium text-white transition-colors hover:bg-[var(--accent-primary)]"
              >
                {activeFace.ctaLabel}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {CUBE_FACES.map((face, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={face.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "cursor-pointer rounded-lg px-2 py-1.5 font-mono text-[10px] font-medium transition-all",
                    isSelected
                      ? "bg-[var(--accent-primary)] text-white shadow-[0_2px_8px_-2px_rgba(232,80,58,0.45)]"
                      : "bg-[#F4F0EA] text-[var(--text-secondary)] hover:bg-[#EAE3D8] hover:text-[var(--text-primary)]",
                  )}
                >
                  {face.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </CanvasErrorBoundary>
  );
}
