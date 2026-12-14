"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWorldStore } from "@/lib/store";
import { useViewportSize } from "@/lib/use-viewport-size";
import { getView, HOME_VIEW, projectsOnMonitor } from "@/lib/views";

/** Top-left "Back to room" button plus a one-line hint, shown only in section views. */
export default function BackToRoom() {
  const currentView = useWorldStore((state) => state.currentView);
  const setView = useWorldStore((state) => state.setView);
  const viewport = useViewportSize();

  if (currentView === HOME_VIEW) return null;

  // On the monitor, the projects app reaches up to the top bar: the hint would cover it.
  const monitorFull = currentView === "projects" && viewport !== null && projectsOnMonitor(viewport);
  const hint = monitorFull ? undefined : getView(currentView).hint;

  return (
    <div className="absolute top-4 left-4 z-10 flex max-w-[min(18rem,calc(100%-7rem))] flex-col items-start gap-2">
      <Button
        variant="secondary"
        size="sm"
        className="bg-background/60 shadow-lg ring-1 ring-white/10 backdrop-blur-xl"
        onClick={() => setView(HOME_VIEW)}
      >
        <ArrowLeft aria-hidden />
        Back to room
        <kbd className="ml-1 hidden rounded border border-white/15 px-1 font-mono text-[10px] text-muted-foreground sm:inline">
          Esc
        </kbd>
      </Button>
      {hint && (
        <p className="rounded-lg bg-background/50 px-2.5 py-1.5 text-xs leading-5 text-muted-foreground ring-1 ring-white/10 backdrop-blur-md">
          {hint}
        </p>
      )}
    </div>
  );
}
