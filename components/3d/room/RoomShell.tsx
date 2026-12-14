"use client";

import { useMemo } from "react";
import { Instance, Instances } from "@react-three/drei";
import { PALETTE } from "./palette";
import { seededRandom } from "./useSway";

/**
 * The open corner room: back wall at z = minZ, left wall at x = minX. Sized to the
 * furniture (no empty front floor), so the home view frames the objects tightly.
 */
export const ROOM_BOUNDS = { minX: -3, maxX: 2.3, minZ: -3, maxZ: 1.7, height: 3 } as const;

const { minX, maxX, minZ, maxZ, height: HEIGHT } = ROOM_BOUNDS;
const WIDTH = maxX - minX;
const DEPTH = maxZ - minZ;
const CENTER_X = (minX + maxX) / 2;
const CENTER_Z = (minZ + maxZ) / 2;
const THICKNESS = 0.1;

const PLANK_WIDTH = 0.5;
const PLANK_COLORS = ["#8a5a3a", "#93613f", "#80522f", "#9b6a45", "#875735"];

/** Staggered floor planks with slight warm color variation (one draw call). */
function usePlanks() {
  return useMemo(() => {
    const random = seededRandom(11);
    const planks: { position: [number, number, number]; width: number; length: number; color: string }[] = [];
    const columns = Math.ceil(WIDTH / PLANK_WIDTH);
    for (let column = 0; column < columns; column++) {
      const left = minX + PLANK_WIDTH * column;
      const width = Math.min(PLANK_WIDTH, maxX - left);
      let z = minZ - random() * 1.2; // stagger the joints per column
      while (z < maxZ) {
        const length = 1.1 + random() * 0.9;
        const start = Math.max(z, minZ);
        const end = Math.min(z + length, maxZ);
        planks.push({
          position: [left + width / 2, 0.004, (start + end) / 2],
          width,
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
      <mesh position={[CENTER_X, -THICKNESS / 2, CENTER_Z]} receiveShadow>
        <boxGeometry args={[WIDTH, THICKNESS, DEPTH]} />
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
            scale={[plank.width - 0.012, 0.008, plank.length]}
            color={plank.color}
          />
        ))}
      </Instances>

      {/* Back wall */}
      <mesh position={[CENTER_X - THICKNESS / 2, HEIGHT / 2, minZ - THICKNESS / 2]} receiveShadow>
        <boxGeometry args={[WIDTH + THICKNESS, HEIGHT, THICKNESS]} />
        <meshStandardMaterial color={PALETTE.wall} roughness={0.95} />
      </mesh>
      {/* Left wall */}
      <mesh position={[minX - THICKNESS / 2, HEIGHT / 2, CENTER_Z]} receiveShadow>
        <boxGeometry args={[THICKNESS, HEIGHT, DEPTH]} />
        <meshStandardMaterial color={PALETTE.wall} roughness={0.95} />
      </mesh>

      {/* Baseboards */}
      <mesh position={[CENTER_X, 0.06, minZ + 0.015]}>
        <boxGeometry args={[WIDTH, 0.12, 0.03]} />
        <meshStandardMaterial color={PALETTE.wallTrim} />
      </mesh>
      <mesh position={[minX + 0.015, 0.06, CENTER_Z]}>
        <boxGeometry args={[0.03, 0.12, DEPTH]} />
        <meshStandardMaterial color={PALETTE.wallTrim} />
      </mesh>
    </group>
  );
}
