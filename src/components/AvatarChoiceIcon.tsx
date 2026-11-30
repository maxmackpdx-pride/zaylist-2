import { AVATAR_ICON_NODES } from "../shared/avatarRings";

// Port of production's AvatarChoiceIcon.tsx (site-live/client/src/
// components/): the six classic avatar choices render the same SVG icon
// family as site controls — Cat, Bug, Worm, Moon, Flame, Zap at 60%
// size, stroke width 2. Production draws them with lucide-react; the
// sandbox has no lucide dependency, so the identical vector data
// (lucide 0.453.0 icon nodes, ISC) is inlined in shared/avatarRings.ts
// and drawn here with lucide's own defaults (24 grid, no fill, round
// caps/joins). `name` also accepts "lock-keyhole" for the chain ring's
// padlock badge in UserAvatar.
export default function AvatarChoiceIcon({
  id,
  name,
}: {
  /** Preset choice id 1–6 (production's API). */
  id?: number;
  /** Direct glyph name — used for the chain padlock. */
  name?: string;
}) {
  const key = name ?? ["cat", "bug", "worm", "moon", "flame", "zap"][(id ?? 1) - 1] ?? "cat";
  const nodes = AVATAR_ICON_NODES[key] || AVATAR_ICON_NODES.cat;
  return (
    <svg
      viewBox="0 0 24 24"
      width="60%"
      height="60%"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {nodes.map((n, i) => {
        const El = n.el;
        return <El key={i} {...n.attrs} />;
      })}
    </svg>
  );
}
