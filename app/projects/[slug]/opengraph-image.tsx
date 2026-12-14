import { ImageResponse } from "next/og";
import { getProjectBySlug, getProjects } from "@/lib/content";
import { OG_COLORS, OG_SIZE, OgFrame } from "@/lib/og";

export const alt = "Project case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

/** Per-project link preview: title, summary and the headline result. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  return new ImageResponse(
    (
      <OgFrame label="Case study">
        {project ? (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 76, letterSpacing: -2, lineHeight: 1.05 }}>{project.title}</div>
            <div
              style={{
                display: "flex",
                fontSize: 30,
                color: OG_COLORS.muted,
                marginTop: 20,
                maxWidth: 1000,
                lineHeight: 1.35,
                maxHeight: 122,
                overflow: "hidden",
              }}
            >
              {project.summary}
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 36 }}>
              <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: OG_COLORS.muted, textTransform: "uppercase" }}>
                Headline result
              </div>
              <div style={{ display: "flex", fontSize: 64, color: OG_COLORS.amber }}>{project.heroMetric}</div>
            </div>
          </div>
        ) : (
          <div style={{ display: "flex", fontSize: 64 }}>Project</div>
        )}
      </OgFrame>
    ),
    size,
  );
}
