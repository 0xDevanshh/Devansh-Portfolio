"use client";

import { Html } from "@react-three/drei";
import { cn } from "@/lib/utils";
import { useWorldStore } from "@/lib/store";
import { HOME_VIEW, SECTION_VIEWS, type ViewConfig } from "@/lib/views";

const LABEL_POSITION = {
  top: "bottom-3 left-1/2 -translate-x-1/2",
  right: "left-3 top-1/2 -translate-y-1/2",
  left: "right-3 top-1/2 -translate-y-1/2",
} as const;

function Hotspot({ view }: { view: ViewConfig }) {
  const hovered = useWorldStore((state) => state.hoveredObject === view.id);
  const setHovered = useWorldStore((state) => state.setHovered);
  const setView = useWorldStore((state) => state.setView);
  const hotspot = view.hotspot!;

  return (
    // Html places the top-left of this zero-size anchor on the world position;
    // the beacon is centred on it and the label hangs off the configured side.
    // zIndexRange keeps the labels below the 2D overlays (z-10+).
    <Html position={hotspot.position as [number, number, number]} zIndexRange={[5, 0]}>
      <div className="relative size-0">
        <button
          type="button"
          aria-label={`${view.label} (press ${view.shortcut})`}
          onClick={() => setView(view.id)}
          onPointerEnter={() => setHovered(view.id)}
          onPointerLeave={() => setHovered(null)}
          onFocus={() => setHovered(view.id)}
          onBlur={() => setHovered(null)}
          className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full p-2 outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          {/* Pulsing beacon */}
          <span className="relative flex size-3">
            <span className="absolute inline-flex size-full rounded-full bg-amber-300/70 motion-safe:animate-ping" />
            <span
              className={cn(
                "relative inline-flex size-3 rounded-full bg-amber-300 shadow-[0_0_12px_4px_rgba(255,179,107,0.65)] ring-2 ring-amber-100/70 transition-transform",
                hovered && "scale-125",
              )}
            />
          </span>
          {/* Label */}
          <span
            className={cn(
              "pointer-events-none absolute flex items-center gap-1.5 rounded-full bg-background/70 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-foreground shadow-lg ring-1 ring-white/15 backdrop-blur-md transition-colors",
              LABEL_POSITION[hotspot.side],
              hovered && "bg-amber-300 text-black ring-amber-200",
            )}
          >
            <span
              className={cn(
                "grid size-4 place-items-center rounded-full bg-white/15 font-mono text-[10px]",
                hovered && "bg-black/15",
              )}
            >
              {view.shortcut}
            </span>
            {view.label}
          </span>
        </button>
      </div>
    </Html>
  );
}

/** Always-visible numbered beacons on every clickable object (home view only). */
export default function Hotspots() {
  const visible = useWorldStore(
    (state) => state.currentView === HOME_VIEW && state.hasEntered && !state.isTransitioning,
  );
  if (!visible) return null;

  return (
    <>
      {SECTION_VIEWS.filter((view) => view.hotspot).map((view) => (
        <Hotspot key={view.id} view={view} />
      ))}
    </>
  );
}
