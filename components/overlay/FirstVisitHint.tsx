"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { useWorldStore } from "@/lib/store";

const STORAGE_KEY = "devansh:hint-seen";
const DELAY_MS = 2000;

function hasSeenHint() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false; // storage blocked (private mode, etc.)
  }
}

function markHintSeen() {
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // ignore: worst case the hint shows again next visit
  }
}

/** One-time "how to explore" toast, 2s after entering the room. */
export default function FirstVisitHint() {
  const hasEntered = useWorldStore((state) => state.hasEntered);

  useEffect(() => {
    if (!hasEntered || hasSeenHint()) return;
    const timer = window.setTimeout(() => {
      toast("Click a glowing object, use the dock, or press ← → to explore.");
      markHintSeen();
    }, DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [hasEntered]);

  return null;
}
