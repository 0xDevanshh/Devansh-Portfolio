import type { Metadata } from "next";
import Link from "next/link";
import { FileText, House } from "lucide-react";
import StatusScreen from "@/components/overlay/StatusScreen";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <StatusScreen
      eyebrow="404"
      title="This room doesn't exist"
      actions={
        <>
          <Button asChild>
            <Link href="/">
              <House aria-hidden />
              Back to the room
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/resume">
              <FileText aria-hidden />
              Quick view
            </Link>
          </Button>
        </>
      }
    >
      The page you were looking for isn&apos;t here. Head back to the 3D room or open the
      2D resume.
    </StatusScreen>
  );
}
