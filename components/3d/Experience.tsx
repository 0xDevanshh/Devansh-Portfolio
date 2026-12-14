"use client";

import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import { useWorldStore } from "@/lib/store";
import Scene from "./Scene";

/** The fullscreen 3D world. Loaded client-only via ExperienceLoader. */
export default function Experience() {
  const setSceneReady = useWorldStore((state) => state.setSceneReady);

  return (
    // Canvas fills its parent (100% × 100%); the page's <main> is h-dvh.
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        toneMapping: ACESFilmicToneMapping,
        outputColorSpace: SRGBColorSpace,
      }}
      // The rig parks the camera before the first frame; this is just a sane start.
      camera={{ position: [14, 12, 16], fov: 45, near: 0.05, far: 80 }}
      onCreated={() => setSceneReady()}
    >
      <Scene />
    </Canvas>
  );
}
