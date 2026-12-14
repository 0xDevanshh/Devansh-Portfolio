import type { ReactNode } from "react";

/** A semantic, labelled resume section with a consistent heading style. */
export default function ResumeSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="flex flex-col gap-5">
      <h2
        id={headingId}
        className="text-sm font-semibold tracking-widest text-muted-foreground uppercase"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
