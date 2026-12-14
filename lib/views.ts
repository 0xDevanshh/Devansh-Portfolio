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
  /** World position of the beacon: the top edge of the object. */
  position: Vec3;
  /**
   * Screen offset (px) from the beacon to the label, drawn as a thin leader line.
   * dy < 0 is up. The label sits above the line's end (left-aligned when dx > 0).
   */
  leader: { dx: number; dy: number };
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

/**
 * The furniture cluster (not the whole room): floor lamp and corkboard on the left,
 * fairy lights along the top of the back wall, the PC and chair on the right, the rug
 * in front. Bare wall ends and the empty front floor crop off-screen, so the furniture
 * fills the view. Room bounds: components/3d/room/RoomShell.tsx.
 */
const ROOM_POINTS: Vec3[] = [
  [-2.84, 0, 1.72], // floor lamp base
  [-2.84, 1.75, 1.72], // floor lamp shade
  [-2.97, 2.4, 1.29], // corkboard, top front corner
  [-2.97, 2.9, -3], // fairy lights, left end
  [-3, 0, -3], // back-left floor corner
  [2.2, 2.9, -3], // fairy lights, right end
  [2.27, 0, -2.49], // PC, front-right foot
  [2.27, 0.5, -2.71], // PC, top
  [2.32, 0, -0.88], // chair footprint
  [1.8, 0, 0.3], // rug, front
];

/** Desktop hero card: left-4 (16px) + 340px wide + a 12px gap. */
const HERO_CARD_EDGE = 16 + 340 + 12;

/** The live projects app's CSS layout width and body text size (components/sections/ProjectsApp). */
export const MONITOR_PX_WIDTH = 960;
export const MONITOR_BODY_PX = 16;
/** The monitor's screen glass in world units (components/3d/room/Desk.tsx). */
const GLASS_WIDTH = 1.28;
const GLASS_HEIGHT = 0.72;
/** Smallest acceptable on-screen body text, in px. */
const MIN_BODY_PX = 14;

/** Insets when the projects app is on the monitor: the screen fills ~92% of the width. */
const monitorInsets = (viewport: Viewport): Insets => ({
  top: 56,
  right: viewport.width * 0.04,
  bottom: DOCK - 34,
  left: viewport.width * 0.04,
});

/**
 * On-screen scale of the monitor app (1 = one CSS px per screen px). The view is almost
 * head-on, so the glass is fitted into the free area like a flat rectangle; this matches
 * the perspective fit in lib/framing.ts to within ~3%.
 */
export function monitorTextScale(viewport: Viewport): number {
  const insets = monitorInsets(viewport);
  const freeWidth = viewport.width - insets.left - insets.right;
  const freeHeight = viewport.height - insets.top - insets.bottom;
  const pxPerMetre = Math.min(freeWidth / GLASS_WIDTH, freeHeight / GLASS_HEIGHT);
  return (pxPerMetre * GLASS_WIDTH) / MONITOR_PX_WIDTH;
}

/**
 * Projects render on the monitor only when its body text would be at least 14px on
 * screen (with a 3% safety margin); otherwise the monitor shows a static preview and
 * the projects app opens in the side panel / bottom sheet.
 */
export const projectsOnMonitor = (viewport: Viewport) =>
  MONITOR_BODY_PX * monitorTextScale(viewport) * 0.97 >= MIN_BODY_PX;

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
    azimuth: 45,
    polar: 64,
    insets: (viewport) =>
      isDesktop(viewport)
        ? {
            top: 64,
            right: viewport.width * 0.03,
            bottom: DOCK - 10,
            // The room fills the free space to the right of the hero card.
            left: Math.min(HERO_CARD_EDGE, viewport.width * 0.4),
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
    // The monitor's screen glass (16:9), so the projects app is as large as possible.
    points: boxCorners([0.26, 0.89, -2.709], [1.54, 1.61, -2.708]),
    azimuth: 0,
    polar: 87,
    insets: (viewport) => (projectsOnMonitor(viewport) ? monitorInsets(viewport) : panelInsets(viewport)),
    hint: "My 3 best projects. Each has a live demo and a case study.",
    hotspot: { position: [0.9, 1.66, -2.73], leader: { dx: 0, dy: -34 } },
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
    hotspot: { position: [-2.75, 2.02, -1.4], leader: { dx: 0, dy: -44 } },
  },
  {
    id: "about",
    label: "About",
    shortcut: "3",
    object: "corkboard",
    // The corkboard (2.0 × 1.3 m, frame included).
    points: boxCorners([-2.99, 1.01, -0.79], [-2.93, 2.39, 1.29]),
    azimuth: 90,
    polar: 88,
    insets: panelInsets,
    hint: "Who I am, how I work, and what I'm doing now.",
    hotspot: { position: [-2.95, 2.4, 0.25], leader: { dx: 0, dy: -34 } },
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
    hotspot: { position: [1.7, 0.96, -2.4], leader: { dx: 60, dy: -60 } },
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
