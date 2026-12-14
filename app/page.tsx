import ExperienceLoader from "@/components/3d/ExperienceLoader";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="relative h-dvh w-full">
      <ExperienceLoader />
      <Button className="absolute top-4 right-4 z-10" size="sm">
        Quick view
      </Button>
    </main>
  );
}
