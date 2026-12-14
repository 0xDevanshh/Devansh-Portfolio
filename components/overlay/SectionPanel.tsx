"use client";

import { useId, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useWorldStore } from "@/lib/store";
import { HOME_VIEW } from "@/lib/views";

/**
 * The glass content panel for a section. Desktop: slides in on the right, between the
 * top buttons and the dock. Mobile: a bottom sheet above the dock. Closing returns
 * to the room. lib/views.ts keeps the same screen area free of the framed object.
 */
export default function SectionPanel({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const setView = useWorldStore((state) => state.setView);
  const titleId = useId();

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      className="absolute z-10 gap-0 bg-background/70 py-0 shadow-2xl shadow-black/50 ring-1 ring-white/10 backdrop-blur-xl backdrop-saturate-150 motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in max-md:inset-x-2 max-md:bottom-[calc(max(1rem,env(safe-area-inset-bottom))+4.75rem)] max-md:h-[calc(45dvh-6.25rem)] max-md:motion-safe:slide-in-from-bottom-8 md:top-16 md:right-4 md:bottom-[6.75rem] md:w-[min(calc(40vw-2rem),480px)] md:motion-safe:slide-in-from-right-8"
    >
      <header className="flex items-start gap-3 border-b border-white/10 px-4 py-3 md:px-5 md:py-4">
        <div className="min-w-0 flex-1">
          <h2 id={titleId} className="text-lg font-semibold tracking-tight">
            {title}
          </h2>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={`Close ${title} and go back to the room`}
          onClick={() => setView(HOME_VIEW)}
        >
          <X aria-hidden />
        </Button>
      </header>
      <ScrollArea className="min-h-0 flex-1">
        <div className="px-4 py-4 md:px-5">{children}</div>
      </ScrollArea>
    </Card>
  );
}
