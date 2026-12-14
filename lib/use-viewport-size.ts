"use client";

import { useSyncExternalStore } from "react";
import type { Viewport } from "@/lib/framing";

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

// A string snapshot keeps the value stable between resizes (useSyncExternalStore compares by identity).
const snapshot = () => `${window.innerWidth}x${window.innerHeight}`;

/** The window size, or null during server rendering / before hydration. */
export function useViewportSize(): Viewport | null {
  const value = useSyncExternalStore(subscribe, snapshot, () => null);
  if (!value) return null;
  const [width, height] = value.split("x").map(Number);
  return { width, height };
}
