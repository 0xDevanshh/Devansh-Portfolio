"use client";

import { createContext, useContext, type ReactNode } from "react";
import type {
  Achievement,
  Education,
  Experience,
  Profile,
  Project,
  SkillGroup,
} from "@/content/types";

/**
 * Everything the 3D world shows. Built on the server from the lib/content.ts helpers
 * (see app/page.tsx) and handed to client components through context, so the content
 * layer (and its MDX imports) never ships to the browser.
 */
export interface WorldContent {
  profile: Profile;
  projects: readonly Project[];
  skills: readonly SkillGroup[];
  experience: readonly Experience[];
  education: readonly Education[];
  achievements: readonly Achievement[];
}

const WorldContentContext = createContext<WorldContent | null>(null);

export function WorldContentProvider({
  value,
  children,
}: {
  value: WorldContent;
  children: ReactNode;
}) {
  return <WorldContentContext value={value}>{children}</WorldContentContext>;
}

export function useWorldContent(): WorldContent {
  const content = useContext(WorldContentContext);
  if (!content) throw new Error("useWorldContent must be used inside <WorldContentProvider>");
  return content;
}

/** "Devansh Sharma" → "DS". */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0]!.toUpperCase())
    .slice(0, 2)
    .join("");
}
