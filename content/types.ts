// Content types — the single source of truth for every page and the 3D world.

export type SocialKind = "github" | "linkedin" | "email";

export interface SocialLink {
  kind: SocialKind;
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  shortName: string;
  handle: string;
  role: string;
  specialties: string;
  tagline: string;
  /** One string per paragraph. */
  bio: readonly string[];
  location: string;
  email: string;
  availability: string;
  /** Public path of the downloadable CV (served from /public). */
  resumeUrl: string;
  /** Filename the browser saves the CV as (the `download` attribute). */
  resumeFileName: string;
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
  /** Public path of the cover image. When missing, a generated gradient is shown. */
  cover?: string;
  featured: boolean;
  /** The single headline number shown large on the project page. */
  heroMetric: string;
  /** Measurable results. */
  highlights: readonly string[];
}

export interface SkillGroup {
  name: string;
  skills: readonly string[];
}

export interface Experience {
  company: string;
  role: string;
  /** Free-form date label, e.g. "September 2026". */
  start: string;
  end: string | "Present";
  location: string;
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

export interface Achievement {
  text: string;
}
