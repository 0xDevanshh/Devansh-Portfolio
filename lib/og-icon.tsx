import { ImageResponse } from "next/og";
import { getProfile } from "@/lib/content";
import { initialsOf } from "@/lib/initials";
import { OG_COLORS } from "@/lib/og";

/** "DS" in amber on a dark navy rounded square, at any square size. */
export function renderMonogram(px: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: px * 0.22,
          background: `linear-gradient(135deg, ${OG_COLORS.navyLight}, ${OG_COLORS.navy})`,
          color: OG_COLORS.amberSoft,
          fontSize: px * 0.5,
          letterSpacing: -px * 0.02,
        }}
      >
        {initialsOf(getProfile().name)}
      </div>
    ),
    { width: px, height: px },
  );
}
