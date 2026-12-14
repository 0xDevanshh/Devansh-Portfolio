"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Object3D } from "three";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** Gentle idle sway around the z (and slightly x) axis. Disabled for reduced motion. */
export function useSway<T extends Object3D>({
  amplitude = 0.04,
  speed = 0.8,
  phase = 0,
}: { amplitude?: number; speed?: number; phase?: number } = {}) {
  const ref = useRef<T>(null);
  const reducedMotion = usePrefersReducedMotion();

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    const t = clock.elapsedTime * speed + phase;
    ref.current.rotation.z = Math.sin(t) * amplitude;
    ref.current.rotation.x = Math.sin(t * 0.7 + 1.3) * amplitude * 0.5;
  });

  return ref;
}

/** Small deterministic PRNG so instanced layouts are stable between renders. */
export function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}
