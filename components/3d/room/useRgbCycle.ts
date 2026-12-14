"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Color } from "three";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** The setup's RGB accent: purple → cyan → pink, looping. */
const STOPS = [new Color("#8b5cf6"), new Color("#22d3ee"), new Color("#ec4899")];
/** Seconds for one full loop: slow, so it reads as ambience, not a disco. */
const PERIOD = 12;

/** The accent colour at `time` seconds (plus a loop `offset` in 0–1). Writes into `out`. */
export function rgbAt(time: number, out: Color, offset = 0): Color {
  const position = (((time / PERIOD + offset) % 1) + 1) % 1;
  const scaled = position * STOPS.length;
  const index = Math.floor(scaled);
  return out.lerpColors(STOPS[index], STOPS[(index + 1) % STOPS.length], scaled - index);
}

/**
 * Calls `apply` every frame with the current accent colour. With reduced motion the
 * colour holds at purple. `offset` (0–1) shifts this target along the loop.
 */
export function useRgbCycle(apply: (color: Color) => void, offset = 0) {
  const reducedMotion = usePrefersReducedMotion();
  const color = useMemo(() => new Color(), []);
  useFrame(({ clock }) => {
    apply(rgbAt(reducedMotion ? 0 : clock.elapsedTime, color, reducedMotion ? 0 : offset));
  });
}
