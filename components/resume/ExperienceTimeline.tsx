import type { Experience } from "@/content/types";

export default function ExperienceTimeline({
  items,
}: {
  items: readonly Experience[];
}) {
  return (
    <ol className="relative ml-1.5 flex flex-col gap-8 border-l border-border">
      {items.map((item) => (
        <li
          key={`${item.company}-${item.start}`}
          className="relative pl-6 break-inside-avoid"
        >
          <span
            className="absolute top-1.5 -left-[5px] size-2.5 rounded-full border-2 border-background bg-foreground"
            aria-hidden
          />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-semibold">
              {item.role} <span className="text-muted-foreground">· {item.company}</span>
            </h3>
            <p className="text-sm text-muted-foreground tabular-nums">
              {item.start} – {item.end}
            </p>
          </div>
          <p className="text-sm text-muted-foreground">{item.location}</p>
          <p className="mt-2 leading-7">{item.summary}</p>
          <ul className="mt-2 ml-5 list-disc space-y-1 text-sm text-muted-foreground">
            {item.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
