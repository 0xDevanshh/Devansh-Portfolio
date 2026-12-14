import { Badge } from "@/components/ui/badge";
import type { SkillGroup } from "@/content/types";

export default function SkillsSection({ groups }: { groups: readonly SkillGroup[] }) {
  return (
    <dl className="grid gap-5 sm:grid-cols-2">
      {groups.map((group) => (
        <div key={group.name} className="flex flex-col gap-2 break-inside-avoid">
          <dt className="font-medium">{group.name}</dt>
          <dd>
            <ul className="flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li key={skill}>
                  <Badge variant="outline">{skill}</Badge>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
