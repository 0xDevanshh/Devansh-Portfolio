import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/content/types";

/** Deterministic 32-bit FNV-1a hash, so a slug always yields the same gradient. */
function hashSlug(slug: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < slug.length; i++) {
    hash ^= slug.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function gradientFor(slug: string): string {
  const hash = hashSlug(slug);
  const hueA = hash % 360;
  const hueB = (hueA + 40 + ((hash >>> 9) % 80)) % 360;
  const angle = 100 + ((hash >>> 17) % 120);
  return [
    `radial-gradient(120% 90% at 85% 0%, oklch(0.75 0.15 ${hueB} / 0.55), transparent 60%)`,
    `linear-gradient(${angle}deg, oklch(0.3 0.12 ${hueA}), oklch(0.5 0.16 ${hueB}))`,
  ].join(", ");
}

/** Project cover: the real image when one exists, otherwise a generated gradient. */
export default function ProjectCover({
  project,
  caption,
  className,
  priority = false,
}: {
  project: Pick<Project, "slug" | "cover">;
  /** Optional text over the generated gradient (decorative; real content stays in HTML elsewhere). */
  caption?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-lg print:hidden",
        className,
      )}
      aria-hidden
    >
      {project.cover ? (
        <Image
          src={project.cover}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
        />
      ) : (
        <div
          className="absolute inset-0 flex items-end p-5"
          style={{ backgroundImage: gradientFor(project.slug) }}
        >
          {caption && (
            <span className="text-2xl font-semibold tracking-tight text-white/90 tabular-nums drop-shadow-sm">
              {caption}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
