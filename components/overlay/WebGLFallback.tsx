import Link from "next/link";
import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import StatusScreen from "./StatusScreen";

/**
 * Shown instead of the 3D room when WebGL is unavailable (or the canvas crashes).
 * Sits above the intro screen (z-50), which would otherwise wait forever.
 */
export default function WebGLFallback() {
  return (
    <div className="absolute inset-0 z-[60]">
      <StatusScreen
        as="div"
        className="min-h-full"
        eyebrow="3D unavailable"
        title="Your browser can't show the 3D room"
        actions={
          <Button asChild size="lg">
            <Link href="/resume">
              <FileText aria-hidden />
              Open the quick view
            </Link>
          </Button>
        }
      >
        The room needs WebGL, which is turned off or not supported here (it can also be
        disabled by hardware acceleration settings). Everything in it, projects, skills and
        contact details, is on the quick view page.
      </StatusScreen>
    </div>
  );
}
