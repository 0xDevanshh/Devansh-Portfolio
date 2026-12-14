"use client";

import { useEffect, useId, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useWorldStore } from "@/lib/store";
import { useViewportSize } from "@/lib/use-viewport-size";
import { HOME_VIEW, isDesktop } from "@/lib/views";

/** Mobile sheet snap points: peek (3D object visible above) and full reading height. */
export const SHEET_PEEK = 0.4;
export const SHEET_FULL = 0.85;
const SNAP_POINTS = [SHEET_PEEK, SHEET_FULL];

interface PanelProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

function CloseButton({ title }: { title: string }) {
  const setView = useWorldStore((state) => state.setView);
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={`Close ${title} and go back to the room`}
      onClick={() => setView(HOME_VIEW)}
    >
      <X aria-hidden />
    </Button>
  );
}

/** Desktop: a glass card on the right, between the top buttons and the dock. */
function SidePanel({ title, subtitle, children }: PanelProps) {
  const titleId = useId();
  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      className="absolute top-16 right-4 bottom-[6.75rem] z-10 w-[min(calc(40vw-2rem),480px)] gap-0 bg-background/70 py-0 shadow-2xl shadow-black/50 ring-1 ring-white/10 backdrop-blur-xl backdrop-saturate-150 motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in motion-safe:slide-in-from-right-8"
    >
      <header className="flex items-start gap-3 border-b border-white/10 px-5 py-4">
        <div className="min-w-0 flex-1">
          <h2 id={titleId} className="text-lg font-semibold tracking-tight">
            {title}
          </h2>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        <CloseButton title={title} />
      </header>
      <ScrollArea className="min-h-0 flex-1">
        <div className="px-5 py-4">{children}</div>
      </ScrollArea>
    </Card>
  );
}

/**
 * Mobile: a draggable, non-modal bottom sheet (vaul). Opens at 40% so the object stays
 * visible above it; drag up to 85% to read (content scrolls only there); drag down
 * from 40% to go back to the room.
 */
function BottomSheet({ title, subtitle, children }: PanelProps) {
  const setView = useWorldStore((state) => state.setView);
  const snap = useWorldStore((state) => state.sheetSnap);
  const setSnap = useWorldStore((state) => state.setSheetSnap);

  // Every section opens at the peek height; reset when the sheet goes away.
  useEffect(() => {
    setSnap(SHEET_PEEK);
    return () => setSnap(null);
  }, [setSnap]);

  const full = snap === SHEET_FULL;

  return (
    <Drawer
      open
      onOpenChange={(open) => {
        if (!open) setView(HOME_VIEW);
      }}
      snapPoints={SNAP_POINTS}
      activeSnapPoint={snap ?? SHEET_PEEK}
      setActiveSnapPoint={setSnap}
      modal={false}
      noBodyStyles
    >
      {/* Full viewport height: vaul translates it so only the snap fraction shows. */}
      <DrawerContent className="mt-0! h-dvh max-h-none! border-white/10 bg-background/80 shadow-2xl shadow-black/60 backdrop-blur-xl backdrop-saturate-150">
        <DrawerHeader className="flex-row items-start gap-3 px-4 pt-3 pb-3 text-left!">
          <div className="min-w-0 flex-1">
            <DrawerTitle className="text-lg font-semibold tracking-tight">{title}</DrawerTitle>
            {subtitle ? (
              <DrawerDescription>{subtitle}</DrawerDescription>
            ) : (
              <DrawerDescription className="sr-only">{title} section</DrawerDescription>
            )}
          </div>
          <CloseButton title={title} />
        </DrawerHeader>
        <div
          className={cn(
            "min-h-0 flex-1 overscroll-contain border-t border-white/10 px-4 pt-4",
            full ? "overflow-y-auto" : "overflow-hidden",
          )}
        >
          {/* The bottom 15% of the sheet sits below the screen at the 85% snap. */}
          <div className="pb-[calc(15dvh+1.5rem)]">{children}</div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

/** The content panel for a section: right side panel on desktop, bottom sheet on mobile. */
export default function SectionPanel(props: PanelProps) {
  const viewport = useViewportSize();
  if (!viewport) return null;
  return isDesktop(viewport) ? <SidePanel {...props} /> : <BottomSheet {...props} />;
}
