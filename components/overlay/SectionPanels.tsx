"use client";

import AboutContent from "@/components/sections/AboutContent";
import ContactActions from "@/components/sections/ContactActions";
import ProjectsApp from "@/components/sections/ProjectsApp";
import SkillsList from "@/components/sections/SkillsList";
import { useWorldContent } from "@/components/WorldContentProvider";
import { useWorldStore } from "@/lib/store";
import { useViewportSize } from "@/lib/use-viewport-size";
import { projectsOnMonitor } from "@/lib/views";
import SectionPanel from "./SectionPanel";

/**
 * The content panel for the current view. Only the active section is mounted.
 * Projects get a panel only when the monitor is too small to read (see lib/views.ts).
 */
export default function SectionPanels() {
  const view = useWorldStore((state) => state.currentView);
  const hasEntered = useWorldStore((state) => state.hasEntered);
  const viewport = useViewportSize();
  const { profile, projects, skills, experience, education, achievements } = useWorldContent();

  if (!hasEntered || !viewport) return null;

  switch (view) {
    case "projects":
      if (projectsOnMonitor(viewport)) return null;
      return (
        <SectionPanel key={view} title="Projects" subtitle="My 3 best projects, with results.">
          <ProjectsApp projects={projects} variant="panel" />
        </SectionPanel>
      );
    case "skills":
      return (
        <SectionPanel key={view} title="Skills" subtitle="One shelf compartment per area.">
          <SkillsList groups={skills} />
        </SectionPanel>
      );
    case "about":
      return (
        <SectionPanel key={view} title="About" subtitle={profile.tagline}>
          <AboutContent
            profile={profile}
            experience={experience}
            education={education}
            achievements={achievements}
          />
        </SectionPanel>
      );
    case "contact":
      return (
        <SectionPanel key={view} title="Contact" subtitle={profile.availability}>
          <p className="mb-4 text-sm leading-6 text-muted-foreground">
            Email is the fastest way to reach me. Clicking it copies the address too.
          </p>
          <ContactActions profile={profile} />
        </SectionPanel>
      );
    default:
      return null;
  }
}
