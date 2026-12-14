"use client";

import { useCallback } from "react";
import { useThree } from "@react-three/fiber";
import type { Project } from "@/content/types";
import ProjectsApp from "@/components/sections/ProjectsApp";
import { useWorldStore } from "@/lib/store";
import { MONITOR_PX_WIDTH, projectsOnMonitor } from "@/lib/views";
import ScreenHtml from "../ScreenHtml";
import { fitText, pageFont, useCanvasTexture } from "../useCanvasTexture";
import { SCREEN_HEIGHT, SCREEN_WIDTH } from "./Desk";

/** Layout of the static preview texture (drawn at PREVIEW_SCALE for sharpness). */
const PX_WIDTH = 1024;
const PX_HEIGHT = 576;
/** CSS layout size of the live projects app (16:9, matches the screen; see lib/views.ts). */
const APP_PX_WIDTH = MONITOR_PX_WIDTH;
const APP_PX_HEIGHT = (MONITOR_PX_WIDTH * 9) / 16;
/** Canvas resolution of the static preview, relative to its layout. */
const PREVIEW_SCALE = 1.5;
const CYAN = "#38e1ff";

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
  context.fill();
}

/**
 * The monitor's screen. Always shows a static preview of the projects app
 * (a CanvasTexture: real 3D, so it is occluded properly in the home view).
 * In the projects view on large screens, the live, clickable app is mounted on top.
 */
export default function MonitorScreen({ projects }: { projects: readonly Project[] }) {
  const viewport = useThree((state) => state.size);
  const live = useWorldStore((state) => state.currentView === "projects") && projectsOnMonitor(viewport);

  const draw = useCallback(
    (context: CanvasRenderingContext2D, width: number, height: number) => {
      const s = PREVIEW_SCALE;
      const family = pageFont();
      context.fillStyle = "#0b1220";
      context.fillRect(0, 0, width, height);

      // Title bar
      context.fillStyle = "#0f1828";
      context.fillRect(0, 0, width, 36 * s);
      ["#ff5f57", "#febc2e", "#28c840"].forEach((color, i) => {
        context.fillStyle = color;
        context.beginPath();
        context.arc((20 + i * 18) * s, 18 * s, 5 * s, 0, Math.PI * 2);
        context.fill();
      });
      context.fillStyle = "#7b8aa8";
      context.font = `500 ${13 * s}px ${family}`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText("projects", width / 2, 18 * s);
      context.textAlign = "left";

      // Sidebar
      const sidebar = 280 * s;
      context.fillStyle = "#0e1626";
      context.fillRect(0, 36 * s, sidebar, height - 36 * s);
      projects.forEach((project, i) => {
        const y = (60 + i * 74) * s;
        if (i === 0) {
          context.fillStyle = "rgba(56, 225, 255, 0.12)";
          roundedRect(context, 12 * s, y, sidebar - 24 * s, 62 * s, 10 * s);
          context.fillStyle = CYAN;
          context.fillRect(12 * s, y + 12 * s, 3 * s, 38 * s);
        }
        context.fillStyle = i === 0 ? "#e8f7ff" : "#aab6cc";
        fitText(context, project.title, sidebar - 64 * s, 17 * s, 600, family);
        context.fillText(project.title, 30 * s, y + 22 * s);
        context.fillStyle = i === 0 ? CYAN : "#6c7a96";
        fitText(context, project.heroMetric, sidebar - 64 * s, 14 * s, 500, family);
        context.fillText(project.heroMetric, 30 * s, y + 44 * s);
      });

      // Detail: "AgentMesh · F1 0.889"
      const featured = projects[0];
      if (!featured) return;
      const left = sidebar + 48 * s;
      const maxWidth = width - left - 48 * s;
      context.fillStyle = "#6c7a96";
      context.font = `600 ${13 * s}px ${family}`;
      context.fillText("FEATURED PROJECT", left, 110 * s);
      context.fillStyle = "#f2f7ff";
      fitText(context, featured.title, maxWidth, 56 * s, 700, family);
      context.fillText(featured.title, left, 170 * s);
      context.fillStyle = CYAN;
      fitText(context, featured.heroMetric, maxWidth, 72 * s, 700, family);
      context.fillText(featured.heroMetric, left, 260 * s);
      // Placeholder text lines and badges
      context.fillStyle = "#1d2a40";
      [0.92, 0.8, 0.6].forEach((fraction, i) => {
        roundedRect(context, left, (320 + i * 24) * s, maxWidth * fraction, 10 * s, 5 * s);
      });
      [90, 120, 76, 104].forEach((badge, i, all) => {
        const x = left + all.slice(0, i).reduce((sum, w) => sum + (w + 10) * s, 0);
        context.fillStyle = "rgba(56, 225, 255, 0.14)";
        roundedRect(context, x, 420 * s, badge * s, 24 * s, 12 * s);
      });
    },
    [projects],
  );

  const texture = useCanvasTexture(PX_WIDTH * PREVIEW_SCALE, PX_HEIGHT * PREVIEW_SCALE, draw);

  return (
    <>
      <mesh>
        <planeGeometry args={[SCREEN_WIDTH, SCREEN_HEIGHT]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {live && (
        <ScreenHtml
          pxWidth={APP_PX_WIDTH}
          pxHeight={APP_PX_HEIGHT}
          worldWidth={SCREEN_WIDTH}
          position={[0, 0, 0.002]}
        >
          <ProjectsApp projects={projects} variant="monitor" />
        </ScreenHtml>
      )}
    </>
  );
}
