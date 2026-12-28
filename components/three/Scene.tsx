"use client";

import dynamic from "next/dynamic";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { SceneFallback } from "@/components/three/SceneFallback";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <SceneFallback isLoading />,
});

export function Scene() {
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotionPreference();

  if (reducedMotion) {
    return <SceneFallback />;
  }

  if (!webglSupported) {
    return <SceneFallback isLoading />;
  }

  return <HeroScene />;
}
