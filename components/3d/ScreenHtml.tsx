"use client";

import type { ReactNode } from "react";
import { Html } from "@react-three/drei";

/**
 * Renders a fixed-pixel HTML layout (e.g. 1024×576) that exactly covers a plane of
 * `worldWidth` world units, using drei <Html transform>.
 *
 * drei maps 1 CSS px to `distanceFactor / 400` world units in transform mode, so
 * distanceFactor = (worldWidth / pxWidth) * 400.
 *
 * Note: drei renders the children into a separate React root, so React context does
 * NOT reach them; pass data as props (zustand stores still work).
 */
export default function ScreenHtml({
  pxWidth,
  pxHeight,
  worldWidth,
  position,
  className,
  ariaHidden = false,
  interactive = true,
  children,
}: {
  pxWidth: number;
  pxHeight: number;
  worldWidth: number;
  position?: [number, number, number];
  className?: string;
  /** Visual duplicate of content that is accessible elsewhere: hidden from assistive tech. */
  ariaHidden?: boolean;
  /** False for purely decorative layouts: pointer events pass through to the scene. */
  interactive?: boolean;
  children: ReactNode;
}) {
  return (
    <Html
      transform
      position={position}
      distanceFactor={(worldWidth / pxWidth) * 400}
      // Keep 3D HTML below the 2D overlays (z-10 and up).
      zIndexRange={[5, 0]}
      pointerEvents={interactive ? "auto" : "none"}
    >
      <div
        className={className}
        style={{ width: pxWidth, height: pxHeight }}
        aria-hidden={ariaHidden || undefined}
        // Keep the camera still: nothing inside should reach the canvas controls.
        onPointerDown={(event) => event.stopPropagation()}
        onWheel={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </Html>
  );
}
