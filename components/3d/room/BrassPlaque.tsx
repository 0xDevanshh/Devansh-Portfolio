"use client";

import { useCallback } from "react";
import { fitText, pageFont, useCanvasTexture } from "../useCanvasTexture";

const PX_WIDTH = 512;
const PX_HEIGHT = 96;

/**
 * A small brass label plate with an engraved name (decorative: the same names are
 * HTML in the skills panel). Glows when `highlighted`. Local origin: plate centre, facing +z.
 */
export default function BrassPlaque({
  label,
  width,
  highlighted = false,
  position,
}: {
  label: string;
  width: number;
  highlighted?: boolean;
  position?: [number, number, number];
}) {
  const draw = useCallback(
    (context: CanvasRenderingContext2D, w: number, h: number) => {
      const gradient = context.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, "#e8c879");
      gradient.addColorStop(0.5, "#c49a45");
      gradient.addColorStop(1, "#9c7630");
      context.fillStyle = gradient;
      context.fillRect(0, 0, w, h);
      // Bevel
      context.strokeStyle = "rgba(255, 240, 200, 0.6)";
      context.lineWidth = 4;
      context.strokeRect(4, 4, w - 8, h - 8);
      // Screws
      context.fillStyle = "#7a5a22";
      for (const x of [18, w - 18]) {
        context.beginPath();
        context.arc(x, h / 2, 6, 0, Math.PI * 2);
        context.fill();
      }
      // Engraved text: dark fill with a light lower edge.
      const family = pageFont();
      const text = label.toUpperCase();
      fitText(context, text, w - 72, 44, 700, family);
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = "rgba(255, 236, 190, 0.55)";
      context.fillText(text, w / 2, h / 2 + 2);
      context.fillStyle = "#3b2a10";
      context.fillText(text, w / 2, h / 2);
    },
    [label],
  );
  const texture = useCanvasTexture(PX_WIDTH, PX_HEIGHT, draw);

  return (
    <mesh position={position}>
      <boxGeometry args={[width, width * (PX_HEIGHT / PX_WIDTH), 0.006]} />
      <meshStandardMaterial
        map={texture}
        metalness={0.55}
        roughness={0.35}
        emissive="#ffb36b"
        emissiveIntensity={highlighted ? 0.45 : 0}
      />
    </mesh>
  );
}
