"use client";

import { useState, type ReactNode } from "react";
import { Object3D } from "three";
import { RoundedBox } from "@react-three/drei";
import { useWorldStore } from "@/lib/store";
import { PALETTE } from "./palette";

export const CORK_WIDTH = 2.0;
export const CORK_HEIGHT = 1.3;
const WIDTH = CORK_WIDTH;
const HEIGHT = CORK_HEIGHT;

const NOTES: {
  position: [number, number];
  size: [number, number];
  rotation: number;
  color: string;
  pin: string;
}[] = [
  { position: [-0.66, 0.3], size: [0.4, 0.42], rotation: -0.05, color: "#efe3c8", pin: "#d1495b" },
  { position: [-0.02, 0.3], size: [0.56, 0.34], rotation: 0.03, color: "#f4d35e", pin: "#00798c" },
  { position: [0.64, 0.3], size: [0.44, 0.36], rotation: 0.06, color: "#9ad0c2", pin: "#edae49" },
  { position: [-0.62, -0.27], size: [0.48, 0.34], rotation: 0.04, color: "#f7a072", pin: "#30638e" },
  { position: [0.0, -0.27], size: [0.46, 0.34], rotation: -0.05, color: "#c3b1e1", pin: "#d1495b" },
  { position: [0.62, -0.27], size: [0.48, 0.34], rotation: -0.03, color: "#f4d35e", pin: "#00798c" },
];

/**
 * Wall corkboard with pinned notes, facing +z in local space. Local origin: board centre.
 * In the About view the simple note meshes give way to `notes` (the readable HTML notes).
 */
export default function Corkboard({
  notes,
  ...props
}: {
  notes?: ReactNode;
  position?: [number, number, number];
  rotation?: [number, number, number];
}) {
  const aboutActive = useWorldStore((state) => state.currentView === "about");
  const showMeshes = !(aboutActive && notes);
  // Where the picture light points: the middle of the board.
  const [lightTarget] = useState(() => new Object3D());

  return (
    <group {...props}>
      {/* Brass picture light above the board: a warm pool that keeps it readable at night */}
      <group position={[0, HEIGHT / 2 + 0.1, 0]}>
        <mesh position={[0, 0, 0.07]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.14, 8]} />
          <meshStandardMaterial color="#b8893a" metalness={0.7} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.01, 0.15]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.7, 16, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#b8893a" metalness={0.7} roughness={0.35} side={2} />
        </mesh>
        <mesh position={[0, -0.025, 0.15]}>
          <boxGeometry args={[0.66, 0.006, 0.03]} />
          <meshBasicMaterial color="#ffe1b0" toneMapped={false} />
        </mesh>
        <spotLight
          position={[0, -0.03, 0.16]}
          target={lightTarget}
          color="#ffc684"
          intensity={4}
          distance={2.6}
          angle={1}
          penumbra={0.85}
          decay={2}
        />
      </group>
      <primitive object={lightTarget} position={[0, -0.25, 0]} />
      {/* Frame */}
      <RoundedBox args={[WIDTH + 0.08, HEIGHT + 0.08, 0.04]} radius={0.015} smoothness={2} castShadow>
        <meshStandardMaterial color={PALETTE.woodLight} roughness={0.7} />
      </RoundedBox>
      {/* Cork */}
      <mesh position={[0, 0, 0.021]}>
        <planeGeometry args={[WIDTH, HEIGHT]} />
        <meshStandardMaterial color="#b98a5a" roughness={1} />
      </mesh>
      {aboutActive && notes}
      {/* Notes + pins */}
      {showMeshes && NOTES.map((note, i) => (
        <group
          key={i}
          position={[note.position[0], note.position[1], 0.024 + i * 0.0005]}
          rotation={[0, 0, note.rotation]}
        >
          <mesh>
            <planeGeometry args={note.size} />
            <meshStandardMaterial color={note.color} roughness={0.9} />
          </mesh>
          {/* Scribbled "lines" */}
          {[0.25, 0, -0.25].map((y) => (
            <mesh key={y} position={[0, y * note.size[1], 0.001]}>
              <planeGeometry args={[note.size[0] * 0.65, 0.012]} />
              <meshStandardMaterial color="#5b5145" roughness={1} />
            </mesh>
          ))}
          <mesh position={[0, note.size[1] / 2 - 0.03, 0.012]}>
            <sphereGeometry args={[0.02, 10, 8]} />
            <meshStandardMaterial color={note.pin} roughness={0.4} />
          </mesh>
        </group>
      ))}
      {/* A red string connecting two notes, detective-board style */}
      <mesh visible={showMeshes} position={[0, 0.03, 0.04]} rotation={[0, 0, -0.32]}>
        <boxGeometry args={[1.2, 0.005, 0.002]} />
        <meshStandardMaterial color="#d1495b" />
      </mesh>
    </group>
  );
}
