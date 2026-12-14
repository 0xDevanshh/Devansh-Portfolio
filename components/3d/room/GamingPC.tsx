"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type { MeshStandardMaterial } from "three";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { PALETTE } from "./palette";

const W = 0.24;
const H = 0.5;
const D = 0.46;

/** Gaming PC tower with RGB strips that slowly cycle hue. Local origin: floor, centre. */
export default function GamingPC(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const strips = useRef<(MeshStandardMaterial | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.elapsedTime;
    strips.current.forEach((material, i) => {
      material?.emissive.setHSL((t * 0.05 + i * 0.12) % 1, 0.9, 0.55);
    });
  });

  return (
    <group {...props}>
      <RoundedBox
        args={[W, H, D]}
        radius={0.02}
        smoothness={3}
        position={[0, H / 2 + 0.02, 0]}
        castShadow
      >
        <meshStandardMaterial color={PALETTE.black} roughness={0.45} metalness={0.2} />
      </RoundedBox>
      {/* Feet */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[0, 0.01, side * (D / 2 - 0.05)]}>
          <boxGeometry args={[W, 0.02, 0.04]} />
          <meshStandardMaterial color={PALETTE.charcoal} />
        </mesh>
      ))}
      {/* Tinted glass side panel (faces +x, toward the room) */}
      <mesh position={[W / 2 + 0.001, H / 2 + 0.02, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[D - 0.06, H - 0.06]} />
        <meshStandardMaterial color="#0d1018" roughness={0.1} metalness={0.4} />
      </mesh>
      {/* RGB strips: two vertical on the front, one along the glass panel */}
      {[
        { position: [-W / 2 + 0.04, H / 2 + 0.02, D / 2 + 0.002], size: [0.012, H - 0.08] },
        { position: [W / 2 - 0.04, H / 2 + 0.02, D / 2 + 0.002], size: [0.012, H - 0.08] },
      ].map((strip, i) => (
        <mesh key={i} position={strip.position as [number, number, number]}>
          <planeGeometry args={strip.size as [number, number]} />
          <meshStandardMaterial
            ref={(material) => {
              strips.current[i] = material;
            }}
            color={PALETTE.black}
            emissive="#ff3df5"
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
      ))}
      <mesh
        position={[W / 2 + 0.002, H / 2 + 0.02, 0]}
        rotation={[0, Math.PI / 2, 0]}
      >
        <ringGeometry args={[0.07, 0.085, 32]} />
        <meshStandardMaterial
          ref={(material) => {
            strips.current[2] = material;
          }}
          color={PALETTE.black}
          emissive="#3dd6ff"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}
