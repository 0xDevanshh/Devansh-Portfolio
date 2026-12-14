import type { Education, Experience } from "./types";

export const experience: readonly Experience[] = [
  {
    company: "Ethara AI",
    role: "LLM Post Training Expert",
    start: "September 2026",
    end: "Present",
    location: "Gurgaon, India",
    highlights: [
      "Built adversarial coding evaluations from Java, Go, and Rust open-source GitHub pull requests and ran agent harness trajectories that held a frontier LLM's reward below 0.5, exposing failure modes for post-training.",
      "Generated SFT instruction-response data and RLHF preference data to improve LLM alignment and reasoning.",
      "Performed LLM evaluation for correctness, reasoning, factual consistency, and safety, with written error analysis.",
    ],
  },
  {
    company: "Fluxor",
    role: "Software Development Engineer",
    start: "July 2025",
    end: "April 2026",
    location: "Delhi, India",
    highlights: [
      "Promoted from SDE Intern to SDE in January 2026 for performance and product ownership.",
      "Led development of 4 core modules of a full-stack hackathon platform serving 1,000+ users: sponsor (RSVP metrics), community partner, and organizer dashboards, plus a Devfolio-inspired registration module.",
      "Built the organizer dashboard for end-to-end hackathon management, including judge and mentor selection.",
      "Built a BNB Chain testnet faucet used by 200+ students during a hackathon.",
    ],
  },
];

export const education: readonly Education[] = [
  {
    institution: "ABES Institute of Technology",
    degree: "B.Tech in Computer Science and Engineering (Data Science)",
    start: "2022",
    end: "2026",
    location: "Ghaziabad, India",
  },
];
