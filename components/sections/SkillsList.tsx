"use client";

import { useEffect, useRef } from "react";
import type { SkillGroup } from "@/content/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useWorldStore } from "@/lib/store";

/**
 * The 6 skill groups with their skills. Hovering a row lights up its
 * compartment on the bookshelf; hovering a compartment highlights and reveals the row.
 */
export default function SkillsList({ groups }: { groups: readonly SkillGroup[] }) {
  const highlighted = useWorldStore((state) => state.highlightedSkillGroup);
  const setHighlighted = useWorldStore((state) => state.setHighlightedSkillGroup);
  const rows = useRef(new Map<string, HTMLLIElement>());
  // Set while the pointer is over the list, so a row hover doesn't scroll the list under it.
  const pointerInside = useRef(false);

  useEffect(() => {
    if (!highlighted || pointerInside.current) return;
    rows.current.get(highlighted)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [highlighted]);

  const clear = (name: string) => {
    if (useWorldStore.getState().highlightedSkillGroup === name) setHighlighted(null);
  };

  return (
    <ul
      className="flex flex-col gap-2"
      onPointerEnter={() => (pointerInside.current = true)}
      onPointerLeave={() => (pointerInside.current = false)}
    >
      {groups.map((group, index) => {
        const active = highlighted === group.name;
        return (
          <li
            key={group.name}
            ref={(node) => {
              if (node) rows.current.set(group.name, node);
              else rows.current.delete(group.name);
            }}
            onPointerEnter={() => setHighlighted(group.name)}
            onPointerLeave={() => clear(group.name)}
            className={cn(
              "rounded-xl p-3 ring-1 ring-white/8 transition-colors",
              active ? "bg-amber-300/10 ring-amber-300/40" : "bg-white/3",
            )}
          >
            <div className="flex items-baseline justify-between gap-2">
              <h3 className={cn("text-sm font-semibold", active && "text-amber-200")}>{group.name}</h3>
              <span aria-hidden className="shrink-0 text-[11px] text-muted-foreground tabular-nums">
                Shelf {Math.floor(index / 2) + 1} · {index % 2 === 0 ? "left" : "right"}
              </span>
            </div>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <Badge variant="secondary" className="bg-white/8 font-normal">
                    {skill}
                  </Badge>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
