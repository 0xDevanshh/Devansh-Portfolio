"use client";

import { useMemo } from "react";
import { Instance, Instances } from "@react-three/drei";
import { CatmullRomCurve3, TubeGeometry, Vector3 } from "three";
import { ROOM_BOUNDS } from "./RoomShell";

const BULB_COLORS = ["#ffcf8a", "#ffb36b", "#ffe6b8", "#ff9f6b"];
const BULBS = 34;

/** String of warm fairy lights sagging along the top of the back wall (world space). */
export default function FairyLights() {
  const { wire, bulbs } = useMemo(() => {
    // Three swags between hooks along the back wall.
    const hooks = [ROOM_BOUNDS.minX + 0.1, -1.2, 0.5, ROOM_BOUNDS.maxX - 0.1];
    const points: Vector3[] = [];
    for (let i = 0; i < hooks.length - 1; i++) {
      const a = hooks[i];
      const b = hooks[i + 1];
      for (let j = 0; j < 8; j++) {
        const t = j / 8;
        points.push(new Vector3(a + (b - a) * t, 2.86 - Math.sin(t * Math.PI) * 0.22, -2.93));
      }
    }
    points.push(new Vector3(hooks[hooks.length - 1], 2.86, -2.93));
    const curve = new CatmullRomCurve3(points);
    const wire = new TubeGeometry(curve, 160, 0.004, 4, false);
    const bulbs = Array.from({ length: BULBS }, (_, i) => {
      const point = curve.getPointAt((i + 0.5) / BULBS);
      return {
        position: [point.x, point.y - 0.025, point.z + 0.01] as [number, number, number],
        color: BULB_COLORS[i % BULB_COLORS.length],
      };
    });
    return { wire, bulbs };
  }, []);

  return (
    <group>
      <mesh geometry={wire}>
        <meshStandardMaterial color="#2a2a2a" roughness={0.8} />
      </mesh>
      <Instances limit={BULBS}>
        <sphereGeometry args={[0.022, 10, 8]} />
        <meshBasicMaterial toneMapped={false} />
        {bulbs.map((bulb, i) => (
          <Instance key={i} position={bulb.position} color={bulb.color} />
        ))}
      </Instances>
      {/* Faint warm glow spread along the string */}
      <pointLight position={[-1.5, 2.55, -2.6]} color="#ffcf8a" intensity={0.8} distance={3} decay={2} />
      <pointLight position={[1.2, 2.55, -2.6]} color="#ffcf8a" intensity={0.8} distance={3} decay={2} />
    </group>
  );
}
