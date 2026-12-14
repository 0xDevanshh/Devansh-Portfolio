"use client";

import CameraRig from "./CameraRig";
import Lights from "./Lights";
import Room from "./room/Room";
import { PALETTE } from "./room/palette";

export default function Scene() {
  return (
    <>
      <color attach="background" args={[PALETTE.night]} />
      <fog attach="fog" args={[PALETTE.night, 11, 24]} />
      <Lights />
      <Room />
      <CameraRig />
    </>
  );
}
