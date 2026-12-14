"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { Mesh } from "three";

// TEMPORARY smoke test for Phase 1 — replaced by the real room in a later phase.

function SpinningBox() {
  const mesh = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.x += delta * 0.3;
    mesh.current.rotation.y += delta * 0.5;
  });

  return (
    <mesh ref={mesh}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color="#6366f1" />
    </mesh>
  );
}

export default function Experience() {
  return (
    // Canvas fills its parent (100% × 100%); the page's <main> is h-dvh.
    <Canvas camera={{ position: [3, 2, 4], fov: 50 }} dpr={[1, 2]}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />
      <SpinningBox />
      <OrbitControls enableDamping />
    </Canvas>
  );
}
