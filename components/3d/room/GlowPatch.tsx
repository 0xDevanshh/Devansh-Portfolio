"use client";

import { useMemo, useRef, type RefObject } from "react";
import { AdditiveBlending, CanvasTexture, SRGBColorSpace, type MeshBasicMaterial } from "three";
import { useRgbCycle } from "./useRgbCycle";

/** White radial-gradient texture (drawn once); the material colour tints it. */
function useGlowTexture() {
  return useMemo(() => {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d")!;
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.45, "rgba(255,255,255,0.45)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, []);
}

function RgbTint({ material }: { material: RefObject<MeshBasicMaterial | null> }) {
  useRgbCycle((color) => material.current?.color.copy(color));
  return null;
}

/**
 * A soft, feathered pool of light (additive plane, no hard edges): moonlight on the
 * floor, bias lighting on the wall. Cheaper and softer than a real light.
 */
export default function GlowPatch({
  size,
  color = "#ffffff",
  opacity = 0.2,
  rgb = false,
  ...props
}: {
  size: [number, number];
  color?: string;
  opacity?: number;
  /** Follow the RGB accent cycle instead of a fixed colour. */
  rgb?: boolean;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const texture = useGlowTexture();
  const material = useRef<MeshBasicMaterial>(null);

  return (
    <mesh {...props} renderOrder={1}>
      <planeGeometry args={size} />
      <meshBasicMaterial
        ref={material}
        map={texture}
        color={color}
        transparent
        opacity={opacity}
        blending={AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
      {rgb && <RgbTint material={material} />}
    </mesh>
  );
}
