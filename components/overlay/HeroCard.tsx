"use client";

import Link from "next/link";
import { FileText, Monitor, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useWorldStore } from "@/lib/store";
import { HOME_VIEW } from "@/lib/views";

interface HeroCardProps {
  name: string;
  role: string;
  availability: string;
  tagline: string;
}

function Availability({ text }: { text: string }) {
  return (
    <Badge variant="outline" className="gap-1.5 border-emerald-400/30 bg-emerald-400/10 text-emerald-200">
      <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
      {text}
    </Badge>
  );
}

/**
 * Who this is and what to do next. Home view only: a glass card top-left on desktop
 * (lib/views.ts keeps that area free of the room), a compact bar on mobile.
 */
export default function HeroCard({ name, role, availability, tagline }: HeroCardProps) {
  const visible = useWorldStore((state) => state.currentView === HOME_VIEW && state.hasEntered);
  const setView = useWorldStore((state) => state.setView);
  const startTour = useWorldStore((state) => state.startTour);

  const hiddenProps = visible ? {} : { inert: true, "aria-hidden": true as const };
  const fade = cn(
    "absolute z-10 motion-safe:transition-[opacity,translate] motion-safe:duration-500",
    visible ? "opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
  );

  return (
    <>
      {/* Desktop card */}
      <Card
        {...hiddenProps}
        className={cn(
          fade,
          "top-4 left-4 hidden w-[340px] bg-background/55 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl md:flex",
        )}
      >
        <CardHeader className="gap-2">
          <Availability text={availability} />
          <h2 className="text-2xl font-semibold tracking-tight">{name}</h2>
          <p className="text-sm text-amber-200/90">{role}</p>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-6 text-muted-foreground">{tagline}</p>
        </CardContent>
        <CardFooter className="flex flex-wrap gap-2 border-t-0 bg-transparent">
          <Button size="sm" onClick={() => setView("projects")}>
            <Monitor aria-hidden />
            View projects
          </Button>
          <Button size="sm" variant="secondary" onClick={startTour}>
            <Play aria-hidden />
            Take the tour
          </Button>
          <Button size="sm" variant="ghost" asChild>
            <Link href="/resume">
              <FileText aria-hidden />
              Quick view
            </Link>
          </Button>
        </CardFooter>
      </Card>

      {/* Mobile compact bar (leaves room for the top-right action buttons) */}
      <div
        {...hiddenProps}
        className={cn(
          fade,
          "top-3 right-[92px] left-3 flex items-center gap-2 rounded-xl bg-background/60 p-2 pl-3 shadow-xl ring-1 ring-white/10 backdrop-blur-xl md:hidden",
        )}
      >
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">{name}</p>
          <p className="truncate text-xs text-amber-200/90">{role}</p>
          <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-emerald-200">
            <span className="size-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
            {availability}
          </p>
        </div>
        <Button size="icon-sm" aria-label="View projects" onClick={() => setView("projects")}>
          <Monitor aria-hidden />
        </Button>
        <Button size="icon-sm" variant="secondary" aria-label="Take the tour" onClick={startTour}>
          <Play aria-hidden />
        </Button>
      </div>
    </>
  );
}
