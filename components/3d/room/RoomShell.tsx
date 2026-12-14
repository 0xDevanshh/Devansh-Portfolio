"use client";

import { useMemo } from "react";
import { Instance, Instances } from "@react-three/drei";
import { PALETTE } from "./palette";
import { seededRandom } from "./useSway";

const SIZE = 6;
const HEIGHT = 3;
const THICKNESS = 0.1;
const HALF = SIZE / 2;

const PLANK_WIDTH = 0.5;
const PLANK_COLORS = ["#8a5a3a", "#93613f", "#80522f", "#9b6a45", "#875735"];

/** Staggered floor planks with slight warm color variation (one draw call). */
function usePlanks() {
  return useMemo(() => {
    const random = seededRandom(11);
    const planks: { position: [number, number, number]; length: number; color: string }[] = [];
    for (let column = 0; column < SIZE / PLANK_WIDTH; column++) {
      let z = -HALF - random() * 1.2; // stagger the joints per column
      while (z < HALF) {
        const length = 1.1 + random() * 0.9;
        const start = Math.max(z, -HALF);
        const end = Math.min(z + length, HALF);
        planks.push({
          position: [-HALF + PLANK_WIDTH * (column + 0.5), 0.004, (start + end) / 2],
          length: end - start - 0.012,
          color: PLANK_COLORS[Math.floor(random() * PLANK_COLORS.length)],
        });
        z += length;
      }
    }
    return planks;
  }, []);
}

/** Floor plus the back and left walls of the open corner room. */
export default function RoomShell() {
  const planks = usePlanks();

  return (
    <group>
      {/* Floor */}
      <mesh position={[0, -THICKNESS / 2, 0]} receiveShadow>
        <boxGeometry args={[SIZE, THICKNESS, SIZE]} />
        <meshStandardMaterial color={PALETTE.floor} roughness={0.85} />
      </mesh>
      {/* Planks (the dark floor shows through the gaps as seams) */}
      <Instances limit={planks.length} receiveShadow>
        <boxGeometry />
        <meshStandardMaterial roughness={0.8} />
        {planks.map((plank, i) => (
          <Instance
            key={i}
            position={plank.position}
            scale={[PLANK_WIDTH - 0.012, 0.008, plank.length]}
            color={plank.color}
          />
        ))}
      </Instances>

      {/* Back wall */}
      <mesh position={[0, HEIGHT / 2, -HALF - THICKNESS / 2]} receiveShadow>
        <boxGeometry args={[SIZE + THICKNESS * 2, HEIGHT, THICKNESS]} />
        <meshStandardMaterial color={PALETTE.wall} roughness={0.95} />
      </mesh>
      {/* Left wall */}
      <mesh position={[-HALF - THICKNESS / 2, HEIGHT / 2, 0]} receiveShadow>
        <boxGeometry args={[THICKNESS, HEIGHT, SIZE]} />
        <meshStandardMaterial color={PALETTE.wall} roughness={0.95} />
      </mesh>

      {/* Baseboards */}
      <mesh position={[0, 0.06, -HALF + 0.015]}>
        <boxGeometry args={[SIZE, 0.12, 0.03]} />
        <meshStandardMaterial color={PALETTE.wallTrim} />
      </mesh>
      <mesh position={[-HALF + 0.015, 0.06, 0]}>
        <boxGeometry args={[0.03, 0.12, SIZE]} />
        <meshStandardMaterial color={PALETTE.wallTrim} />
      </mesh>
    </group>
  );
}
