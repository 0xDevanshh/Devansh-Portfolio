import type { CSSProperties, ReactNode } from "react";
import type { Achievement, Education, Experience, Profile } from "@/content/types";
import { cn } from "@/lib/utils";
import { initialsOf } from "@/components/WorldContentProvider";

/** Layout size: matches the 2.0 × 1.3 m board (500 px per metre). */
export const NOTES_PX_WIDTH = 1000;
export const NOTES_PX_HEIGHT = 650;

const PIN_COLORS = ["#d1495b", "#00798c", "#edae49", "#30638e"];

function Note({
  className,
  style,
  pin = 0,
  children,
}: {
  className?: string;
  style: CSSProperties;
  pin?: number;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute flex flex-col gap-1.5 rounded-[3px] px-5 pt-7 pb-5 font-hand text-[#2b2520] shadow-[0_6px_14px_rgba(0,0,0,0.35)]",
        // Faint ruled-paper texture
        "bg-[repeating-linear-gradient(transparent_0,transparent_29px,rgba(60,70,110,0.12)_30px)]",
        className,
      )}
      style={style}
    >
      <span
        className="absolute top-2 left-1/2 size-4 -translate-x-1/2 rounded-full shadow-[0_2px_3px_rgba(0,0,0,0.45),inset_-2px_-2px_3px_rgba(0,0,0,0.25)]"
        style={{ background: PIN_COLORS[pin % PIN_COLORS.length] }}
      />
      {children}
    </div>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return <p className="text-[30px] leading-none font-bold">{children}</p>;
}

/**
 * Pinned paper notes drawn over the corkboard in the About view. Decorative: the
 * same content is readable and accessible in the About panel (it's too small here).
 * Pure HTML with props only: it renders inside drei <Html> (no React context there).
 */
export default function CorkboardNotes({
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
  const [first, second] = experience;
  const school = education[0];

  return (
    <div className="relative size-full select-none">
      {/* Photo note */}
      <Note className="items-center bg-[#f6f1e6] text-center" style={{ left: 40, top: 30, width: 250, height: 280, rotate: "-3deg" }}>
        <div className="mt-1 flex size-28 items-center justify-center rounded-sm bg-[linear-gradient(135deg,#1e2a4a,#38506f)] font-sans text-4xl font-semibold text-amber-200 shadow-inner">
          {initialsOf(profile.name)}
        </div>
        <p className="mt-2 text-[30px] leading-none font-bold">{profile.name}</p>
        <p className="text-[22px] leading-tight">{profile.role}</p>
        <p className="text-[19px] leading-tight text-[#5b5145]">{profile.location}</p>
      </Note>

      {/* Bio */}
      <Note className="bg-[#f4d35e]" pin={1} style={{ left: 340, top: 40, width: 320, height: 250, rotate: "2deg" }}>
        <Heading>About me</Heading>
        <p className="text-[24px] leading-[1.15]">{profile.tagline}</p>
        <p className="mt-auto text-[20px] text-[#5b5145]">{profile.availability}</p>
      </Note>

      {/* Experience */}
      {first && (
        <Note className="bg-[#9ad0c2]" pin={2} style={{ left: 710, top: 36, width: 250, height: 250, rotate: "3deg" }}>
          <Heading>{first.company}</Heading>
          <p className="text-[23px] leading-tight">{first.role}</p>
          <p className="mt-auto text-[20px] text-[#3c4a45]">
            {first.start} – {first.end}
          </p>
        </Note>
      )}
      {second && (
        <Note className="bg-[#f7a072]" pin={3} style={{ left: 50, top: 350, width: 260, height: 250, rotate: "2deg" }}>
          <Heading>{second.company}</Heading>
          <p className="text-[23px] leading-tight">{second.role}</p>
          <p className="mt-auto text-[20px] text-[#5a3c2c]">
            {second.start} – {second.end}
          </p>
        </Note>
      )}

      {/* Education */}
      {school && (
        <Note className="bg-[#c3b1e1]" pin={0} style={{ left: 360, top: 345, width: 270, height: 260, rotate: "-2.5deg" }}>
          <Heading>Education</Heading>
          <p className="text-[23px] leading-tight">{school.institution}</p>
          <p className="text-[19px] leading-tight text-[#463d58]">{school.degree}</p>
          <p className="mt-auto text-[20px] text-[#463d58]">
            {school.start} – {school.end}
          </p>
        </Note>
      )}

      {/* Achievements */}
      <Note className="bg-[#f6f1e6]" pin={1} style={{ left: 675, top: 340, width: 290, height: 270, rotate: "-1.5deg" }}>
        <Heading>Achievements</Heading>
        <ul className="flex flex-col gap-1.5 text-[19px] leading-[1.15]">
          {achievements.map((achievement) => (
            <li key={achievement.text}>★ {achievement.text}</li>
          ))}
        </ul>
      </Note>
    </div>
  );
}
