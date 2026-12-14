"use client";

import { useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import { Fog } from "three";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import CameraRig from "./CameraRig";
import Hotspots from "./Hotspots";
import Lights from "./Lights";
import ProgressReporter from "./ProgressReporter";
import Room from "./room/Room";

/** Matches the centre of the page's radial-gradient backdrop (see app/page.tsx). */
const FOG_COLOR = "#121a33";

/**
 * Subtle depth fog that scales with the camera distance, so the room looks the same
 * whether the camera is close (desktop) or far back (portrait phones).
 */
function AdaptiveFog() {
  useFrame(({ scene, camera }) => {
    if (!(scene.fog instanceof Fog)) return;
    const distance = camera.position.length();
    scene.fog.near = distance + 1.5;
    scene.fog.far = distance * 2.2 + 14;
  });
  return <fog attach="fog" args={[FOG_COLOR, 14, 40]} />;
}

export default function Scene() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      {/* No background color: the canvas is transparent over a CSS radial gradient. */}
      <AdaptiveFog />
      <Lights />
      <Room />
      {/* Faint floating dust so the space around the room feels intentional. */}
      <Sparkles
        count={70}
        scale={[16, 9, 16]}
        position={[0, 3, 0]}
        size={1.6}
        speed={reducedMotion ? 0 : 0.15}
        opacity={0.35}
        color="#ffe2b8"
        noise={0.6}
      />
      <Hotspots />
      <CameraRig />
      <ProgressReporter />
    </>
  );
}
