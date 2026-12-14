import type { Education, Experience } from "./types";

// TODO: replace with your real work history.
export const experience: readonly Experience[] = [
  {
    company: "Acme Labs", // TODO
    role: "Full-Stack Developer", // TODO
    start: "Jan 2025", // TODO
    end: "Present",
    location: "Remote", // TODO
    summary:
      "Building customer-facing product features across a Next.js frontend and Node.js services.", // TODO
    highlights: [
      "Shipped a redesigned onboarding flow that lifted activation by 22%", // TODO
      "Led migration to the App Router, cutting bundle size by 30%", // TODO
    ],
  },
  {
    company: "Startup Studio", // TODO
    role: "Frontend Developer Intern", // TODO
    start: "Jun 2024", // TODO
    end: "Dec 2024", // TODO
    location: "Bengaluru, India", // TODO
    summary: "Built UI components and landing pages for early-stage startups.", // TODO
    highlights: [
      "Delivered 6 production landing pages with 95+ Lighthouse scores", // TODO
      "Created a shared component library used across 3 products", // TODO
    ],
  },
];

// TODO: replace with your real education.
export const education: readonly Education[] = [
  {
    institution: "University Name", // TODO
    degree: "B.Tech in Computer Science", // TODO
    start: "2021", // TODO
    end: "2025", // TODO
    location: "India", // TODO
    details: "Relevant coursework: Data Structures, Computer Graphics, Distributed Systems.", // TODO
  },
];
