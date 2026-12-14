import { ImageResponse } from "next/og";
import { getFeaturedProjects, getProfile } from "@/lib/content";
import { OG_COLORS, OG_SIZE, OgChip, OgFrame } from "@/lib/og";

const { name, role } = getProfile();

export const alt = `${name}, ${role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** The site's link preview: name, role, tagline and the three headline results. */
export default function Image() {
  const { tagline } = getProfile();
  const metrics = getFeaturedProjects().map((project) => project.heroMetric);

  return new ImageResponse(
    (
      <OgFrame>
        <div style={{ display: "flex", fontSize: 84, letterSpacing: -2, lineHeight: 1.05 }}>{name}</div>
        <div style={{ display: "flex", fontSize: 40, color: OG_COLORS.amberSoft, marginTop: 12 }}>{role}</div>
        <div style={{ display: "flex", fontSize: 32, color: OG_COLORS.muted, marginTop: 24, maxWidth: 960, lineHeight: 1.35 }}>
          {tagline}
        </div>
        <div style={{ display: "flex", gap: 16, marginTop: 40 }}>
          {metrics.map((metric) => (
            <OgChip key={metric}>{metric}</OgChip>
          ))}
        </div>
      </OgFrame>
    ),
    size,
  );
}
