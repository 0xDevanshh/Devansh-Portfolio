"use client";

import type { ReactNode } from "react";
import { MapPin } from "lucide-react";
import type { Achievement, Education, Experience, Profile } from "@/content/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { initialsOf } from "@/components/WorldContentProvider";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2.5">
      <h3 className="text-xs font-medium tracking-widest text-muted-foreground uppercase">{title}</h3>
      {children}
    </section>
  );
}

/** The readable About content (the corkboard notes are its decorative twin). */
export default function AboutContent({
  profile,
  experience,
  education,
  achievements,
}: {
  profile: Profile;
  experience: readonly Experience[];
  education: readonly Education[];
  achievements: readonly Achievement[];
}) {
  const [intro, ...more] = profile.bio;

  return (
    <div className="flex flex-col gap-5">
      {/* Profile card */}
      <div className="flex items-center gap-3">
        <div
          aria-hidden
          className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-[linear-gradient(135deg,#1e2a4a,#38506f)] text-lg font-semibold text-amber-200 ring-1 ring-white/10"
        >
          {initialsOf(profile.name)}
        </div>
        <div className="min-w-0">
          <p className="font-semibold">{profile.name}</p>
          <p className="text-sm text-amber-200/90">{profile.role}</p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin aria-hidden className="size-3" />
            {profile.location}
          </p>
        </div>
      </div>
      <Badge variant="outline" className="gap-1.5 border-emerald-400/30 bg-emerald-400/10 text-emerald-200">
        <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
        {profile.availability}
      </Badge>

      <Section title="Bio">
        <p className="text-sm leading-6 text-foreground/90">{intro}</p>
        {more.length > 0 && (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="link" size="sm" className="h-auto self-start p-0 text-amber-200">
                Read more
              </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[85dvh] overflow-y-auto sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>About {profile.shortName}</DialogTitle>
                <DialogDescription>{profile.tagline}</DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-3 text-sm leading-6">
                {profile.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </Section>

      <Separator className="bg-white/10" />

      <Section title="Experience">
        <ol className="flex flex-col gap-4">
          {experience.map((job) => (
            <li key={`${job.company}-${job.role}`} className="flex flex-col gap-1">
              <p className="text-sm font-semibold">
                {job.role} <span className="font-normal text-muted-foreground">· {job.company}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                {job.start} – {job.end} · {job.location}
              </p>
              <ul className="mt-1 flex flex-col gap-1.5 text-sm leading-6 text-foreground/85">
                {job.highlights.slice(0, 2).map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="mt-2.5 size-1 shrink-0 rounded-full bg-amber-300" aria-hidden />
                    <span className="min-w-0 break-words">{highlight}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Separator className="bg-white/10" />

      <Section title="Education">
        {education.map((school) => (
          <div key={school.institution} className="flex flex-col gap-0.5">
            <p className="text-sm font-semibold">{school.institution}</p>
            <p className="text-sm text-foreground/85">{school.degree}</p>
            <p className="text-xs text-muted-foreground">
              {school.start} – {school.end} · {school.location}
            </p>
          </div>
        ))}
      </Section>

      <Separator className="bg-white/10" />

      <Section title="Achievements">
        <ul className="flex flex-col gap-1.5 text-sm leading-6 text-foreground/85">
          {achievements.map((achievement) => (
            <li key={achievement.text} className="flex gap-2">
              <span className="mt-2.5 size-1 shrink-0 rounded-full bg-amber-300" aria-hidden />
              <span className="min-w-0 break-words">{achievement.text}</span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
