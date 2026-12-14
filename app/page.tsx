import { Suspense } from "react";
import type { Metadata } from "next";
import ExperienceLoader from "@/components/3d/ExperienceLoader";
import BackToRoom from "@/components/overlay/BackToRoom";
import FirstVisitHint from "@/components/overlay/FirstVisitHint";
import HeroCard from "@/components/overlay/HeroCard";
import IntroScreen from "@/components/overlay/IntroScreen";
import KeyboardNav from "@/components/overlay/KeyboardNav";
import NavDock from "@/components/overlay/NavDock";
import OverlayActions from "@/components/overlay/OverlayActions";
import SectionPanels from "@/components/overlay/SectionPanels";
import TourBar from "@/components/overlay/TourBar";
import ViewUrlSync from "@/components/overlay/ViewUrlSync";
import { WorldContentProvider, type WorldContent } from "@/components/WorldContentProvider";
import {
  getAchievements,
  getEducation,
  getExperience,
  getFeaturedProjects,
  getProfile,
  getSkills,
} from "@/lib/content";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  // Read on the server and passed down, so client components don't bundle the content layer.
  const profile = getProfile();
  const { name, role, tagline, availability } = profile;
  const content: WorldContent = {
    profile,
    projects: getFeaturedProjects(),
    skills: getSkills(),
    experience: getExperience(),
    education: getEducation(),
    achievements: getAchievements(),
  };

  // The 3D world is the only fullscreen, non-scrolling route.
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[radial-gradient(ellipse_at_55%_45%,#121a33_0%,#0a0f1f_55%,#05070d_100%)]">
      <WorldContentProvider value={content}>
        <ExperienceLoader />
        <SectionPanels />
      </WorldContentProvider>
      <HeroCard name={name} role={role} availability={availability} tagline={tagline} />
      <OverlayActions />
      <BackToRoom />
      <TourBar />
      <NavDock />
      <KeyboardNav />
      <FirstVisitHint />
      {/* Reads useSearchParams, so it must sit inside Suspense (Cache Components). */}
      <Suspense fallback={null}>
        <ViewUrlSync />
      </Suspense>
      <IntroScreen name={name} role={role} tagline={tagline} />
    </main>
  );
}
