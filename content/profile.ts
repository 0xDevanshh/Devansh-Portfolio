import type { Profile } from "./types";

const email = "sharmadevansh563@gmail.com";

export const profile: Profile = {
  name: "Devansh Sharma",
  shortName: "Devansh",
  handle: "0xDevanshh",
  role: "Full Stack AI Engineer",
  specialties: "LLM Agents, RAG & Evaluation",
  tagline: "I build AI agents, RAG systems, and the evals that prove they work.",
  bio: [
    "I'm Devansh, a Full Stack AI Engineer from Ghaziabad. I build LLM agents, multi-agent systems and RAG pipelines end to end, from the FastAPI backend and vector database to the Next.js interface.",
    "I care about proof, not demos. Every project I ship comes with an evaluation: an F1 score, a hit rate, a latency number. Today I work on LLM post-training at Ethara AI, building adversarial coding evaluations and preference data for frontier models. Before that I shipped full-stack products at Fluxor, where I was promoted from intern to SDE.",
    "Outside work I mentor and judge hackathons and have given 10+ talks to 1,000+ students. When I log off, it's usually a late-night gaming session at a desk surrounded by plants.",
  ],
  location: "Ghaziabad, India",
  email,
  availability: "Open to full-time roles",
  resumeUrl: "/Devansh_Resume.pdf",
  resumeFileName: "Devansh_Sharma_Resume.pdf",
  socials: [
    { kind: "github", label: "GitHub", href: "https://github.com/0xDevanshh" },
    { kind: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/0xdevansh/" },
    { kind: "email", label: "Email", href: `mailto:${email}` },
  ],
};
