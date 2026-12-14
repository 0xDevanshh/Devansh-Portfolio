import { create } from "zustand";
import { HOME_VIEW, SECTION_VIEWS, type ViewId } from "@/lib/views";

/** Who asked for a view change. Only "tour" changes keep a running tour alive. */
export type NavSource = "user" | "url" | "tour";

export const TOUR_STEPS: readonly ViewId[] = SECTION_VIEWS.map((view) => view.id);

interface TourState {
  active: boolean;
  step: number;
  paused: boolean;
}

const IDLE_TOUR: TourState = { active: false, step: 0, paused: false };

interface LoadState {
  active: boolean;
  progress: number;
  total: number;
}

interface WorldState {
  currentView: ViewId;
  setView: (view: ViewId, source?: NavSource) => void;
  /** The section object under the pointer (home view only). */
  hoveredObject: ViewId | null;
  setHovered: (view: ViewId | null) => void;
  /** True while the camera is flying between views. */
  isTransitioning: boolean;
  setTransitioning: (value: boolean) => void;

  /** The Canvas has been created (3D engine loaded). */
  sceneReady: boolean;
  setSceneReady: () => void;
  /** Asset loading progress, mirrored from drei useProgress inside the Canvas. */
  load: LoadState;
  setLoad: (load: LoadState) => void;
  /** The visitor pressed "Enter the room". */
  hasEntered: boolean;
  enter: () => void;

  /** Index of the project shown in the projects app (monitor or panel). */
  selectedProject: number;
  setSelectedProject: (index: number) => void;
  /** Skill group highlighted on the shelf and in the panel (two-way hover). */
  highlightedSkillGroup: string | null;
  setHighlightedSkillGroup: (name: string | null) => void;

  /** Snap point of the mobile section sheet (vaul): 0.4 = peek, 0.85 = full. */
  sheetSnap: number | string | null;
  setSheetSnap: (snap: number | string | null) => void;

  tour: TourState;
  startTour: () => void;
  nextTourStep: () => void;
  pauseTour: () => void;
  resumeTour: () => void;
  endTour: () => void;
}

export const useWorldStore = create<WorldState>()((set) => ({
  currentView: HOME_VIEW,
  setView: (view, source = "user") =>
    set((state) => {
      if (state.currentView === view) return state;
      // Any navigation that isn't the tour itself ends the tour.
      const tour = source !== "tour" && state.tour.active ? IDLE_TOUR : state.tour;
      return { currentView: view, hoveredObject: null, highlightedSkillGroup: null, tour };
    }),
  hoveredObject: null,
  setHovered: (view) => set({ hoveredObject: view }),
  isTransitioning: false,
  setTransitioning: (value) => set({ isTransitioning: value }),

  sceneReady: false,
  setSceneReady: () => set({ sceneReady: true }),
  load: { active: false, progress: 0, total: 0 },
  setLoad: (load) => set({ load }),
  hasEntered: false,
  enter: () => set({ hasEntered: true }),

  selectedProject: 0,
  setSelectedProject: (index) => set({ selectedProject: index }),
  highlightedSkillGroup: null,
  setHighlightedSkillGroup: (name) => set({ highlightedSkillGroup: name }),

  sheetSnap: null,
  setSheetSnap: (snap) => set({ sheetSnap: snap }),

  tour: IDLE_TOUR,
  startTour: () =>
    set({
      tour: { active: true, step: 0, paused: false },
      currentView: TOUR_STEPS[0],
      hoveredObject: null,
    }),
  nextTourStep: () =>
    set((state) => {
      const step = state.tour.step + 1;
      if (!state.tour.active || step >= TOUR_STEPS.length) return { tour: IDLE_TOUR };
      return { tour: { ...state.tour, step }, currentView: TOUR_STEPS[step] };
    }),
  pauseTour: () => set((state) => ({ tour: { ...state.tour, paused: true } })),
  resumeTour: () => set((state) => ({ tour: { ...state.tour, paused: false } })),
  endTour: () => set({ tour: IDLE_TOUR }),
}));
