import Link from "next/link";
import {
  Box,
  Briefcase,
  Code,
  Download,
  Mail,
  MapPin,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Profile, SocialKind } from "@/content/types";

// lucide 1.x ships no brand logos, so each network gets a neutral icon + text label.
const socialIcons: Record<SocialKind, LucideIcon> = {
  email: Mail,
  github: Code,
  linkedin: Briefcase,
};

export default function ResumeHeader({ profile }: { profile: Profile }) {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-end gap-2 print:hidden">
        <Button asChild variant="outline" size="sm">
          <Link href="/">
            <Box aria-hidden />
            Enter 3D world
          </Link>
        </Button>
        <Button asChild size="sm">
          <a href={profile.resumeUrl} download={profile.resumeFileName}>
            <Download aria-hidden />
            Download CV
          </a>
        </Button>
      </div>

      <div className="flex flex-col gap-3">
        <Badge variant="outline" className="gap-1.5">
          <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
          {profile.availability}
        </Badge>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="text-xl text-muted-foreground">
          {profile.role}
          <span className="text-muted-foreground/60"> · </span>
          {profile.specialties}
        </p>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="size-4" aria-hidden />
          {profile.location}
        </p>
      </div>

      <ul className="flex flex-wrap gap-2" aria-label="Contact links">
        {profile.socials.map((social) => {
          const Icon = socialIcons[social.kind];
          const external = social.kind !== "email";
          return (
            <li key={social.kind}>
              <Button asChild variant="secondary" size="sm">
                <a
                  href={social.href}
                  {...(external && { target: "_blank", rel: "noreferrer" })}
                >
                  <Icon aria-hidden />
                  {social.label}
                </a>
              </Button>
            </li>
          );
        })}
      </ul>
    </header>
  );
}
