import type { SkillGroup } from "./types";

export const skills: readonly SkillGroup[] = [
  {
    name: "AI / LLM Engineering",
    skills: [
      "AI Agents",
      "Multi-Agent Systems",
      "RAG",
      "LangGraph",
      "LangChain",
      "Qdrant",
      "pgvector",
      "Embeddings",
      "Claude API",
      "SFT",
      "RLHF",
      "LLM Evaluation",
      "LLM-as-Judge",
      "LangSmith",
      "LangFuse",
      "Claude Code",
    ],
  },
  {
    name: "Data Science & ML",
    skills: ["NumPy", "Pandas", "scikit-learn", "Matplotlib", "PyTorch", "TensorFlow"],
  },
  { name: "Languages", skills: ["Python", "TypeScript", "JavaScript", "SQL", "Solidity"] },
  {
    name: "Backend",
    skills: ["FastAPI", "Node.js", "Express.js", "REST APIs", "Redis", "Socket.IO"],
  },
  { name: "Frontend", skills: ["Next.js", "React", "Tailwind CSS", "shadcn/ui"] },
  {
    name: "Databases & DevOps",
    skills: ["PostgreSQL", "MongoDB", "Prisma", "Docker", "Git", "GitHub Actions", "Vercel", "Render"],
  },
];
