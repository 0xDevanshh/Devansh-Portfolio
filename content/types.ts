// Content types — the single source of truth for every page and the 3D world.

export type SocialKind = "github" | "linkedin" | "x" | "email";

export interface SocialLink {
  kind: SocialKind;
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  availability: string;
  /** Public path of the downloadable CV (served from /public). */
  resumeUrl: string;
  socials: readonly SocialLink[];
}

export interface ProjectLinks {
  live?: string;
  github?: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  role: string;
  year: number;
  tech: readonly string[];
  links: ProjectLinks;
  /** Public path of the cover image (served from /public). */
  cover: string;
  featured: boolean;
  /** Measurable results, e.g. "Cut load time by 40%". */
  highlights: readonly string[];
}

export interface SkillGroup {
  name: string;
  skills: readonly string[];
}

export interface Experience {
  company: string;
  role: string;
  /** Free-form date label, e.g. "Jan 2024". */
  start: string;
  end: string | "Present";
  location: string;
  summary: string;
  highlights: readonly string[];
}

export interface Education {
  institution: string;
  degree: string;
  start: string;
  end: string;
  location: string;
  details?: string;
}
