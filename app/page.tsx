import ExperienceLoader from "@/components/3d/ExperienceLoader";
import OverlayActions from "@/components/overlay/OverlayActions";

export default function Home() {
  // The 3D world is the only fullscreen, non-scrolling route.
  return (
    <main className="relative h-dvh w-full overflow-hidden">
      <ExperienceLoader />
      <OverlayActions />
    </main>
  );
}
