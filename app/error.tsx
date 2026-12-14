"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import Link from "next/link";
import { FileText, RotateCcw } from "lucide-react";
import StatusScreen from "@/components/overlay/StatusScreen";
import { Button } from "@/components/ui/button";

export default function Error({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") console.error(error);
  }, [error]);

  return (
    <StatusScreen
      eyebrow="Error"
      title="Something went wrong"
      actions={
        <>
          <Button onClick={() => retry()}>
            <RotateCcw aria-hidden />
            Try again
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
      The page hit an unexpected problem. Try again, or open the 2D resume with the same
      content.
    </StatusScreen>
  );
}
