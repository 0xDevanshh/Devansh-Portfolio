import { PALETTE } from "./room/palette";

/**
 * Night-time lighting: a very low fill so corners and upper walls fall into warm
 * shadow, and light comes in pools from the objects that own it:
 * - desk lamp (room/DeskLamp.tsx): the only shadow caster
 * - floor lamp (room/FloorLamp.tsx) and the corkboard picture light (room/Corkboard.tsx)
 * - bookshelf LED strips (room/Bookshelf.tsx), fairy lights (room/FairyLights.tsx)
 * - RGB accents: monitor bias light (room/Desk.tsx) and the PC (room/GamingPC.tsx)
 * - cool moonlight through the window (below) and its floor patch (room/MoonPatch.tsx)
 */
export default function Lights() {
  return (
    <>
      {/* Very low navy fill: shadows read as deep blue, never pure black */}
      <ambientLight color="#3b4a7a" intensity={0.14} />
      {/* Faint warm bounce */}
      <hemisphereLight color="#ffd9b0" groundColor="#3a2418" intensity={0.12} />
      {/* Cool moonlight falling in through the window */}
      <directionalLight position={[-1.4, 2.8, -4.5]} color={PALETTE.moon} intensity={0.6} />
    </>
  );
}
