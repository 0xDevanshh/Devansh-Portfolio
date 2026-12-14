"use client";

import { Component, type ReactNode } from "react";
import dynamic from "next/dynamic";
import WebGLFallback from "@/components/overlay/WebGLFallback";
import { useWebGLSupport } from "@/lib/use-webgl-support";

// `ssr: false` is only allowed inside a Client Component, so the page uses this wrapper.
const Experience = dynamic(() => import("./Experience"), { ssr: false });

/** Catches a crash while creating or running the 3D canvas and shows the fallback. */
class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV === "development") console.error(error);
  }

  render() {
    return this.state.failed ? <WebGLFallback /> : this.props.children;
  }
}

export default function ExperienceLoader() {
  const webgl = useWebGLSupport();
  if (!webgl) return <WebGLFallback />;

  return (
    <CanvasBoundary>
      <Experience />
    </CanvasBoundary>
  );
}
