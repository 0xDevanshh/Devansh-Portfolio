"use client";

import { useSyncExternalStore } from "react";

let cached: boolean | null = null;

function detect(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    cached = Boolean(context);
    // Free the probe context right away (browsers cap the number of live contexts).
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}

const subscribe = () => () => {};

/** Whether the browser can create a WebGL context. Assumed true on the server. */
export function useWebGLSupport(): boolean {
  return useSyncExternalStore(subscribe, detect, () => true);
}
