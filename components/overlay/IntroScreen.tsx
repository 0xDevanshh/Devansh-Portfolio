"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useWorldStore } from "@/lib/store";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const FADE_MS = 700;

/**
 * Fullscreen welcome layer: shown while the 3D world loads and until the visitor enters.
 * Prerendered, so it covers the page from the very first paint.
 */
export default function IntroScreen({
  name,
  role,
  tagline,
}: {
  name: string;
  role: string;
  tagline: string;
}) {
  const sceneReady = useWorldStore((state) => state.sceneReady);
  const load = useWorldStore((state) => state.load);
  const hasEntered = useWorldStore((state) => state.hasEntered);
  const enter = useWorldStore((state) => state.enter);
  const reducedMotion = usePrefersReducedMotion();
  const [removed, setRemoved] = useState(false);
  const enterButton = useRef<HTMLButtonElement>(null);

  // Ready once the 3D engine is up and no assets are still loading.
  const ready = sceneReady && !load.active;
  // Real asset progress once models exist; until the engine loads, show an indeterminate bar.
  const percent = !sceneReady ? null : load.active && load.total > 0 ? load.progress : 100;

  useEffect(() => {
    if (ready && !hasEntered) enterButton.current?.focus();
  }, [ready, hasEntered]);

  // Unmount after the fade-out so it stops covering the page.
  useEffect(() => {
    if (!hasEntered) return;
    const timer = window.setTimeout(() => setRemoved(true), reducedMotion ? 0 : FADE_MS);
    return () => window.clearTimeout(timer);
  }, [hasEntered, reducedMotion]);

  if (removed) return null;

  return (
    <section
      aria-label="Welcome"
      className={cn(
        "absolute inset-0 z-50 grid place-items-center bg-[radial-gradient(ellipse_at_center,#131b35_0%,#070a14_70%)] px-6",
        "motion-safe:transition-opacity motion-safe:duration-700",
        hasEntered && "pointer-events-none opacity-0",
      )}
      aria-hidden={hasEntered || undefined}
    >
      <div className="flex w-full max-w-md flex-col items-center gap-6 text-center">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{name}</h1>
          <p className="text-lg text-amber-200/90">{role}</p>
          <p className="text-balance text-muted-foreground">{tagline}</p>
        </div>

        <div className="flex w-full max-w-xs flex-col gap-2">
          <div
            role="progressbar"
            aria-label="Loading the 3D room"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent ?? undefined}
            className="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
          >
            <div
              className={cn(
                "h-full rounded-full bg-amber-300 transition-[width] duration-500",
                percent === null && "w-1/3 motion-safe:animate-pulse",
              )}
              style={percent === null ? undefined : { width: `${percent}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground tabular-nums" aria-live="polite">
            {percent === null
              ? "Loading the 3D engine…"
              : ready
                ? "Ready"
                : `Loading the room… ${Math.round(percent)}%`}
          </p>
        </div>

        <Button
          ref={enterButton}
          size="lg"
          disabled={!ready || hasEntered}
          onClick={enter}
          className="h-11 px-6 text-base"
        >
          Enter the room
          <ArrowRight aria-hidden />
        </Button>

        <p className="text-sm text-muted-foreground">
          Short on time?{" "}
          <Link
            href="/resume"
            className="font-medium text-foreground underline underline-offset-4 hover:text-amber-200"
          >
            Open the quick view
          </Link>
        </p>
      </div>
    </section>
  );
}
