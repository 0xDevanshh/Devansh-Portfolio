import type { ReactNode } from "react";
import { getProfile } from "@/lib/content";
import { initialsOf } from "@/lib/initials";

/** Open Graph / Twitter card size. */
export const OG_SIZE = { width: 1200, height: 630 };

export const OG_COLORS = {
  navy: "#070a14",
  navyLight: "#121a33",
  amber: "#fbbf24",
  amberSoft: "#fcd34d",
  text: "#f2f5fb",
  muted: "#a3adc2",
};

/** Amber stat chip. */
export function OgChip({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        padding: "10px 22px",
        borderRadius: 999,
        border: "1.5px solid rgba(251, 191, 36, 0.45)",
        background: "rgba(251, 191, 36, 0.1)",
        color: OG_COLORS.amberSoft,
        fontSize: 28,
      }}
    >
      {children}
    </div>
  );
}

/**
 * The shared card: dark navy with a warm amber glow, a "DS" monogram and the site name
 * in the header, and `children` as the body. Rendered by next/og (Satori: flexbox only).
 */
export function OgFrame({ label, children }: { label?: string; children: ReactNode }) {
  const { name, role } = getProfile();
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "64px 72px",
        color: OG_COLORS.text,
        backgroundColor: OG_COLORS.navy,
        backgroundImage: `radial-gradient(circle at 82% 18%, rgba(255, 179, 107, 0.38) 0%, rgba(255, 179, 107, 0.08) 32%, rgba(0, 0, 0, 0) 55%), linear-gradient(135deg, ${OG_COLORS.navyLight} 0%, ${OG_COLORS.navy} 70%)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            borderRadius: 16,
            background: OG_COLORS.navyLight,
            border: "1.5px solid rgba(252, 211, 77, 0.35)",
            color: OG_COLORS.amberSoft,
            fontSize: 30,
          }}
        >
          {initialsOf(name)}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: OG_COLORS.text }}>{name}</div>
          <div style={{ fontSize: 22, color: OG_COLORS.muted }}>{role}</div>
        </div>
        {label && (
          <div
            style={{
              marginLeft: "auto",
              display: "flex",
              fontSize: 22,
              letterSpacing: 3,
              color: OG_COLORS.amberSoft,
              textTransform: "uppercase",
            }}
          >
            {label}
          </div>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "flex-end" }}>
        {children}
      </div>
    </div>
  );
}
