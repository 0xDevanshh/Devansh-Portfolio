// The single source of truth for every camera view in the 3D world.
// Tune positions in dev: press "C" in the room to log the current camera, then paste here.

export type ViewId = "home" | "projects" | "skills" | "about" | "contact";

/** Room objects that own a view. */
export type RoomObjectId = "room" | "desk" | "bookshelf" | "corkboard" | "phone";

export type Vec3 = readonly [number, number, number];

export interface ViewConfig {
  id: ViewId;
  label: string;
  /** Keyboard key that jumps straight to this view. */
  shortcut: string;
  /** Camera position. */
  position: Vec3;
  /** Point the camera looks at. */
  target: Vec3;
  /** The room object this view frames. */
  object: RoomObjectId;
}

export const VIEWS: readonly ViewConfig[] = [
  {
    id: "home",
    label: "Home",
    shortcut: "1",
    position: [5.6, 4.3, 5.6],
    target: [-0.4, 1.0, -0.9],
    object: "room",
  },
  {
    id: "projects",
    label: "Projects",
    shortcut: "2",
    position: [0.9, 1.25, -1.55],
    target: [0.9, 1.2, -2.65],
    object: "desk",
  },
  {
    id: "skills",
    label: "Skills",
    shortcut: "3",
    position: [-0.25, 1.1, -1.4],
    target: [-2.75, 1.0, -1.4],
    object: "bookshelf",
  },
  {
    id: "about",
    label: "About",
    shortcut: "4",
    position: [-1.4, 1.7, 0.9],
    target: [-2.95, 1.7, 0.9],
    object: "corkboard",
  },
  {
    id: "contact",
    label: "Contact",
    shortcut: "5",
    position: [1.7, 1.1, -1.75],
    target: [1.7, 0.9, -2.4],
    object: "phone",
  },
];

export const HOME_VIEW: ViewId = "home";

/** Order used by the arrow keys and the nav dock. */
export const VIEW_ORDER: readonly ViewId[] = VIEWS.map((view) => view.id);

const viewsById = new Map(VIEWS.map((view) => [view.id, view]));

export function getView(id: ViewId): ViewConfig {
  return viewsById.get(id)!;
}

export function isViewId(value: unknown): value is ViewId {
  return typeof value === "string" && viewsById.has(value as ViewId);
}
