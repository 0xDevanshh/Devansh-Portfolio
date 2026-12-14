import type { Profile } from "./types";

export const profile: Profile = {
  name: "Devansh",
  handle: "0xDevanshh",
  role: "Full-Stack Developer", // TODO: your real role/title
  tagline: "I build fast, polished web products — from idea to production.", // TODO: your tagline
  bio: "I'm a developer who loves shipping products end to end: designing interfaces, building APIs, and sweating the details that make software feel great. Lately I've been exploring interactive 3D on the web.", // TODO: your real bio (2–3 sentences)
  location: "India", // TODO: your city, country
  email: "hello@example.com", // TODO: your real contact email
  availability: "Open to work",
  resumeUrl: "/Devansh-CV.pdf",
  socials: [
    { kind: "github", label: "GitHub", href: "https://github.com/0xDevanshh" },
    {
      kind: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-handle", // TODO: your LinkedIn URL
    },
    {
      kind: "x",
      label: "X",
      href: "https://x.com/your-handle", // TODO: your X URL
    },
    {
      kind: "email",
      label: "Email",
      href: "mailto:hello@example.com", // TODO: same as email above
    },
  ],
};
