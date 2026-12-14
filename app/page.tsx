import { Suspense } from "react";
import ExperienceLoader from "@/components/3d/ExperienceLoader";
import BackToRoom from "@/components/overlay/BackToRoom";
import KeyboardNav from "@/components/overlay/KeyboardNav";
import NavDock from "@/components/overlay/NavDock";
import OverlayActions from "@/components/overlay/OverlayActions";
import ViewUrlSync from "@/components/overlay/ViewUrlSync";

export default function Home() {
  // The 3D world is the only fullscreen, non-scrolling route.
  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <ExperienceLoader />
      <OverlayActions />
      <BackToRoom />
      <NavDock />
      <KeyboardNav />
      {/* Reads useSearchParams, so it must sit inside Suspense (Cache Components). */}
      <Suspense fallback={null}>
        <ViewUrlSync />
      </Suspense>
    </main>
  );
}
