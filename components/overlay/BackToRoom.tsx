"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWorldStore } from "@/lib/store";
import { HOME_VIEW } from "@/lib/views";

/** Top-left "Back to room" button, shown only in section views. */
export default function BackToRoom() {
  const currentView = useWorldStore((state) => state.currentView);
  const setView = useWorldStore((state) => state.setView);

  if (currentView === HOME_VIEW) return null;

  return (
    <Button
      variant="secondary"
      size="sm"
      className="absolute top-4 left-4 z-10 bg-background/60 shadow-lg ring-1 ring-white/10 backdrop-blur-xl"
      onClick={() => setView(HOME_VIEW)}
    >
      <ArrowLeft aria-hidden />
      Back to room
      <kbd className="ml-1 hidden rounded border border-white/15 px-1 font-mono text-[10px] text-muted-foreground sm:inline">
        Esc
      </kbd>
    </Button>
  );
}
