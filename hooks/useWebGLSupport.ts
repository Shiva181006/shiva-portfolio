"use client";

import { useSyncExternalStore } from "react";

let cachedSupport: boolean | null = null;

function detectWebGL(): boolean {
  if (cachedSupport !== null) return cachedSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    cachedSupport = Boolean(gl);
  } catch {
    cachedSupport = false;
  }
  return cachedSupport;
}

function subscribe() {
  return () => {};
}

function getServerSnapshot(): boolean {
  return false;
}

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(subscribe, detectWebGL, getServerSnapshot);
}
