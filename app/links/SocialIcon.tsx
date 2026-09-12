import { Facebook, Instagram } from "lucide-react";

/* Lucide ships Facebook and Instagram but has no TikTok glyph — this is the
   same stroke-weight note used by most Lucide-adjacent sets, so the three
   marks sit together without one looking heavier than the others. */
function TikTokIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

const ICONS = {
  Instagram,
  Facebook,
  TikTok: TikTokIcon,
} as const;

/**
 * Resolves a SOCIAL_PROFILES label to its glyph, so the follow buttons
 * draw from one map rather than each keeping their own.
 */
export default function SocialIcon({
  label,
  className,
}: {
  label: keyof typeof ICONS | string;
  className?: string;
}) {
  const Icon = ICONS[label as keyof typeof ICONS];
  if (!Icon) return null;
  return <Icon className={className} aria-hidden />;
}
