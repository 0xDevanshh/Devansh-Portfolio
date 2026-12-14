"use client";

import { Canvas } from "@react-three/fiber";
import { ACESFilmicToneMapping, SRGBColorSpace } from "three";
import { getView, HOME_VIEW } from "@/lib/views";
import Scene from "./Scene";

const home = getView(HOME_VIEW);

/** The fullscreen 3D world. Loaded client-only via ExperienceLoader. */
export default function Experience() {
  return (
    // Canvas fills its parent (100% × 100%); the page's <main> is h-dvh.
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        toneMapping: ACESFilmicToneMapping,
        outputColorSpace: SRGBColorSpace,
      }}
      camera={{ position: [...home.position], fov: 45, near: 0.05, far: 60 }}
    >
      <Scene />
    </Canvas>
  );
}
