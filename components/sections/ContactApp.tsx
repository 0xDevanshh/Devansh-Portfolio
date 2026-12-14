import type { Profile } from "@/content/types";
import { Badge } from "@/components/ui/badge";
import { initialsOf } from "@/components/WorldContentProvider";
import ContactActions from "./ContactActions";

/** Layout size of the phone screen (about 390×844 scaled to the 0.074 × 0.155 m glass). */
export const PHONE_PX_WIDTH = 320;
export const PHONE_PX_HEIGHT = 670;

/**
 * The "contact app" on the 3D phone. A mouse-usable visual duplicate: the contact
 * panel holds the accessible copy, so this is hidden from assistive tech and the tab order.
 * Pure props: it renders inside drei <Html> (no React context there).
 */
export default function ContactApp({ profile }: { profile: Profile }) {
  return (
    <div className="dark flex size-full flex-col bg-[radial-gradient(ellipse_at_50%_0%,#1b2a4a_0%,#0a1220_60%)] px-6 pt-4 pb-8 text-slate-100">
      {/* Status bar */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
        <span>9:41</span>
        <span className="h-5 w-20 rounded-full bg-black" />
        <span>5G</span>
      </div>

      <div className="mt-10 flex flex-col items-center gap-2 text-center">
        <div className="flex size-24 items-center justify-center rounded-full bg-[linear-gradient(135deg,#f5c16c,#e07a3f)] text-3xl font-semibold text-slate-950 shadow-lg ring-4 ring-white/10">
          {initialsOf(profile.name)}
        </div>
        <p className="mt-2 text-2xl font-semibold tracking-tight">{profile.name}</p>
        <p className="text-sm text-amber-200/90">{profile.role}</p>
        <Badge variant="outline" className="mt-1 gap-1.5 border-emerald-400/30 bg-emerald-400/10 text-emerald-200">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          {profile.availability}
        </Badge>
      </div>

      <ContactActions profile={profile} size="lg" focusable={false} className="mt-auto" />
    </div>
  );
}
