"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useWorldStore } from "@/lib/store";
import { HOME_VIEW, isViewId, type ViewId } from "@/lib/views";

const PARAM = "view";

function viewFromParam(value: string | null): ViewId {
  return isViewId(value) ? value : HOME_VIEW;
}

/**
 * Keeps the current view in sync with `?view=<id>` (home = no param).
 * Must render inside <Suspense> because it reads useSearchParams.
 */
export default function ViewUrlSync() {
  const searchParams = useSearchParams();
  const viewParam = searchParams.get(PARAM);

  // URL → store: deep links on first load, and browser back/forward.
  // React only to URL changes; Next updates useSearchParams in a transition after
  // pushState, so comparing against store state here would bounce the view back.
  useEffect(() => {
    useWorldStore.getState().setView(viewFromParam(viewParam), "url");
  }, [viewParam]);

  // Store → URL: push a history entry whenever navigation changes the view.
  useEffect(() => {
    return useWorldStore.subscribe((state, previous) => {
      if (state.currentView === previous.currentView) return;
      // window.location updates synchronously, unlike useSearchParams.
      const url = new URL(window.location.href);
      if (viewFromParam(url.searchParams.get(PARAM)) === state.currentView) return;
      if (state.currentView === HOME_VIEW) url.searchParams.delete(PARAM);
      else url.searchParams.set(PARAM, state.currentView);
      window.history.pushState(null, "", url);
    });
  }, []);

  return null;
}
