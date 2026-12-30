"use client";

import dynamic from "next/dynamic";
import {
  Component,
  Suspense,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { AlphabetCubesFallback } from "./AlphabetCubesFallback";

const AlphabetCubesScene = dynamic(() => import("./AlphabetCubesScene"), {
  ssr: false,
  loading: () => <AlphabetCubesFallback interactive={false} />,
});

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

let cachedWebGLSupport: boolean | null = null;

function hasWebGLCapability(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 2;
    cachedWebGLSupport = Boolean(gl) && !lowCores;
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function get3DSnapshot(): boolean {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return !reduced && hasWebGLCapability();
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Progressively enhances the 3D HEMANT WADHWA alphabet cubes.
 * Falls back gracefully for reduced motion, unavailable WebGL, or low-core hardware.
 */
export function AlphabetCubesWrapper() {
  const use3D = useSyncExternalStore(
    subscribeReducedMotion,
    get3DSnapshot,
    getServerSnapshot
  );

  if (!use3D) {
    return <AlphabetCubesFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<AlphabetCubesFallback />}>
      <Suspense fallback={<AlphabetCubesFallback interactive={false} />}>
        <AlphabetCubesScene />
      </Suspense>
    </WebGLErrorBoundary>
  );
}
