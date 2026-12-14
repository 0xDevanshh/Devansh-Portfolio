"use client";

import dynamic from "next/dynamic";

// `ssr: false` is only allowed inside a Client Component, so the page uses this wrapper.
const Experience = dynamic(() => import("./Experience"), { ssr: false });

export default function ExperienceLoader() {
  return <Experience />;
}
