"use client";

import { useMemo } from "react";
import { AdditiveBlending, CanvasTexture, SRGBColorSpace } from "three";

/** Radial-gradient texture (drawn once) for a soft, feathered light pool. */
function useGlowTexture() {
  return useMemo(() => {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d")!;
    const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(160,175,255,1)");
    gradient.addColorStop(0.45, "rgba(123,140,255,0.45)");
    gradient.addColorStop(1, "rgba(123,140,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    return texture;
  }, []);
}

/** A soft pool of moonlight on the floor below the window (no hard edges). */
export default function MoonPatch(props: { position?: [number, number, number] }) {
  const texture = useGlowTexture();

  return (
    <mesh {...props} rotation={[-Math.PI / 2, 0, 0.15]} renderOrder={1}>
      <planeGeometry args={[2.2, 1.4]} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0.18}
        blending={AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
