import { renderMonogram } from "@/lib/og-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon on iOS. */
export default function AppleIcon() {
  return renderMonogram(size.width);
}
