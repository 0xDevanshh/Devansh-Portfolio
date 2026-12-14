import { PALETTE } from "./room/palette";

/**
 * Night-time lighting. Warm key lights live with their objects:
 * - desk lamp (room/DeskLamp.tsx): the only shadow caster
 * - floor lamp (room/FloorLamp.tsx): lifts the left corner
 * - bookshelf LED strips (room/Bookshelf.tsx)
 * - fairy lights (room/FairyLights.tsx)
 */
export default function Lights() {
  return (
    <>
      {/* Low navy fill so shadows read as deep blue, not black */}
      <ambientLight color="#3b4a7a" intensity={0.35} />
      {/* Low warm sky/ground bounce so every surface stays readable */}
      <hemisphereLight color="#ffd9b0" groundColor="#3a2418" intensity={0.45} />

      {/* Gentle cool moonlight falling in through the window */}
      <directionalLight position={[-1.4, 2.8, -4.5]} color={PALETTE.moon} intensity={0.45} />

      {/* Soft cyan spill from the monitor onto the desk and back wall */}
      <pointLight
        position={[0.9, 1.25, -2.4]}
        color={PALETTE.cyan}
        intensity={0.9}
        distance={2.4}
        decay={2}
      />
    </>
  );
}
