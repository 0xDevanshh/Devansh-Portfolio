"use client";

import type { Group } from "three";
import { PALETTE } from "../palette";
import { useSway } from "../useSway";

const LEAVES = [
  { angle: 0.2, tilt: 0.7, height: 0.95, length: 0.42, size: 0.26 },
  { angle: 1.4, tilt: 0.85, height: 0.8, length: 0.38, size: 0.24 },
  { angle: 2.6, tilt: 0.6, height: 1.05, length: 0.4, size: 0.27 },
  { angle: 3.7, tilt: 0.9, height: 0.75, length: 0.36, size: 0.22 },
  { angle: 4.8, tilt: 0.7, height: 0.98, length: 0.44, size: 0.25 },
  { angle: 5.7, tilt: 0.5, height: 1.15, length: 0.3, size: 0.21 },
];

function Leaf({ leaf, index }: { leaf: (typeof LEAVES)[number]; index: number }) {
  const sway = useSway<Group>({ amplitude: 0.06, speed: 0.6 + index * 0.07, phase: index * 1.1 });

  return (
    <group rotation={[0, leaf.angle, 0]}>
      <group ref={sway} position={[0, leaf.height * 0.55, 0]}>
        {/* Stem */}
        <mesh position={[0, leaf.height * 0.25, leaf.length * 0.35]} rotation={[leaf.tilt, 0, 0]}>
          <cylinderGeometry args={[0.008, 0.012, leaf.length, 6]} />
          <meshStandardMaterial color={PALETTE.leafDark} />
        </mesh>
        {/* Leaf blade: a flattened sphere with a notch "split" */}
        <group
          position={[0, leaf.height * 0.4, leaf.length * 0.75]}
          rotation={[leaf.tilt + 0.5, 0, 0]}
        >
          <mesh scale={[leaf.size, leaf.size * 1.1, 0.02]} castShadow>
            <sphereGeometry args={[1, 14, 10]} />
            <meshStandardMaterial color={index % 2 ? PALETTE.leaf : "#4b8a56"} roughness={0.6} />
          </mesh>
          {[-0.4, 0, 0.4].map((y) => (
            <mesh key={y} position={[leaf.size * 0.55, y * leaf.size, 0.022]} rotation={[0, 0, y * 0.6]}>
              <planeGeometry args={[leaf.size * 0.7, 0.012]} />
              <meshStandardMaterial color={PALETTE.leafDark} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

/** Big monstera-style floor plant in a pot. Local origin: floor, centre. */
export default function Monstera(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group {...props}>
      <mesh position={[0, 0.22, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.18, 0.44, 24]} />
        <meshStandardMaterial color={PALETTE.cream} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.43, 0]}>
        <cylinderGeometry args={[0.22, 0.22, 0.02, 24]} />
        <meshStandardMaterial color="#3a2418" roughness={1} />
      </mesh>
      <group position={[0, 0.3, 0]}>
        {LEAVES.map((leaf, i) => (
          <Leaf key={i} leaf={leaf} index={i} />
        ))}
      </group>
    </group>
  );
}
