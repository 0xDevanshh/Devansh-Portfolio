"use client";

import { useCallback } from "react";
import type { Profile } from "@/content/types";
import ContactApp, { PHONE_PX_HEIGHT, PHONE_PX_WIDTH } from "@/components/sections/ContactApp";
import { initialsOf } from "@/components/WorldContentProvider";
import { useWorldStore } from "@/lib/store";
import ScreenHtml from "../ScreenHtml";
import { fitText, pageFont, useCanvasTexture } from "../useCanvasTexture";
import { PHONE_SCREEN_HEIGHT, PHONE_SCREEN_WIDTH } from "./Phone";

/**
 * The phone's screen: a static preview (avatar, name, role) as a CanvasTexture, and
 * the live contact app on top while the contact view is open.
 */
export default function PhoneScreen({ profile }: { profile: Profile }) {
  const live = useWorldStore((state) => state.currentView === "contact");

  const draw = useCallback(
    (context: CanvasRenderingContext2D, width: number, height: number) => {
      const family = pageFont();
      const background = context.createRadialGradient(width / 2, 0, 0, width / 2, 0, height * 0.7);
      background.addColorStop(0, "#1b2a4a");
      background.addColorStop(1, "#0a1220");
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);

      // Avatar
      const avatar = context.createLinearGradient(width / 2 - 60, 120, width / 2 + 60, 240);
      avatar.addColorStop(0, "#f5c16c");
      avatar.addColorStop(1, "#e07a3f");
      context.fillStyle = avatar;
      context.beginPath();
      context.arc(width / 2, 190, 64, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#0b1220";
      context.font = `600 52px ${family}`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(initialsOf(profile.name), width / 2, 192);

      context.fillStyle = "#f2f7ff";
      fitText(context, profile.name, width - 48, 34, 600, family);
      context.fillText(profile.name, width / 2, 300);
      context.fillStyle = "#f5d28a";
      fitText(context, profile.role, width - 48, 20, 500, family);
      context.fillText(profile.role, width / 2, 340);

      // Button placeholders
      ["#f2f2f2", "#2a3346", "#2a3346", "#1a2233"].forEach((color, i) => {
        context.fillStyle = color;
        context.beginPath();
        context.roundRect(24, 430 + i * 56, width - 48, 44, 12);
        context.fill();
      });
    },
    [profile.name, profile.role],
  );
  const texture = useCanvasTexture(PHONE_PX_WIDTH, PHONE_PX_HEIGHT, draw);

  return (
    <>
      <mesh>
        <planeGeometry args={[PHONE_SCREEN_WIDTH, PHONE_SCREEN_HEIGHT]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {live && (
        <ScreenHtml
          pxWidth={PHONE_PX_WIDTH}
          pxHeight={PHONE_PX_HEIGHT}
          worldWidth={PHONE_SCREEN_WIDTH}
          position={[0, 0, 0.0005]}
          ariaHidden
          className="overflow-hidden rounded-[18px]"
        >
          <ContactApp profile={profile} />
        </ScreenHtml>
      )}
    </>
  );
}
