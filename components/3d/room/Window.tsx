"use client";

import { useMemo } from "react";
import { Instance, Instances } from "@react-three/drei";
import { PALETTE } from "./palette";
import { seededRandom } from "./useSway";

const WIDTH = 1.5;
const HEIGHT = 1.15;

/** Night window on the back wall, facing +z in local space. Local origin: glass centre. */
export default function Window(props: { position?: [number, number, number] }) {
  const { buildings, lights, stars } = useMemo(() => {
    const random = seededRandom(7);
    const buildings: { x: number; w: number; h: number }[] = [];
    let x = -WIDTH / 2;
    while (x < WIDTH / 2) {
      const w = 0.1 + random() * 0.14;
      buildings.push({ x: x + w / 2, w, h: 0.15 + random() * 0.35 });
      x += w + 0.01;
    }
    const lights: [number, number][] = [];
    for (const building of buildings) {
      const count = Math.floor(building.h * 14);
      for (let i = 0; i < count; i++) {
        if (random() < 0.55) continue;
        lights.push([
          building.x + (random() - 0.5) * building.w * 0.7,
          -HEIGHT / 2 + 0.03 + random() * (building.h - 0.06),
        ]);
      }
    }
    const stars: [number, number][] = Array.from({ length: 24 }, () => [
      (random() - 0.5) * WIDTH * 0.95,
      random() * HEIGHT * 0.45,
    ]);
    return { buildings, lights, stars };
  }, []);

  return (
    <group {...props}>
      {/* Sky */}
      <mesh>
        <planeGeometry args={[WIDTH, HEIGHT]} />
        <meshBasicMaterial color="#141d3d" toneMapped={false} />
      </mesh>
      <mesh position={[0, -HEIGHT / 4, 0.001]}>
        <planeGeometry args={[WIDTH, HEIGHT / 2]} />
        <meshBasicMaterial color="#26305e" transparent opacity={0.6} toneMapped={false} />
      </mesh>

      {/* Moon + halo */}
      <mesh position={[0.42, 0.3, 0.004]}>
        <circleGeometry args={[0.1, 32]} />
        <meshBasicMaterial color="#e8ecff" toneMapped={false} />
      </mesh>
      <mesh position={[0.42, 0.3, 0.003]}>
        <circleGeometry args={[0.2, 32]} />
        <meshBasicMaterial color={PALETTE.moon} transparent opacity={0.18} toneMapped={false} />
      </mesh>

      {/* Stars */}
      <Instances limit={stars.length}>
        <circleGeometry args={[0.006, 6]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
        {stars.map(([sx, sy], i) => (
          <Instance key={i} position={[sx, sy, 0.002]} />
        ))}
      </Instances>

      {/* Skyline */}
      {buildings.map((building, i) => (
        <mesh key={i} position={[building.x, -HEIGHT / 2 + building.h / 2, 0.005]}>
          <planeGeometry args={[building.w, building.h]} />
          <meshBasicMaterial color="#0a0e1c" toneMapped={false} />
        </mesh>
      ))}
      {/* City lights: one draw call */}
      <Instances limit={lights.length}>
        <planeGeometry args={[0.014, 0.018]} />
        <meshBasicMaterial color="#ffd27a" toneMapped={false} />
        {lights.map(([lx, ly], i) => (
          <Instance key={i} position={[lx, ly, 0.006]} />
        ))}
      </Instances>

      {/* Frame, mullions and sill */}
      {[
        { p: [0, HEIGHT / 2 + 0.03, 0.03], s: [WIDTH + 0.12, 0.06, 0.06] },
        { p: [0, -HEIGHT / 2 - 0.03, 0.03], s: [WIDTH + 0.12, 0.06, 0.06] },
        { p: [-WIDTH / 2 - 0.03, 0, 0.03], s: [0.06, HEIGHT, 0.06] },
        { p: [WIDTH / 2 + 0.03, 0, 0.03], s: [0.06, HEIGHT, 0.06] },
        { p: [0, 0, 0.02], s: [0.03, HEIGHT, 0.03] },
        { p: [0, 0.08, 0.02], s: [WIDTH, 0.03, 0.03] },
        { p: [0, -HEIGHT / 2 - 0.07, 0.09], s: [WIDTH + 0.24, 0.035, 0.16] },
      ].map((bar, i) => (
        <mesh key={i} position={bar.p as [number, number, number]} castShadow>
          <boxGeometry args={bar.s as [number, number, number]} />
          <meshStandardMaterial color={PALETTE.cream} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}
