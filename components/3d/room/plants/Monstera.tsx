"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, DoubleSide, PlaneGeometry, SRGBColorSpace, type Group } from "three";
import { PALETTE } from "../palette";
import { useSway } from "../useSway";

/** Leaves: direction around the pot, stem lean from vertical, stem length, leaf size, droop. */
const LEAVES = [
  { angle: 0.1, lean: 0.35, stem: 0.78, size: 0.42, droop: 0.95 },
  { angle: 0.9, lean: 0.55, stem: 0.62, size: 0.38, droop: 1.1 },
  { angle: 1.8, lean: 0.3, stem: 0.9, size: 0.44, droop: 0.85 },
  { angle: 2.6, lean: 0.6, stem: 0.55, size: 0.34, droop: 1.15 },
  { angle: 3.4, lean: 0.4, stem: 0.8, size: 0.4, droop: 1.0 },
  { angle: 4.3, lean: 0.62, stem: 0.6, size: 0.36, droop: 1.2 },
  { angle: 5.1, lean: 0.32, stem: 0.95, size: 0.42, droop: 0.9 },
  { angle: 5.8, lean: 0.5, stem: 0.7, size: 0.38, droop: 1.05 },
  { angle: 3.0, lean: 0.12, stem: 1.05, size: 0.3, droop: 0.6 },
];

/**
 * A split monstera leaf drawn once on a canvas: heart-shaped blade, slits cut in from
 * the edges toward the midrib, a few holes, and lighter veins. Used with alphaTest.
 */
function useLeafTexture() {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d")!;
    const mid = size / 2;

    // Blade: tip at the top, heart-shaped notch at the bottom (where the stem joins).
    const blade = new Path2D();
    blade.moveTo(mid, 236);
    blade.bezierCurveTo(mid - 40, 250, mid - 124, 214, mid - 122, 128);
    blade.bezierCurveTo(mid - 120, 52, mid - 50, 8, mid, 6);
    blade.bezierCurveTo(mid + 50, 8, mid + 120, 52, mid + 122, 128);
    blade.bezierCurveTo(mid + 124, 214, mid + 40, 250, mid, 236);
    const gradient = context.createLinearGradient(0, 0, size, size);
    gradient.addColorStop(0, "#4f9a5c");
    gradient.addColorStop(1, "#2c6a3a");
    context.fillStyle = gradient;
    context.fill(blade);

    // Veins
    context.strokeStyle = "rgba(170, 220, 160, 0.55)";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(mid, 232);
    context.lineTo(mid, 14);
    context.stroke();

    // Slits from the edge toward the midrib, and small holes near the rib.
    context.globalCompositeOperation = "destination-out";
    context.lineCap = "round";
    context.lineWidth = 11;
    for (const side of [-1, 1]) {
      for (const y of [58, 98, 140, 182]) {
        context.beginPath();
        context.moveTo(mid + side * 130, y - 8);
        context.lineTo(mid + side * 46, y + 10);
        context.stroke();
      }
      for (const y of [80, 122, 162]) {
        context.beginPath();
        context.ellipse(mid + side * 28, y, 5, 9, side * 0.4, 0, Math.PI * 2);
        context.fill();
      }
    }
    context.globalCompositeOperation = "source-over";

    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  }, []);
}

/** A unit plane bent into a gentle cup (edges curl back, the tip arches). Base at y = 0. */
function useLeafGeometry() {
  const geometry = useMemo(() => {
    const plane = new PlaneGeometry(1, 1, 8, 8);
    plane.translate(0, 0.5, 0);
    const positions = plane.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      positions.setZ(i, -0.35 * x * x - 0.18 * y * y);
    }
    plane.computeVertexNormals();
    return plane;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return geometry;
}

function Leaf({
  leaf,
  index,
  geometry,
  texture,
}: {
  leaf: (typeof LEAVES)[number];
  index: number;
  geometry: PlaneGeometry;
  texture: CanvasTexture;
}) {
  const sway = useSway<Group>({ amplitude: 0.04, speed: 0.55 + index * 0.06, phase: index * 1.1 });

  return (
    <group rotation={[0, leaf.angle, 0]}>
      <group ref={sway} rotation={[leaf.lean, 0, 0]}>
        {/* Stem */}
        <mesh position={[0, leaf.stem / 2, 0]}>
          <cylinderGeometry args={[0.007, 0.011, leaf.stem, 6]} />
          <meshStandardMaterial color={PALETTE.leafDark} roughness={0.7} />
        </mesh>
        {/* Blade, hanging outward from the top of the stem */}
        <mesh
          geometry={geometry}
          position={[0, leaf.stem, 0]}
          rotation={[leaf.droop, 0, 0]}
          scale={[leaf.size, leaf.size * 1.05, leaf.size]}
          castShadow
        >
          <meshStandardMaterial map={texture} alphaTest={0.5} side={DoubleSide} roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

/** Monstera in a dark ceramic pot, with split, curved leaves. Local origin: floor, centre. */
export default function Monstera(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const texture = useLeafTexture();
  const geometry = useLeafGeometry();

  return (
    <group {...props}>
      <mesh position={[0, 0.2, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.15, 0.4, 24]} />
        <meshStandardMaterial color="#2b2f36" roughness={0.45} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.39, 0]}>
        <cylinderGeometry args={[0.185, 0.185, 0.02, 24]} />
        <meshStandardMaterial color="#3a2418" roughness={1} />
      </mesh>
      <group position={[0, 0.39, 0]}>
        {LEAVES.map((leaf, i) => (
          <Leaf key={i} leaf={leaf} index={i} geometry={geometry} texture={texture} />
        ))}
      </group>
    </group>
  );
}
