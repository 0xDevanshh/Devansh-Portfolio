import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Full-screen message in the site's style (404, errors, no WebGL). */
export default function StatusScreen({
  eyebrow,
  title,
  children,
  actions,
  className,
  as: Root = "main",
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  actions: ReactNode;
  className?: string;
  /** "div" when rendered inside a page that already has a <main>. */
  as?: "main" | "div";
}) {
  return (
    <Root
      className={cn(
        "grid min-h-dvh place-items-center bg-[radial-gradient(ellipse_at_55%_40%,#121a33_0%,#0a0f1f_55%,#05070d_100%)] px-6 py-16",
        className,
      )}
    >
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <p className="text-xs font-medium tracking-[0.25em] text-amber-300/90 uppercase">{eyebrow}</p>
        <h1 className="text-3xl font-semibold tracking-tight text-balance">{title}</h1>
        {children && <div className="text-sm leading-6 text-muted-foreground text-pretty">{children}</div>}
        <div className="mt-2 flex flex-wrap justify-center gap-2">{actions}</div>
      </div>
    </Root>
  );
}
