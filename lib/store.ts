import { create } from "zustand";
import { HOME_VIEW, type ViewId } from "@/lib/views";

interface WorldState {
  currentView: ViewId;
  setView: (view: ViewId) => void;
  /** The section object under the pointer (home view only). */
  hoveredObject: ViewId | null;
  setHovered: (view: ViewId | null) => void;
  /** True while the camera is flying between views. */
  isTransitioning: boolean;
  setTransitioning: (value: boolean) => void;
}

export const useWorldStore = create<WorldState>()((set) => ({
  currentView: HOME_VIEW,
  setView: (view) =>
    set((state) =>
      state.currentView === view ? state : { currentView: view, hoveredObject: null },
    ),
  hoveredObject: null,
  setHovered: (view) => set({ hoveredObject: view }),
  isTransitioning: false,
  setTransitioning: (value) => set({ isTransitioning: value }),
}));
