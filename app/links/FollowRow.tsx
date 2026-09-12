import { SOCIAL_PROFILES } from "@/lib/seo";
import SocialIcon from "./SocialIcon";
import TrackedLink from "./TrackedLink";

/**
 * Follow buttons for all three networks.
 *
 * On what "one click" can actually mean here: none of the three expose a way
 * for another site to follow on the visitor's behalf. There is no follow
 * intent URL and no public API, so the Follow tap itself has to happen inside
 * their app. What this section removes is everything around that tap.
 *
 * Plain https profile URLs are deliberate. iOS Universal Links and Android App
 * Links mean the operating system hands these straight to the installed app,
 * landing on the profile with its Follow button already on screen — one tap,
 * already signed in. The custom schemes (instagram://, snssdk1233://) look
 * like the more direct route but fail closed: with the app missing they drop
 * the visitor on an error page instead of the web profile, which is a worse
 * outcome than the thing they were meant to improve.
 */

/** Brand tint per network, used only on hover so the row stays on-brand at rest. */
const ACCENTS: Record<string, string> = {
  Instagram: "group-hover:text-[#e1306c] group-hover:border-[#e1306c]/50",
  Facebook: "group-hover:text-[#1877f2] group-hover:border-[#1877f2]/50",
  TikTok: "group-hover:text-[#25f4ee] group-hover:border-[#25f4ee]/50",
};

export default function FollowRow() {
  return (
    <div className="rounded-2xl border border-white/20 bg-black/30 p-3 backdrop-blur-md">
      <div className="grid grid-cols-3 gap-2">
        {SOCIAL_PROFILES.map((profile) => (
          <TrackedLink
            key={profile.label}
            href={profile.href}
            title={`Follow on ${profile.label}`}
            group="Follow us"
            className="group flex flex-col items-center gap-2 rounded-xl px-1 py-3 text-center transition hover:bg-white/10 active:scale-95"
          >
            <span
              className={`grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/5 text-white transition ${
                ACCENTS[profile.label] ?? ""
              }`}
            >
              <SocialIcon label={profile.label} className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] leading-tight font-semibold">
                {profile.label}
              </span>
              {/* The handle doubles as reassurance that this is the real
                  account — worth the line on a page people reach from ads. */}
              <span className="mt-0.5 block truncate text-[10px] text-white/50">
                {profile.handle}
              </span>
            </span>
          </TrackedLink>
        ))}
      </div>
    </div>
  );
}
