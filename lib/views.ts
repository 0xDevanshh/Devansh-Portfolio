// The single source of truth for every camera view in the 3D world.
// Views are framed responsively (see lib/framing.ts): each one says WHAT must be visible
// (points), FROM WHERE (azimuth/polar), and WHICH screen areas stay free (insets).
// Tune angles in dev: press "C" in the room to log the current camera.

// Type-only import: this file is used by the 2D overlay UI and must not pull in three.js.
import type { Insets, Vec3, Viewport } from "@/lib/framing";

export type { Vec3 };

/** The 8 corners of an axis-aligned box. */
function boxCorners(min: Vec3, max: Vec3): Vec3[] {
  const corners: Vec3[] = [];
  for (const x of [min[0], max[0]])
    for (const y of [min[1], max[1]])
      for (const z of [min[2], max[2]]) corners.push([x, y, z]);
  return corners;
}

export type ViewId = "home" | "projects" | "skills" | "about" | "contact";

/** Room objects that own a view. */
export type RoomObjectId = "room" | "desk" | "bookshelf" | "corkboard" | "phone";

export interface Hotspot {
  /** World position of the beacon. */
  position: Vec3;
  /** Which side of the beacon the label sits on. */
  side: "top" | "left" | "right";
}

export interface ViewConfig {
  id: ViewId;
  label: string;
  /** Keyboard key that jumps straight to this view. */
  shortcut: string;
  /** The room object this view frames. */
  object: RoomObjectId;
  /** World-space points that must be fully visible. */
  points: readonly Vec3[];
  /** Viewing direction in degrees (azimuth 0 = looking toward -z; polar 90 = level). */
  azimuth: number;
  polar: number;
  /** Screen areas (px) kept free for UI: dock, panels, hero card. */
  insets: (viewport: Viewport) => Insets;
  /** Caption shown under "Back to room" in this view. */
  hint?: string;
  /** Always-visible beacon in the home view (section views only). */
  hotspot?: Hotspot;
}

/** Breakpoint matching Tailwind's `md`. */
export const isDesktop = (viewport: Viewport) => viewport.width >= 768;

/** Bottom space reserved for the nav dock. */
const DOCK = 110;

/** Room silhouette: floor corners + tops of the two walls (no empty air in front). */
const ROOM_POINTS: Vec3[] = [
  [-3.1, -0.1, -3.1],
  [3, -0.1, -3.1],
  [3, -0.1, 3],
  [-3.1, -0.1, 3],
  [-3.1, 3, -3.1],
  [3, 3, -3.1],
  [-3.1, 3, 3],
];

/**
 * Projects render on the monitor only when it will be big enough to read;
 * otherwise the monitor shows a preview and the projects app opens in the panel.
 */
export const projectsOnMonitor = (viewport: Viewport) =>
  viewport.width >= 1024 && viewport.height >= 640;

/** Sections with a content panel (right on desktop, bottom sheet on mobile). */
const panelInsets = (viewport: Viewport): Insets =>
  isDesktop(viewport)
    ? { top: 96, right: viewport.width * 0.4, bottom: DOCK, left: viewport.width * 0.05 }
    : { top: 112, right: viewport.width * 0.05, bottom: viewport.height * 0.45, left: viewport.width * 0.05 };

export const VIEWS: readonly ViewConfig[] = [
  {
    id: "home",
    label: "Home",
    shortcut: "0",
    object: "room",
    points: ROOM_POINTS,
    azimuth: 42,
    polar: 64,
    insets: (viewport) =>
      isDesktop(viewport)
        ? {
            top: 72,
            right: viewport.width * 0.05,
            bottom: DOCK,
            // Keep the hero card (top-left, ~340px) clear of the room.
            left: Math.min(392, viewport.width * 0.4),
          }
        : {
            top: 104,
            right: viewport.width * 0.04,
            bottom: DOCK,
            left: viewport.width * 0.04,
          },
  },
  {
    id: "projects",
    label: "Projects",
    shortcut: "1",
    object: "desk",
    // The monitor bezel (16:9).
    points: boxCorners([0.23, 0.86, -2.75], [1.57, 1.64, -2.71]),
    azimuth: 0,
    polar: 87,
    insets: (viewport) =>
      projectsOnMonitor(viewport)
        ? { top: 72, right: viewport.width * 0.05, bottom: DOCK - 10, left: viewport.width * 0.05 }
        : panelInsets(viewport),
    hint: "My 3 best projects. Each has a live demo and a case study.",
    hotspot: { position: [0.9, 1.76, -2.73], side: "top" },
  },
  {
    id: "skills",
    label: "Skills",
    shortcut: "2",
    object: "bookshelf",
    points: boxCorners([-2.96, 0, -2.05], [-2.6, 2.02, -0.75]),
    azimuth: 78,
    polar: 86,
    insets: panelInsets,
    hint: "The tools I build with, grouped by area.",
    hotspot: { position: [-2.75, 2.18, -1.4], side: "top" },
  },
  {
    id: "about",
    label: "About",
    shortcut: "3",
    object: "corkboard",
    // The enlarged corkboard (2.0 × 1.3 m, frame included).
    points: boxCorners([-2.99, 1.01, 0.06], [-2.93, 2.39, 2.14]),
    azimuth: 90,
    polar: 88,
    insets: panelInsets,
    hint: "Who I am, how I work, and what I'm doing now.",
    hotspot: { position: [-2.95, 2.52, 1.1], side: "top" },
  },
  {
    id: "contact",
    label: "Contact",
    shortcut: "4",
    object: "phone",
    // The phone's glass (with a small margin), so its contact app is as large as possible.
    points: boxCorners([1.66, 0.78, -2.45], [1.75, 0.95, -2.4]),
    azimuth: -20,
    // Roughly perpendicular to the screen, which leans back ~13°.
    polar: 77,
    insets: panelInsets,
    hint: "The fastest ways to reach me.",
    hotspot: { position: [1.74, 1.02, -2.4], side: "right" },
  },
];

export const HOME_VIEW: ViewId = "home";

/** Order used by the arrow keys and the nav dock. */
export const VIEW_ORDER: readonly ViewId[] = VIEWS.map((view) => view.id);

/** Section views (everything except home), in tour order. */
export const SECTION_VIEWS: readonly ViewConfig[] = VIEWS.filter((view) => view.id !== HOME_VIEW);

const viewsById = new Map(VIEWS.map((view) => [view.id, view]));

export function getView(id: ViewId): ViewConfig {
  return viewsById.get(id)!;
}

export function isViewId(value: unknown): value is ViewId {
  return typeof value === "string" && viewsById.has(value as ViewId);
}
