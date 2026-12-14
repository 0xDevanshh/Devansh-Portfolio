import type { Project } from "./types";

// TODO: replace all four placeholder projects with your real work.
// Each project needs a matching case study at content/projects/<slug>.mdx
// and (later) a cover image at public/projects/<slug>/cover.png.

export const projects: readonly Project[] = [
  {
    slug: "realtime-analytics",
    title: "Realtime Analytics Dashboard",
    summary: "A live dashboard that streams product metrics to teams in under a second.",
    description:
      "A multi-tenant analytics dashboard with live charts, saved views, and alerting, built for product teams who need answers without writing SQL.",
    role: "Full-stack developer",
    year: 2026,
    tech: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets", "Tailwind CSS"],
    links: {
      live: "https://example.com", // TODO
      github: "https://github.com/0xDevanshh", // TODO: repo URL
    },
    cover: "/projects/realtime-analytics/cover.png",
    featured: true,
    highlights: [
      "Sub-second updates for 10k+ concurrent viewers", // TODO
      "Cut dashboard load time by 45%", // TODO
    ],
  },
  {
    slug: "ai-writing-assistant",
    title: "AI Writing Assistant",
    summary: "An editor plugin that drafts, rewrites, and summarizes text in context.",
    description:
      "A browser-based editor with inline AI suggestions, tone controls, and version history, designed to keep writers in flow.",
    role: "Frontend lead",
    year: 2025,
    tech: ["React", "TypeScript", "Node.js", "LLM APIs", "Redis"],
    links: {
      live: "https://example.com", // TODO
      github: "https://github.com/0xDevanshh", // TODO: repo URL
    },
    cover: "/projects/ai-writing-assistant/cover.png",
    featured: true,
    highlights: [
      "2,000+ weekly active users within 3 months", // TODO
      "Suggestion latency under 800 ms at p95", // TODO
    ],
  },
  {
    slug: "3d-product-configurator",
    title: "3D Product Configurator",
    summary: "An in-browser 3D configurator that lets shoppers customize products in real time.",
    description:
      "A WebGL product viewer with material swapping, camera presets, and AR export, optimized to run smoothly on mid-range phones.",
    role: "Creative developer",
    year: 2025,
    tech: ["Three.js", "React Three Fiber", "GLSL", "Next.js"],
    links: {
      live: "https://example.com", // TODO
      github: "https://github.com/0xDevanshh", // TODO: repo URL
    },
    cover: "/projects/3d-product-configurator/cover.png",
    featured: true,
    highlights: [
      "Increased add-to-cart rate by 18%", // TODO
      "Steady 60 fps on mid-range mobile devices", // TODO
    ],
  },
  {
    slug: "open-source-cli",
    title: "Developer CLI Toolkit",
    summary: "An open-source CLI that scaffolds and audits TypeScript projects.",
    description:
      "A zero-config command-line tool that sets up linting, testing, and CI for TypeScript projects and flags common misconfigurations.",
    role: "Author & maintainer",
    year: 2024,
    tech: ["TypeScript", "Node.js", "GitHub Actions"],
    links: {
      github: "https://github.com/0xDevanshh", // TODO: repo URL
    },
    cover: "/projects/open-source-cli/cover.png",
    featured: false,
    highlights: [
      "500+ GitHub stars", // TODO
      "Saves ~30 minutes of setup per new project", // TODO
    ],
  },
];
