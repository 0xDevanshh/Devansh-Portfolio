"use client";

import Interactive from "../Interactive";
import Bookshelf from "./Bookshelf";
import Corkboard from "./Corkboard";
import Desk, { DESK_HEIGHT } from "./Desk";
import FloorLamp from "./FloorLamp";
import DeskLamp from "./DeskLamp";
import FairyLights from "./FairyLights";
import GamingChair from "./GamingChair";
import GamingPC from "./GamingPC";
import Phone from "./Phone";
import Cactus from "./plants/Cactus";
import HangingPothos from "./plants/HangingPothos";
import Monstera from "./plants/Monstera";
import MoonPatch from "./MoonPatch";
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
      <Rug position={[0.4, 0.012, -0.7]} />
      <MoonPatch position={[-1.1, 0.03, -1.85]} />
      <Window position={[-1.4, 1.75, -2.99]} />
      <FairyLights />
      {/* Warm second light source for the left corner, between shelf and corkboard */}
      <FloorLamp position={[-2.55, 0, -0.25]} />
      {/* Turned so no leaf reaches toward the desk (keeps the Projects view clear). */}
      <Monstera position={[2.7, 0, -2.5]} rotation={[0, 1.56, 0]} />
      <HangingPothos position={[-2.65, 3, -2.65]} />

      {/* Projects: the whole gaming setup */}
      <group position={[0.9, 0, -2.55]}>
        <Interactive viewId="projects">
          <Desk />
          <GamingPC position={[0.55, 0, -0.05]} />
          {/* Pushed aside so it never blocks the Projects, Skills or Contact cameras. */}
          <GamingChair position={[1.15, 0, 1.1]} rotation={[0, 0.7, 0]} />
          <DeskLamp position={[-0.75, DESK_HEIGHT, -0.32]} />
          <Cactus position={[0.72, DESK_HEIGHT, -0.28]} />

          {/* Contact: the phone on its dock (nested; handles its own hover/click) */}
          <group position={[0.8, DESK_HEIGHT, 0.15]} rotation={[0, -0.15, 0]}>
            <Interactive viewId="contact">
              <Phone />
            </Interactive>
          </group>
        </Interactive>
      </group>

      {/* Skills: bookshelf against the left wall, facing into the room */}
      <group position={[-2.78, 0, -1.4]} rotation={[0, Math.PI / 2, 0]}>
        <Interactive viewId="skills">
          <Bookshelf />
        </Interactive>
      </group>

      {/* About: corkboard on the left wall */}
      <group position={[-2.97, 1.7, 0.9]} rotation={[0, Math.PI / 2, 0]}>
        <Interactive viewId="about">
          <Corkboard />
        </Interactive>
      </group>
    </group>
  );
}
