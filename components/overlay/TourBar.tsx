"use client";

import { useEffect, useState } from "react";
import { Pause, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SHEET_FULL } from "./SectionPanel";
import { TOUR_STEPS, useWorldStore } from "@/lib/store";
import { getView } from "@/lib/views";

const STEP_MS = 7000;
const TICK_MS = 100;

/** Progress for one tour step; remounted (via key) on every step so it starts at 0. */
function StepProgress({ paused }: { paused: boolean }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setElapsed((value) => Math.min(value + TICK_MS, STEP_MS)),
      TICK_MS,
    );
    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    if (elapsed >= STEP_MS) useWorldStore.getState().nextTourStep();
  }, [elapsed]);

  return (
    <div className="h-1 w-full overflow-hidden rounded-full bg-white/10" aria-hidden>
      <div
        className="h-full rounded-full bg-amber-300 transition-[width] duration-100 ease-linear"
        style={{ width: `${(elapsed / STEP_MS) * 100}%` }}
      />
    </div>
  );
}

/** Guided tour controls: shown above the dock while the tour runs. */
export default function TourBar() {
  const tour = useWorldStore((state) => state.tour);
  const sheetSnap = useWorldStore((state) => state.sheetSnap);
  const pauseTour = useWorldStore((state) => state.pauseTour);
  const resumeTour = useWorldStore((state) => state.resumeTour);
  const endTour = useWorldStore((state) => state.endTour);

  if (!tour.active) return null;
  const view = getView(TOUR_STEPS[tour.step]);

  return (
    <div
      role="status"
      className={cn(
        "absolute left-1/2 z-10 w-[min(22rem,calc(100%-2rem))] -translate-x-1/2 rounded-xl bg-background/60 p-2.5 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl",
        // Mobile: always above the bottom sheet (z-50) and never over its text:
        // just above the sheet at the peek height, at the top when it is pulled up.
        sheetSnap === null
          ? "bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.5rem)]"
          : sheetSnap === SHEET_FULL
            ? "max-md:top-14 max-md:z-[60] md:bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.5rem)]"
            : "max-md:bottom-[calc(40dvh+0.5rem)] max-md:z-[60] md:bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.5rem)]",
      )}
    >
      <div className="flex items-center gap-2">
        <p className="min-w-0 flex-1 truncate text-sm">
          <span className="text-muted-foreground">Tour · </span>
          <span className="font-medium">{view.label}</span>
          <span className="text-muted-foreground tabular-nums">
            {" "}
            {tour.step + 1}/{TOUR_STEPS.length}
          </span>
        </p>
        <Button
          size="icon-sm"
          variant="ghost"
          aria-label={tour.paused ? "Resume tour" : "Pause tour"}
          onClick={tour.paused ? resumeTour : pauseTour}
        >
          {tour.paused ? <Play aria-hidden /> : <Pause aria-hidden />}
        </Button>
        <Button size="icon-sm" variant="ghost" aria-label="Exit tour" onClick={endTour}>
          <X aria-hidden />
        </Button>
      </div>
      <div className="mt-2">
        <StepProgress key={tour.step} paused={tour.paused} />
      </div>
    </div>
  );
}
