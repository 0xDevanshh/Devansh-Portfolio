import { PALETTE } from "./room/palette";

/**
 * Night-time lighting. The desk lamp (in room/DeskLamp.tsx) is the warm key light
 * and the only shadow caster; the fairy lights carry their own faint glow.
 */
export default function Lights() {
  return (
    <>
      {/* Low, navy-tinted fill so shadows read as deep blue, not black */}
      <ambientLight color="#3b4a7a" intensity={0.55} />
      <hemisphereLight color={PALETTE.moon} groundColor="#3a2418" intensity={0.3} />

      {/* Cool moonlight falling in through the window */}
      <directionalLight position={[-1.4, 2.8, -4.5]} color={PALETTE.moon} intensity={0.7} />

      {/* Cyan spill from the monitor onto the desk and chair */}
      <pointLight position={[0.9, 1.15, -2.35]} color={PALETTE.cyan} intensity={1.6} distance={2.6} decay={2} />
    </>
  );
}
