"use client";

import { useEffect, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Code } from "lucide-react";
import type { Project } from "@/content/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useWorldStore } from "@/lib/store";

type Variant = "monitor" | "panel";

/** ↑/↓ switch project while the projects view is open (unless focus is in the tab list or a field). */
function useProjectArrowKeys(count: number) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target instanceof HTMLElement ? event.target : null;
      // Radix already handles arrows inside the tab list; leave fields and dialogs alone.
      if (target?.closest('[role="tablist"], [role="dialog"], input, textarea, select')) return;
      const { currentView, selectedProject, setSelectedProject } = useWorldStore.getState();
      if (currentView !== "projects" || count === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelectedProject((selectedProject + step + count) % count);
      event.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [count]);
}

/**
 * Next's <Link> needs the app router context, which does not reach drei <Html>
 * (a separate React root). On the monitor we use a plain anchor instead.
 */
function CaseStudyLink({ variant, href, children }: { variant: Variant; href: string; children: ReactNode }) {
  return variant === "panel" ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>;
}

function ProjectDetail({ project, variant }: { project: Project; variant: Variant }) {
  const monitor = variant === "monitor";
  const buttonSize = monitor ? "lg" : "sm";
  const buttonText = monitor ? "h-10 px-3.5 text-base" : undefined;
  return (
    <article className={cn("flex flex-col", monitor ? "gap-5 p-7 pr-9" : "gap-4 pt-4")}>
      <header className="flex flex-col gap-1.5">
        <p className={cn("font-medium tracking-widest text-cyan-300/70 uppercase", monitor ? "text-sm" : "text-xs")}>
          {project.year} · {project.role}
        </p>
        <h3 className={cn("font-semibold tracking-tight text-white", monitor ? "text-[34px] leading-tight" : "text-xl")}>
          {project.title}
        </h3>
        <p className={cn("leading-relaxed text-slate-300", monitor ? "text-base" : "text-sm")}>
          {project.summary}
        </p>
      </header>

      <div className="rounded-xl bg-cyan-400/8 px-4 py-3 ring-1 ring-cyan-300/20">
        <p className={cn("font-medium tracking-widest text-cyan-200/70 uppercase", monitor ? "text-[13px]" : "text-[11px]")}>
          Headline result
        </p>
        <p className={cn("font-bold tracking-tight text-cyan-300", monitor ? "text-[44px] leading-tight" : "text-3xl")}>
          {project.heroMetric}
        </p>
      </div>

      <ul className={cn("flex flex-col gap-2 text-slate-300", monitor ? "text-base" : "text-sm")}>
        {/* The monitor shows the top 2 (the case study has the rest). */}
        {project.highlights.slice(0, monitor ? 2 : 3).map((highlight) => (
          <li key={highlight} className="flex gap-2.5 leading-relaxed">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-300" aria-hidden />
            <span className="min-w-0 break-words">{highlight}</span>
          </li>
        ))}
      </ul>

      <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.tech.map((tech) => (
          <li key={tech}>
            <Badge
              variant="outline"
              className={cn("border-cyan-300/25 bg-cyan-300/5 text-cyan-100", monitor && "h-7 px-2.5 text-sm")}
            >
              {tech}
            </Badge>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {project.links.live && (
          <Button asChild size={buttonSize} className={cn("bg-cyan-400 text-slate-950 hover:bg-cyan-300", buttonText)}>
            <a href={project.links.live} target="_blank" rel="noreferrer">
              <ArrowUpRight aria-hidden />
              Live demo
              <span className="sr-only"> of {project.title} (opens in a new tab)</span>
            </a>
          </Button>
        )}
        {project.links.github && (
          <Button asChild size={buttonSize} variant="secondary" className={buttonText}>
            <a href={project.links.github} target="_blank" rel="noreferrer">
              <Code aria-hidden />
              GitHub
              <span className="sr-only"> repository of {project.title} (opens in a new tab)</span>
            </a>
          </Button>
        )}
        <Button asChild size={buttonSize} variant="ghost" className={cn("text-cyan-200 hover:text-cyan-100", buttonText)}>
          <CaseStudyLink variant={variant} href={`/projects/${project.slug}`}>
            <BookOpen aria-hidden />
            Read case study
            <span className="sr-only">: {project.title}</span>
          </CaseStudyLink>
        </Button>
      </div>
    </article>
  );
}

/**
 * The projects "desktop app": a project list plus the selected project's details.
 * - "monitor": a 1024×576 window drawn on the 3D monitor (vertical sidebar).
 * - "panel": the same content inside a SectionPanel (small screens).
 * The selection lives in the store, so both stay in sync.
 */
export default function ProjectsApp({
  projects,
  variant,
}: {
  projects: readonly Project[];
  variant: Variant;
}) {
  const selected = useWorldStore((state) => state.selectedProject);
  const setSelected = useWorldStore((state) => state.setSelectedProject);
  useProjectArrowKeys(projects.length);

  const value = String(Math.min(selected, projects.length - 1));
  const onValueChange = (next: string) => setSelected(Number(next));

  if (variant === "panel") {
    return (
      <Tabs value={value} onValueChange={onValueChange} className="gap-0">
        <TabsList className="h-auto! w-full bg-white/5" aria-label="Projects">
          {projects.map((project, index) => (
            <TabsTrigger
              key={project.slug}
              value={String(index)}
              className="min-w-0 data-active:text-cyan-200"
            >
              <span className="truncate">{project.title}</span>
            </TabsTrigger>
          ))}
        </TabsList>
        {projects.map((project, index) => (
          <TabsContent key={project.slug} value={String(index)}>
            <ProjectDetail project={project} variant="panel" />
          </TabsContent>
        ))}
      </Tabs>
    );
  }

  return (
    <div className="dark flex size-full flex-col overflow-hidden bg-[#0b1220] text-slate-100">
      {/* Window title bar */}
      <div className="relative flex h-9 shrink-0 items-center gap-2 bg-[#0f1828] px-4" aria-hidden>
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="absolute inset-x-0 text-center text-[13px] font-medium text-slate-400">projects</span>
      </div>

      <Tabs
        value={value}
        onValueChange={onValueChange}
        orientation="vertical"
        className="min-h-0 flex-1 gap-0"
      >
        <div className="flex w-[260px] shrink-0 flex-col gap-3 bg-[#0e1626] p-3">
          <p className="px-3 pt-2 text-[13px] font-medium tracking-widest text-slate-500 uppercase">
            Projects · ↑ ↓
          </p>
          <TabsList variant="line" className="w-full! gap-1.5 p-0" aria-label="Projects">
            {projects.map((project, index) => (
              <TabsTrigger
                key={project.slug}
                value={String(index)}
                className="h-auto w-full flex-col items-start! gap-1 rounded-lg px-3.5 py-3 text-left whitespace-normal text-slate-400 hover:bg-white/5 data-active:bg-cyan-400/12! data-active:text-slate-50! after:bg-cyan-300!"
              >
                <span className="text-[19px] font-semibold">{project.title}</span>
                <span className="text-base font-medium text-cyan-300/80">{project.heroMetric}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {projects.map((project, index) => (
          <TabsContent key={project.slug} value={String(index)} className="min-h-0 min-w-0">
            <ScrollArea className="h-full">
              <ProjectDetail project={project} variant="monitor" />
            </ScrollArea>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
