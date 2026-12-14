import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getProfile } from "@/lib/content";

/** Always-visible buttons layered over the 3D canvas. */
export default function OverlayActions() {
  const { resumeUrl, resumeFileName } = getProfile();

  return (
    <div className="absolute top-4 right-4 z-10 flex gap-2">
      <Button asChild size="sm">
        <Link href="/resume">
          <FileText aria-hidden />
          Quick view
        </Link>
      </Button>
      <Button asChild size="sm" variant="secondary">
        <a href={resumeUrl} download={resumeFileName}>
          <Download aria-hidden />
          Download CV
        </a>
      </Button>
    </div>
  );
}
