import type { Metadata } from "next";
import AchievementsList from "@/components/resume/AchievementsList";
import ExperienceTimeline from "@/components/resume/ExperienceTimeline";
import ProjectCard from "@/components/resume/ProjectCard";
import ResumeHeader from "@/components/resume/ResumeHeader";
import ResumeSection from "@/components/resume/ResumeSection";
import SkillsSection from "@/components/resume/SkillsSection";
import { Separator } from "@/components/ui/separator";
import {
  getAchievements,
  getEducation,
  getExperience,
  getFeaturedProjects,
  getProfile,
  getSkills,
} from "@/lib/content";

const profile = getProfile();

export const metadata: Metadata = {
  title: "Resume",
  description: `${profile.name}, ${profile.role}. ${profile.tagline}`,
  alternates: { canonical: "/resume" },
  openGraph: {
    title: `Resume | ${profile.name}`,
    description: `${profile.name}, ${profile.role}. ${profile.tagline}`,
    url: "/resume",
    siteName: profile.name,
    type: "profile",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `Resume | ${profile.name}`,
    description: `${profile.name}, ${profile.role}. ${profile.tagline}`,
  },
};

export default function ResumePage() {
  const experience = getExperience();
  const projects = getFeaturedProjects();
  const skills = getSkills();
  const education = getEducation();
  const achievements = getAchievements();

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-5 py-10 sm:px-8 sm:py-16 print:max-w-none print:gap-8 print:p-0">
      <ResumeHeader profile={profile} />

      <main className="flex flex-col gap-12 print:gap-8">
        <ResumeSection id="about" title="About">
          <p className="text-lg leading-8">{profile.tagline}</p>
          {profile.bio.map((paragraph) => (
            <p key={paragraph} className="leading-7 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </ResumeSection>

        <Separator />

        <ResumeSection id="experience" title="Experience">
          <ExperienceTimeline items={experience} />
        </ResumeSection>

        <Separator />

        <ResumeSection id="projects" title="Featured projects">
          <ul className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </ResumeSection>

        <Separator />

        <ResumeSection id="skills" title="Skills">
          <SkillsSection groups={skills} />
        </ResumeSection>

        <Separator />

        <ResumeSection id="education" title="Education">
          <ul className="flex flex-col gap-4">
            {education.map((item) => (
              <li key={item.institution} className="break-inside-avoid">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-semibold">{item.degree}</h3>
                  <p className="text-sm text-muted-foreground tabular-nums">
                    {item.start} – {item.end}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">
                  {item.institution} · {item.location}
                </p>
                {item.details && <p className="mt-2 leading-7">{item.details}</p>}
              </li>
            ))}
          </ul>
        </ResumeSection>

        <Separator />

        <ResumeSection id="achievements" title="Achievements">
          <AchievementsList items={achievements} />
        </ResumeSection>
      </main>
    </div>
  );
}
