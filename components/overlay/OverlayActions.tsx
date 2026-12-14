import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProfile } from "@/lib/content";

/** Always-visible buttons layered over the 3D canvas. */
export default function OverlayActions() {
  const { resumeUrl, resumeFileName } = getProfile();

  return (
    <div className="absolute top-3 right-3 z-10 flex gap-2 sm:top-4 sm:right-4">
      <Button asChild size="sm" className="max-sm:size-8 max-sm:px-0">
        <Link href="/resume" aria-label="Quick view (2D resume)">
          <FileText aria-hidden />
          <span className="hidden sm:inline">Quick view</span>
        </Link>
      </Button>
      <Button asChild size="sm" variant="secondary" className="max-sm:size-8 max-sm:px-0">
        <a href={resumeUrl} download={resumeFileName} aria-label="Download CV (PDF)">
          <Download aria-hidden />
          <span className="hidden sm:inline">Download CV</span>
        </a>
      </Button>
    </div>
  );
}
