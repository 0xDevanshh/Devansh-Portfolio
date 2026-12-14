"use client";

import { useEffect } from "react";
import { useProgress } from "@react-three/drei";
import { useWorldStore } from "@/lib/store";

/**
 * Mirrors drei's asset-loading progress into the store, so the 2D intro screen can
 * show it without importing three.js into the first-load bundle.
 */
export default function ProgressReporter() {
  const { active, progress, total } = useProgress();
  const setLoad = useWorldStore((state) => state.setLoad);

  useEffect(() => {
    setLoad({ active, progress, total });
  }, [active, progress, total, setLoad]);

  return null;
}
