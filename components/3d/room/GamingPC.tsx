"use client";

import { useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import type { MeshStandardMaterial, PointLight } from "three";
import { PALETTE } from "./palette";
import { useRgbCycle } from "./useRgbCycle";

/** Case size: depth along x (front panel faces +x), height, width along z (glass faces +z). */
const DEPTH = 0.44;
const HEIGHT = 0.48;
const WIDTH = 0.22;
const FOOT = 0.025;
const MID_Y = FOOT + HEIGHT / 2;

/** A glowing RGB part whose colour follows the accent cycle (offset along the loop). */
function RgbMaterial({ offset = 0, intensity = 2.2 }: { offset?: number; intensity?: number }) {
  const material = useRef<MeshStandardMaterial>(null);
  useRgbCycle((color) => material.current?.emissive.copy(color), offset);
  return (
    <meshStandardMaterial
      ref={material}
      color={PALETTE.black}
      emissive="#8b5cf6"
      emissiveIntensity={intensity}
      toneMapped={false}
    />
  );
}

/** A case fan: RGB ring with dark blades, facing +z in local space. */
function Fan({ radius, offset, position, rotation }: {
  radius: number;
  offset: number;
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <ringGeometry args={[radius * 0.82, radius, 32]} />
        <RgbMaterial offset={offset} />
      </mesh>
      <mesh position={[0, 0, -0.002]}>
        <circleGeometry args={[radius * 0.82, 24]} />
        <meshStandardMaterial color="#0b0b10" roughness={0.6} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[0, 0, 0.001]} rotation={[0, 0, (i / 5) * Math.PI * 2]}>
          <planeGeometry args={[radius * 0.22, radius * 1.4]} />
          <meshStandardMaterial color="#1c1d26" roughness={0.5} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0.002]}>
        <circleGeometry args={[radius * 0.22, 16]} />
        <meshStandardMaterial color="#26272f" />
      </mesh>
    </group>
  );
}

/**
 * Gaming PC tower: tempered-glass side (+z) showing an RGB cooler, GPU and RAM, three
 * RGB fans on the front (+x), and a soft coloured light that spills onto the wall/floor.
 * Local origin: floor, centre.
 */
export default function GamingPC(props: {
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const light = useRef<PointLight>(null);
  useRgbCycle((color) => light.current?.color.copy(color), 0.1);

  return (
    <group {...props}>
      {/* Feet */}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * (DEPTH / 2 - 0.05), FOOT / 2, 0]}>
          <boxGeometry args={[0.05, FOOT, WIDTH - 0.02]} />
          <meshStandardMaterial color={PALETTE.charcoal} />
        </mesh>
      ))}
      {/* Case shell: back half-box behind the glass, top, bottom and the far side */}
      <mesh position={[0, MID_Y, -WIDTH / 2 + 0.005]} castShadow>
        <boxGeometry args={[DEPTH, HEIGHT, 0.01]} />
        <meshStandardMaterial color="#0d0e13" roughness={0.5} metalness={0.3} />
      </mesh>
      {[FOOT + 0.006, FOOT + HEIGHT - 0.006].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <boxGeometry args={[DEPTH, 0.012, WIDTH]} />
          <meshStandardMaterial color={PALETTE.black} roughness={0.45} metalness={0.3} />
        </mesh>
      ))}
      <mesh position={[-DEPTH / 2 + 0.006, MID_Y, 0]} castShadow>
        <boxGeometry args={[0.012, HEIGHT, WIDTH]} />
        <meshStandardMaterial color={PALETTE.black} roughness={0.45} metalness={0.3} />
      </mesh>
      {/* Front panel (+x) with three RGB intake fans */}
      <RoundedBox
        args={[0.02, HEIGHT, WIDTH]}
        radius={0.006}
        smoothness={2}
        position={[DEPTH / 2 - 0.01, MID_Y, 0]}
        castShadow
      >
        <meshStandardMaterial color={PALETTE.black} roughness={0.4} metalness={0.3} />
      </RoundedBox>
      {[0.32, 0, -0.32].map((fraction, i) => (
        <Fan
          key={fraction}
          radius={0.07}
          offset={i * 0.08}
          position={[DEPTH / 2 + 0.001, MID_Y + fraction * HEIGHT * 0.95, 0]}
          rotation={[0, Math.PI / 2, 0]}
        />
      ))}

      {/* Inside, seen through the glass */}
      <Fan radius={0.065} offset={0.3} position={[-0.04, MID_Y + 0.1, -WIDTH / 2 + 0.06]} />
      <Fan radius={0.055} offset={0.4} position={[-DEPTH / 2 + 0.07, MID_Y + 0.14, -WIDTH / 2 + 0.02]} />
      {/* GPU with an RGB edge */}
      <mesh position={[0.02, MID_Y - 0.08, -0.02]}>
        <boxGeometry args={[0.3, 0.045, 0.12]} />
        <meshStandardMaterial color="#1a1b22" roughness={0.4} metalness={0.5} />
      </mesh>
      <mesh position={[0.02, MID_Y - 0.08, 0.041]}>
        <planeGeometry args={[0.28, 0.008]} />
        <RgbMaterial offset={0.55} />
      </mesh>
      {/* RAM sticks */}
      {[0, 1].map((i) => (
        <mesh key={i} position={[0.1 + i * 0.02, MID_Y + 0.1, -WIDTH / 2 + 0.05]}>
          <boxGeometry args={[0.008, 0.08, 0.05]} />
          <RgbMaterial offset={0.2 + i * 0.05} intensity={1.6} />
        </mesh>
      ))}
      {/* Vertical RGB strip along the front edge of the glass */}
      <mesh position={[DEPTH / 2 - 0.03, MID_Y, WIDTH / 2 - 0.012]}>
        <boxGeometry args={[0.008, HEIGHT - 0.05, 0.006]} />
        <RgbMaterial offset={0.7} />
      </mesh>
      {/* Tempered glass side panel */}
      <mesh position={[0, MID_Y, WIDTH / 2]}>
        <boxGeometry args={[DEPTH - 0.004, HEIGHT - 0.004, 0.006]} />
        <meshStandardMaterial
          color="#1b2030"
          transparent
          opacity={0.25}
          roughness={0.05}
          metalness={0.6}
          depthWrite={false}
        />
      </mesh>

      {/* Soft coloured spill onto the wall and floor (no shadows) */}
      <pointLight ref={light} position={[0.1, 0.35, 0.3]} intensity={1.1} distance={2.2} decay={2} />
    </group>
  );
}
