"use client";

import GlowPatch from "./GlowPatch";

/** A soft pool of moonlight on the floor below the window (no hard edges). */
export default function MoonPatch(props: { position?: [number, number, number] }) {
  return (
    <GlowPatch
      {...props}
      size={[2.2, 1.4]}
      color="#a0afff"
      opacity={0.2}
      rotation={[-Math.PI / 2, 0, 0.15]}
    />
  );
}
