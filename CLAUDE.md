# 3D Portfolio – Project Rules

## Concept
This is my personal portfolio. The website IS a 3D world, not a normal scrolling page.
- A fullscreen React Three Fiber canvas; there is no page scrolling.
- The world is an interactive workspace room. Objects in the room are sections:
  monitor → Projects, bookshelf → Skills, poster/wall → About, phone/mailbox → Contact.
- Navigating moves the camera smoothly between predefined "views".
- shadcn/ui is used for the nav dock, overlays (Sheet/Dialog), and HTML panels
  rendered inside the scene with drei <Html transform>.
- Target audience: recruiters and startup founders. Wow factor matters, but any
  section must be reachable in one click within ~5 seconds.

## Stack
- Next.js (latest, App Router), TypeScript strict mode, Tailwind CSS, ESLint
- shadcn/ui for all standard UI (add via `npx shadcn@latest add <name>`);
  never hand-edit files in components/ui/
- @react-three/fiber, @react-three/drei, @react-three/postprocessing
- zustand for view state; drei CameraControls or GSAP for camera transitions
- NO database. All content lives in /content as typed TS files and MDX.

## Folder structure
- app/                 → routes (/, /resume, /projects/[slug])
- components/ui/       → shadcn generated components
- components/3d/       → Canvas, Scene, room objects, effects, camera rig
- components/overlay/  → nav dock, loading screen, quick-view button, panels
- content/             → profile.ts, projects.ts, skills.ts, projects/*.mdx
- lib/                 → views config, store, utils
- public/models/       → compressed .glb files

## Architecture rules
- All views are defined in ONE config file (lib/views.ts):
  id, label, camera position, camera target, linked room object.
- Current view is synced to the URL (?view=projects) and browser back/forward works.
- Navigation must work three ways: clicking 3D objects, the shadcn nav dock, keyboard
  (arrow keys to move between views, Esc to go back to the home view).
- Clickable objects show a hover highlight, a pointer cursor, and a tooltip label.
- A 2D /resume page renders the same content with no 3D at all (fallback, SEO,
  busy recruiters). A "Quick view" button and a "Download CV" button are always visible.
- The Canvas is loaded with next/dynamic (ssr: false) behind a loading screen that
  shows real progress (drei useProgress) and an "Enter" button.
- Important text is HTML, never baked into textures, for SEO and accessibility.
- The room must work with primitive placeholder meshes (boxes, planes, etc.)
  until real .glb models are added; each object is its own component, so it can be
  swapped for a model later without touching navigation logic.
- Models: .glb only, Draco/meshopt compressed, each under 2MB.
- Respect prefers-reduced-motion: instant camera cuts instead of flights.
- Mobile: lower DPR, no heavy postprocessing, touch-friendly dock.

## Workflow rules
- Use plan mode and show me the plan before big changes.
- Work only on the phase I ask for; do not jump ahead.
- After every task run `npm run lint` and `npm run build` and fix all errors.
- Ask me before adding any library not listed in the Stack section.
- Commit at the end of each phase with a clear conventional-commit message.
