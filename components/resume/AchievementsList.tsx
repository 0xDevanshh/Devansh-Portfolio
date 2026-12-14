import { Trophy } from "lucide-react";
import type { Achievement } from "@/content/types";

export default function AchievementsList({
  items,
}: {
  items: readonly Achievement[];
}) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item.text} className="flex gap-3 leading-7 break-inside-avoid">
          <Trophy className="mt-1.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}
