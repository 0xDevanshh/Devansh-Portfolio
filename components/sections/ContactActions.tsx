"use client";

import { Briefcase, Code, Download, Mail } from "lucide-react";
import { toast } from "sonner";
import type { Profile } from "@/content/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers/contexts without the async clipboard API.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

/**
 * Email (copies the address, shows a toast, then opens the mail app), LinkedIn,
 * GitHub and Download CV. Used in the contact panel and on the 3D phone screen.
 * `focusable={false}` for the visual duplicate on the phone (the panel is the accessible copy).
 */
export default function ContactActions({
  profile,
  size = "default",
  focusable = true,
  className,
}: {
  profile: Pick<Profile, "email" | "socials" | "resumeUrl" | "resumeFileName">;
  size?: "default" | "lg";
  focusable?: boolean;
  className?: string;
}) {
  const linkedin = profile.socials.find((social) => social.kind === "linkedin");
  const github = profile.socials.find((social) => social.kind === "github");
  const tabIndex = focusable ? undefined : -1;
  const buttonSize = size === "lg" ? "lg" : "default";
  const buttonClass = cn("w-full justify-start", size === "lg" && "h-12 rounded-xl text-base");

  const onEmail = () => {
    void copyText(profile.email).then((ok) => {
      if (ok) toast("Email copied", { description: profile.email });
    });
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Button asChild size={buttonSize} className={cn(buttonClass, "h-auto min-h-10 py-1.5")}>
        <a href={`mailto:${profile.email}`} onClick={onEmail} tabIndex={tabIndex}>
          <Mail aria-hidden />
          <span className="flex min-w-0 flex-col items-start leading-tight">
            <span>Email</span>
            <span className="max-w-full truncate text-xs font-normal opacity-75">{profile.email}</span>
          </span>
          <span className="sr-only"> (copies the address and opens your mail app)</span>
        </a>
      </Button>
      {linkedin && (
        <Button asChild size={buttonSize} variant="secondary" className={buttonClass}>
          <a href={linkedin.href} target="_blank" rel="noreferrer" tabIndex={tabIndex}>
            <Briefcase aria-hidden />
            {linkedin.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Button>
      )}
      {github && (
        <Button asChild size={buttonSize} variant="secondary" className={buttonClass}>
          <a href={github.href} target="_blank" rel="noreferrer" tabIndex={tabIndex}>
            <Code aria-hidden />
            {github.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </Button>
      )}
      <Button asChild size={buttonSize} variant="outline" className={buttonClass}>
        <a href={profile.resumeUrl} download={profile.resumeFileName} tabIndex={tabIndex}>
          <Download aria-hidden />
          Download CV
          <span className="sr-only"> (PDF)</span>
        </a>
      </Button>
    </div>
  );
}
