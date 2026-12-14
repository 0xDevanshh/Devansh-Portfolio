"use client";

import { useEffect } from "react";
import { useWorldStore } from "@/lib/store";
import { HOME_VIEW, VIEW_ORDER, VIEWS } from "@/lib/views";

function isTyping(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
  );
}

/** ←/→ cycle views, 0–4 jump (0 = home), Esc returns home. Active after entering. */
export default function KeyboardNav() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTyping(event.target)) return;
      // Let dialogs (e.g. "Read more") handle their own keys, including Esc.
      if (event.target instanceof Element && event.target.closest('[role="dialog"]')) return;

      const { currentView, setView, hasEntered } = useWorldStore.getState();
      if (!hasEntered) return;
      const index = VIEW_ORDER.indexOf(currentView);

      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const step = event.key === "ArrowRight" ? 1 : -1;
        setView(VIEW_ORDER[(index + step + VIEW_ORDER.length) % VIEW_ORDER.length]);
        event.preventDefault();
        return;
      }
      if (event.key === "Escape") {
        setView(HOME_VIEW);
        return;
      }
      const match = VIEWS.find((view) => view.shortcut === event.key);
      if (match) setView(match.id);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}
