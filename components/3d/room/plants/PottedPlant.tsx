"use client";

import type { Group } from "three";
import { PALETTE } from "../palette";
import { useSway } from "../useSway";

/** Small shelf plant: a pot with a few rounded leaves. Local origin: bottom of pot. */
export default function PottedPlant({
  position,
  variant = "spiky",
}: {
  position?: [number, number, number];
  variant?: "spiky" | "round";
}) {
  const leaves = useSway<Group>({ amplitude: 0.05, speed: 0.9, phase: variant === "round" ? 1.7 : 0 });

  return (
    <group position={position}>
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.045, 0.1, 16]} />
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.005, 16]} />
        <meshStandardMaterial color="#3a2418" />
      </mesh>
      <group ref={leaves} position={[0, 0.1, 0]}>
        {variant === "round"
          ? [0, 1, 2, 3, 4].map((i) => (
              <mesh
                key={i}
                position={[Math.cos(i * 1.3) * 0.04, 0.06 + (i % 2) * 0.03, Math.sin(i * 1.3) * 0.04]}
                scale={[0.045, 0.045, 0.045]}
              >
                <sphereGeometry args={[1, 10, 8]} />
                <meshStandardMaterial color={i % 2 ? PALETTE.leaf : PALETTE.leafDark} roughness={0.7} />
              </mesh>
            ))
          : [0, 1, 2, 3, 4, 5].map((i) => (
              <mesh
                key={i}
                position={[0, 0.07, 0]}
                rotation={[Math.cos(i) * 0.5, (i / 6) * Math.PI * 2, Math.sin(i) * 0.5]}
                scale={[0.02, 0.12, 0.012]}
              >
                <sphereGeometry args={[1, 8, 6]} />
                <meshStandardMaterial color={i % 2 ? PALETTE.leaf : PALETTE.leafDark} roughness={0.7} />
              </mesh>
            ))}
      </group>
    </group>
  );
}
