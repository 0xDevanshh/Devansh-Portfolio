"use client";

import {
  House,
  Library,
  Monitor,
  Smartphone,
  StickyNote,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useWorldStore } from "@/lib/store";
import { VIEWS, type ViewId } from "@/lib/views";

const ICONS: Record<ViewId, LucideIcon> = {
  home: House,
  projects: Monitor,
  skills: Library,
  about: StickyNote,
  contact: Smartphone,
};

/** Floating glass dock at the bottom centre: one button per view. */
export default function NavDock() {
  const currentView = useWorldStore((state) => state.currentView);
  const setView = useWorldStore((state) => state.setView);

  return (
    <nav
      aria-label="Room sections"
      className="absolute bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-10 -translate-x-1/2"
    >
      <ul className="flex items-center gap-1 rounded-2xl bg-background/55 p-1.5 shadow-2xl shadow-black/40 ring-1 ring-white/10 backdrop-blur-xl backdrop-saturate-150">
        {VIEWS.map((view) => {
          const Icon = ICONS[view.id];
          const active = view.id === currentView;
          return (
            <li key={view.id}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    aria-label={view.label}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setView(view.id)}
                    className={cn(
                      "h-11 min-w-11 gap-2 rounded-xl px-3 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:h-10",
                      active &&
                        "bg-white/12 text-foreground shadow-inner ring-1 ring-white/15 hover:bg-white/15",
                    )}
                  >
                    <Icon aria-hidden className={cn("size-4", active && "text-amber-300")} />
                    <span className="hidden text-sm sm:inline">{view.label}</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={8}>
                  {view.label}
                  <kbd className="rounded-sm bg-background/20 px-1 font-mono text-[10px]">
                    {view.shortcut}
                  </kbd>
                </TooltipContent>
              </Tooltip>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
