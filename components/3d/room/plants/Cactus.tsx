"use client";

import type { Group } from "three";
import { PALETTE } from "../palette";
import { useSway } from "../useSway";

/** Small desk cactus. Local origin: bottom of pot. */
export default function Cactus(props: { position?: [number, number, number] }) {
  const sway = useSway<Group>({ amplitude: 0.015, speed: 0.7, phase: 2.4 });

  return (
    <group {...props}>
      <mesh position={[0, 0.035, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.035, 0.07, 14]} />
        <meshStandardMaterial color={PALETTE.terracotta} roughness={0.8} />
      </mesh>
      <group ref={sway} position={[0, 0.07, 0]}>
        <mesh position={[0, 0.06, 0]} castShadow>
          <capsuleGeometry args={[0.028, 0.08, 4, 10]} />
          <meshStandardMaterial color="#4f8a5b" roughness={0.7} />
        </mesh>
        {/* Arm */}
        <mesh position={[0.035, 0.075, 0]} rotation={[0, 0, -0.9]}>
          <capsuleGeometry args={[0.013, 0.025, 4, 8]} />
          <meshStandardMaterial color="#4f8a5b" roughness={0.7} />
        </mesh>
        {/* Flower */}
        <mesh position={[0, 0.135, 0]}>
          <sphereGeometry args={[0.012, 8, 6]} />
          <meshStandardMaterial color="#f28aa8" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}
