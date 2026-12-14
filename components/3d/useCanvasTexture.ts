"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

/** The page's Geist font family (set by next/font on <html> as --font-sans). */
export function pageFont(): string {
  if (typeof document === "undefined") return "sans-serif";
  const family = getComputedStyle(document.documentElement).getPropertyValue("--font-sans").trim();
  return family ? `${family}, sans-serif` : "sans-serif";
}

/** Tells three.js to re-upload the canvas (kept outside the hook: textures are mutable GPU state). */
function markForUpload(texture: CanvasTexture) {
  texture.needsUpdate = true;
}

/**
 * A CanvasTexture drawn by `draw`. Used for decorative, always-on previews in the
 * home view (real 3D, so other objects occlude it). It is redrawn once web fonts are
 * ready so the text uses the page font. Real, readable text always lives in HTML.
 */
export function useCanvasTexture(
  width: number,
  height: number,
  draw: (context: CanvasRenderingContext2D, width: number, height: number) => void,
) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    result.anisotropy = 4;
    return result;
  }, [width, height]);

  useEffect(() => {
    const canvas = texture.image as HTMLCanvasElement;
    const context = canvas.getContext("2d");
    if (!context) return;
    let cancelled = false;
    const render = () => {
      if (cancelled) return;
      context.clearRect(0, 0, width, height);
      draw(context, width, height);
      markForUpload(texture);
    };
    render();
    document.fonts?.ready.then(render);
    return () => {
      cancelled = true;
    };
  }, [texture, draw, width, height]);

  useEffect(() => () => texture.dispose(), [texture]);

  return texture;
}

/** Shrinks the font size until `text` fits in `maxWidth`. Returns the size used. */
export function fitText(
  context: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startSize: number,
  weight = 600,
  family = pageFont(),
): number {
  let size = startSize;
  do {
    context.font = `${weight} ${size}px ${family}`;
    if (context.measureText(text).width <= maxWidth) break;
    size -= 1;
  } while (size > 8);
  return size;
}
