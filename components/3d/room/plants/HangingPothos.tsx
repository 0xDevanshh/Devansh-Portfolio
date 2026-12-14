"use client";

import type { Group } from "three";
import { PALETTE } from "../palette";
import { useSway } from "../useSway";

const VINES = [
  { angle: 0.3, length: 9 },
  { angle: 1.9, length: 12 },
  { angle: 3.4, length: 7 },
  { angle: 4.7, length: 10 },
];

/** Hanging pothos in a basket. Local origin: the ceiling hook. */
export default function HangingPothos(props: { position?: [number, number, number] }) {
  const sway = useSway<Group>({ amplitude: 0.035, speed: 0.5 });

  return (
    <group {...props}>
      <group ref={sway}>
        {/* Hanging cords */}
        {[0, 1, 2].map((i) => (
          <mesh
            key={i}
            position={[Math.cos((i / 3) * Math.PI * 2) * 0.06, -0.25, Math.sin((i / 3) * Math.PI * 2) * 0.06]}
            rotation={[Math.sin((i / 3) * Math.PI * 2) * 0.22, 0, -Math.cos((i / 3) * Math.PI * 2) * 0.22]}
          >
            <cylinderGeometry args={[0.003, 0.003, 0.5, 4]} />
            <meshStandardMaterial color={PALETTE.cream} />
          </mesh>
        ))}
        {/* Basket */}
        <mesh position={[0, -0.56, 0]} castShadow>
          <sphereGeometry args={[0.16, 18, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshStandardMaterial color={PALETTE.terracotta} roughness={0.8} side={2} />
        </mesh>
        {/* Leafy top */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <mesh
            key={i}
            position={[Math.cos(i * 0.9) * 0.1, -0.53 + (i % 3) * 0.025, Math.sin(i * 0.9) * 0.1]}
            scale={[0.05, 0.035, 0.05]}
          >
            <sphereGeometry args={[1, 8, 6]} />
            <meshStandardMaterial color={i % 2 ? PALETTE.leaf : "#5c9a4f"} roughness={0.6} />
          </mesh>
        ))}
        {/* Trailing vines with small heart-ish leaves */}
        {VINES.map((vine, v) => (
          <group key={v} position={[Math.cos(vine.angle) * 0.14, -0.58, Math.sin(vine.angle) * 0.14]}>
            {Array.from({ length: vine.length }, (_, i) => (
              <mesh
                key={i}
                position={[Math.sin(i * 0.8 + v) * 0.03, -i * 0.065, Math.cos(i * 0.8 + v) * 0.02]}
                rotation={[0, i * 0.9, 0.4]}
                scale={[0.03, 0.026, 0.008]}
              >
                <sphereGeometry args={[1, 6, 5]} />
                <meshStandardMaterial color={i % 2 ? PALETTE.leaf : "#5c9a4f"} roughness={0.6} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}
