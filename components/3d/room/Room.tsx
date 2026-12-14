"use client";

import Interactive from "../Interactive";
import Bookshelf from "./Bookshelf";
import Corkboard from "./Corkboard";
import Desk, { DESK_HEIGHT } from "./Desk";
import DeskLamp from "./DeskLamp";
import FairyLights from "./FairyLights";
import GamingChair from "./GamingChair";
import GamingPC from "./GamingPC";
import Phone from "./Phone";
import Cactus from "./plants/Cactus";
import HangingPothos from "./plants/HangingPothos";
import Monstera from "./plants/Monstera";
import RoomShell from "./RoomShell";
import Rug from "./Rug";
import Window from "./Window";

/**
 * Lays out every room object. Each object is its own component, so any of them
 * can be swapped for a .glb model without touching navigation.
 * Section objects are wrapped in <Interactive viewId> (see lib/views.ts).
 */
export default function Room() {
  return (
    <group>
      <RoomShell />
      <Rug position={[0.4, 0, -0.7]} />
      <Window position={[-1.4, 1.75, -2.99]} />
      <FairyLights />
      <Monstera position={[2.45, 0, -2.4]} />
      <HangingPothos position={[-2.65, 3, -2.65]} />

      {/* Projects: the whole gaming setup */}
      <group position={[0.9, 0, -2.55]}>
        <Interactive viewId="projects" labelPosition={[0, 1.6, 0]}>
          <Desk />
          <GamingPC position={[0.55, 0, -0.05]} />
          {/* Pulled out and turned so it stays clear of the Projects camera. */}
          <GamingChair position={[0.35, 0, 0.95]} rotation={[0, 0.6, 0]} />
          <DeskLamp position={[-0.78, DESK_HEIGHT, -0.24]} />
          <Cactus position={[0.72, DESK_HEIGHT, -0.28]} />

          {/* Contact: the phone on its dock (nested; handles its own hover/click) */}
          <group position={[0.8, DESK_HEIGHT, 0.15]} rotation={[0, -0.15, 0]}>
            <Interactive viewId="contact" labelPosition={[0, 0.3, 0]}>
              <Phone />
            </Interactive>
          </group>
        </Interactive>
      </group>

      {/* Skills: bookshelf against the left wall, facing into the room */}
      <group position={[-2.78, 0, -1.4]} rotation={[0, Math.PI / 2, 0]}>
        <Interactive viewId="skills" labelPosition={[0, 2.2, 0]}>
          <Bookshelf />
        </Interactive>
      </group>

      {/* About: corkboard on the left wall */}
      <group position={[-2.97, 1.7, 0.9]} rotation={[0, Math.PI / 2, 0]}>
        <Interactive viewId="about" labelPosition={[0, 0.62, 0]}>
          <Corkboard />
        </Interactive>
      </group>
    </group>
  );
}
