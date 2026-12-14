"use client";

import { Html } from "@react-three/drei";
import { cn } from "@/lib/utils";
import { useWorldStore } from "@/lib/store";
import { HOME_VIEW, SECTION_VIEWS, type ViewConfig } from "@/lib/views";

function Hotspot({ view }: { view: ViewConfig }) {
  const hovered = useWorldStore((state) => state.hoveredObject === view.id);
  const setHovered = useWorldStore((state) => state.setHovered);
  const setView = useWorldStore((state) => state.setView);
  const { position, leader } = view.hotspot!;
  const length = Math.hypot(leader.dx, leader.dy);
  const angle = Math.atan2(leader.dy, leader.dx);
  // The label sits above the end of the leader line, never on the object itself.
  const labelAnchor =
    leader.dx > 0 ? "-translate-y-full" : leader.dx < 0 ? "-translate-x-full -translate-y-full" : "-translate-x-1/2 -translate-y-full";

  return (
    // Html places this zero-size anchor on the world position (the object's top edge).
    // zIndexRange keeps the labels below the 2D overlays (z-10+).
    <Html position={position as [number, number, number]} zIndexRange={[5, 0]}>
      <div className="relative size-0">
        {/* Thin leader line from the beacon to the label */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-0 left-0 h-px origin-left bg-amber-100/50 transition-colors",
            hovered && "bg-amber-300",
          )}
          style={{ width: length, transform: `rotate(${angle}rad)` }}
        />
        {/* Beacon (decorative; the label below is the button) */}
        <span aria-hidden className="pointer-events-none absolute flex size-2.5 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute inline-flex size-full rounded-full bg-amber-300/70 motion-safe:animate-ping" />
          <span
            className={cn(
              "relative inline-flex size-2.5 rounded-full bg-amber-300 shadow-[0_0_10px_3px_rgba(255,179,107,0.6)] ring-2 ring-amber-100/70 transition-transform",
              hovered && "scale-125",
            )}
          />
        </span>
        {/* Label */}
        <button
          type="button"
          aria-label={`${view.label} (press ${view.shortcut})`}
          onClick={() => setView(view.id)}
          onPointerEnter={() => setHovered(view.id)}
          onPointerLeave={() => setHovered(null)}
          onFocus={() => setHovered(view.id)}
          onBlur={() => setHovered(null)}
          style={{ left: leader.dx, top: leader.dy }}
          className={cn(
            "absolute flex cursor-pointer items-center gap-1.5 rounded-full bg-background/70 px-2.5 py-1 text-xs font-medium whitespace-nowrap text-foreground shadow-lg ring-1 ring-white/15 backdrop-blur-md transition-colors outline-none focus-visible:ring-2 focus-visible:ring-amber-300",
            labelAnchor,
            hovered && "bg-amber-300 text-black ring-amber-200",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "grid size-4 place-items-center rounded-full bg-white/15 font-mono text-[10px]",
              hovered && "bg-black/15",
            )}
          >
            {view.shortcut}
          </span>
          {view.label}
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
