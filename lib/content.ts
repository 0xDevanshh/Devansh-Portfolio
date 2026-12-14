// The ONLY way pages and the 3D world read content. Never import from /content directly.
import type { ComponentType } from "react";
import { achievements } from "@/content/achievements";
import { education, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skills } from "@/content/skills";
import type {
  Achievement,
  Education,
  Experience,
  Profile,
  Project,
  SkillGroup,
} from "@/content/types";

export function getProfile(): Profile {
  return profile;
}

export function getProjects(): readonly Project[] {
  return projects;
}

export function getFeaturedProjects(): readonly Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getSkills(): readonly SkillGroup[] {
  return skills;
}

export function getExperience(): readonly Experience[] {
  return experience;
}

export function getEducation(): readonly Education[] {
  return education;
}

export function getAchievements(): readonly Achievement[] {
  return achievements;
}

/** Loads the MDX case study for a project, or undefined if the slug is unknown. */
export async function getProjectCaseStudy(
  slug: string,
): Promise<ComponentType | undefined> {
  if (!getProjectBySlug(slug)) return undefined;
  const mod: { default: ComponentType } = await import(
    `@/content/projects/${slug}.mdx`
  );
  return mod.default;
}
