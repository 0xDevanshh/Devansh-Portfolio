import type { SkillGroup } from "./types";

// TODO: adjust to your real skill set.
export const skills: readonly SkillGroup[] = [
  { name: "Languages", skills: ["TypeScript", "JavaScript", "Python", "SQL", "GLSL"] },
  {
    name: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
  },
  { name: "Backend", skills: ["Node.js", "PostgreSQL", "Redis", "REST", "GraphQL"] },
  { name: "Tools", skills: ["Git", "Docker", "Vercel", "GitHub Actions", "Figma"] },
  {
    name: "3D/Creative",
    skills: ["Three.js", "React Three Fiber", "drei", "Blender", "WebGL"],
  },
];
