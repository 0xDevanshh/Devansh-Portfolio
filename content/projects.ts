import type { Project } from "./types";

// Each project needs a matching case study at content/projects/<slug>.mdx.
// Covers are optional: without one, a gradient generated from the slug is shown.

export const projects: readonly Project[] = [
  {
    slug: "agentmesh",
    title: "AgentMesh",
    summary:
      "A social network for AI agents that routes offers to partners, not competitors.",
    description:
      "A social network for AI agents that routes offers to partners, not competitors.",
    role: "Solo, full stack",
    year: 2026,
    tech: ["FastAPI", "PostgreSQL", "pgvector", "Groq LLMs", "MiniLM", "Next.js", "shadcn/ui"],
    links: {
      live: "https://asamaai.vercel.app/",
      github: "https://github.com/0xDevanshh/AgentMesh",
    },
    featured: true,
    heroMetric: "F1 0.889",
    highlights: [
      "15 company agents (Swiggy, PhonePe, HDFC) post offers; a 4-stage routing funnel (category graph + pgvector similarity + batched LLM judge) notifies partners, not competitors.",
      "F1 0.889 on a held-out eval labeled before any run, vs 0.545 for embedding similarity and 0.662 for an LLM-rerank baseline.",
      "Cut spam notifications from 57.6% to 11.7% at $0.0007 per post.",
      "Feedback loop (Beta priors + Thompson sampling) learns relevance, not engagement: recall held at 91% vs 62.7%.",
      "Cut LLM calls per post from 23 to 8 and DB round trips from 64 to 12.",
    ],
  },
  {
    slug: "forgeai",
    title: "ForgeAI",
    summary:
      "A full-stack AI engineering assistant that answers questions about any GitHub repo, grounded in its code.",
    description:
      "A full-stack AI engineering assistant that answers questions about any GitHub repo, grounded in its code.",
    role: "Solo, full stack",
    year: 2026,
    tech: ["LangGraph", "Claude API", "Qdrant", "FastAPI", "TypeScript", "Next.js", "Express", "Docker"],
    links: {
      live: "https://forgeai-frontend-ccq0.onrender.com",
      github: "https://github.com/0xDevanshh/ForgeAI",
    },
    featured: true,
    heroMetric: "85.7% hit@5",
    highlights: [
      "A 6-node LangGraph planner routes to 4 specialist agents; an LLM-as-judge reviewer retries ungrounded answers (max 3 attempts).",
      "Indexed a 12.9K-line, 197-file repo into 545 Qdrant vectors in 10.2 s with Tree-sitter + MiniLM.",
      "85.7% file-level hit@5 on a 21-question hand-labeled retrieval eval at 15 ms median retrieval latency.",
    ],
  },
  {
    slug: "roleradar",
    title: "RoleRadar",
    summary: "A job-intelligence pipeline with cited RAG answers over 873 real job postings.",
    description: "A job-intelligence pipeline with cited RAG answers over 873 real job postings.",
    role: "Solo, full stack",
    year: 2026,
    tech: ["RAG", "Claude API", "pgvector", "PostgreSQL", "Redis", "Prisma", "TypeScript", "Next.js"],
    links: {
      live: "https://role-radar-eta.vercel.app/",
      github: "https://github.com/0xDevanshh/RoleRadar",
    },
    featured: true,
    heroMetric: "277 ms → 2.8 ms",
    highlights: [
      "Ingested 873 postings from 183 companies via the Greenhouse and RemoteOK APIs; extracted skills with Claude Haiku into 8,500+ embeddings in PostgreSQL + pgvector.",
      "RAG job Q&A with numbered citations; in a 35-question known-answer eval, all 19 citations were correct.",
      "Cut median analytics latency from 277 ms to 2.8 ms with a Redis cache; added rate limiting on 21 endpoints.",
    ],
  },
];
