"use client";

import CorkboardNotes, { NOTES_PX_HEIGHT, NOTES_PX_WIDTH } from "@/components/sections/CorkboardNotes";
import { useWorldContent } from "@/components/WorldContentProvider";
import Interactive from "../Interactive";
import ScreenHtml from "../ScreenHtml";
import Bookshelf from "./Bookshelf";
import Corkboard, { CORK_WIDTH } from "./Corkboard";
import Desk, { DESK_HEIGHT } from "./Desk";
import FloorLamp from "./FloorLamp";
import DeskLamp from "./DeskLamp";
import FairyLights from "./FairyLights";
import GamingChair from "./GamingChair";
import GamingPC from "./GamingPC";
import MonitorScreen from "./MonitorScreen";
import Phone from "./Phone";
import PhoneScreen from "./PhoneScreen";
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
 * Content comes from the server via WorldContentProvider (R3F bridges context into
 * the Canvas); it is passed on as props because drei <Html> does not get context.
 */
export default function Room() {
  const { profile, projects, skills, experience, education, achievements } = useWorldContent();

  return (
    <group>
      <RoomShell />
      <Rug position={[0.4, 0.012, -0.7]} />
      <MoonPatch position={[-1.1, 0.03, -1.85]} />
      <Window position={[-1.4, 1.75, -2.99]} />
      <FairyLights />
      {/* Warm pool in the front-left corner, just past the corkboard's edge */}
      <FloorLamp position={[-2.62, 0, 1.5]} />
      {/* Back-left, under the window and clear of the bookshelf camera */}
      <group position={[-2.0, 0, -2.7]} scale={0.75}>
        <Monstera rotation={[0, 0.6, 0]} />
      </group>
      <HangingPothos position={[-2.65, 3, -2.65]} />

      {/* Projects: the whole gaming setup */}
      <group position={[0.9, 0, -2.55]}>
        <Interactive viewId="projects">
          <Desk screen={<MonitorScreen projects={projects} />} />
          {/* On the floor right of the desk; glass side and front fans face the home camera */}
          <GamingPC position={[1.15, 0, -0.05]} />
          {/* Turned toward the desk; placed clear of every section camera (desktop and mobile) */}
          <GamingChair position={[1.05, 0, 1.3]} rotation={[0, 0.4, 0]} />
          <DeskLamp position={[-0.75, DESK_HEIGHT, -0.32]} />
          <Cactus position={[0.72, DESK_HEIGHT, -0.28]} />

          {/* Contact: the phone on its dock (nested; handles its own hover/click) */}
          <group position={[0.8, DESK_HEIGHT, 0.15]} rotation={[0, -0.15, 0]}>
            <Interactive viewId="contact">
              <Phone screen={<PhoneScreen profile={profile} />} />
            </Interactive>
          </group>
        </Interactive>
      </group>

      {/* Skills: bookshelf against the left wall, facing into the room */}
      <group position={[-2.78, 0, -1.4]} rotation={[0, Math.PI / 2, 0]}>
        <Interactive viewId="skills">
          <Bookshelf groups={skills} />
        </Interactive>
      </group>

      {/* About: corkboard on the left wall (clear of the floor lamp) */}
      <group position={[-2.97, 1.7, 0.25]} rotation={[0, Math.PI / 2, 0]}>
        <Interactive viewId="about">
          <Corkboard
            notes={
              <ScreenHtml
                pxWidth={NOTES_PX_WIDTH}
                pxHeight={NOTES_PX_HEIGHT}
                worldWidth={CORK_WIDTH}
                position={[0, 0, 0.026]}
                ariaHidden
                interactive={false}
              >
                <CorkboardNotes
                  profile={profile}
                  experience={experience}
                  education={education}
                  achievements={achievements}
                />
              </ScreenHtml>
            }
          />
        </Interactive>
      </group>
    </group>
  );
}
