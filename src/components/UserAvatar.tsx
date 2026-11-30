import { useState, type CSSProperties } from "react";
import {
  avatarChoice,
  normalizeAvatarRing,
} from "../shared/avatarRings";
import AvatarChoiceIcon from "./AvatarChoiceIcon";

// Port of production's UserAvatar.tsx (site-live/client/src/components/):
// the flag-ring renderer. The ring is the [data-ring] conic-gradient
// bloom behind the photo disc (CSS ported in user-avatar.css); the chain
// ring adds its padlock badge; the shimmer sweeps the glow only, never
// the face; ring "none" renders no glow at all.
//
// Sandbox adaptations (the sandbox is a single-user local build):
// - No href/link variant — there are no public profile routes here.
// - Face resolution follows production's order (uploaded photo →
//   illustrated choice image → fallback disc), with one sandbox layer:
//   callers pass the house photo (public/you/avatar.jpg) as photoUrl
//   only when the profile has neither a photo nor a preset choice, so a
//   picked preset face is never shadowed by the stand-in photo.
// - Icon choices (ids 1–6) render their glyph on the choice background —
//   production's picker components (AvatarEditor / PrideGlowNudge) show
//   the glyph as the face; production's UserAvatar fallback span shows
//   the initial instead. The sandbox follows the pickers: the face you
//   pick is the face you get. The initial-letter disc remains the final
//   fallback when every image source fails (e.g. the text-only preview
//   payload, which purges the .webp faces).

export interface UserAvatarProps {
  photoUrl?: string | null;
  avatarChoice?: number | null;
  displayName?: string | null;
  avatarRing?: string | null;
  size?: number;
  className?: string;
  title?: string;
  /** Glow shimmer (light-only sweep). Default true when a ring is present. Never on ring=none. */
  shimmer?: boolean;
}

export default function UserAvatar({
  photoUrl,
  avatarChoice: choiceId,
  displayName,
  avatarRing,
  size,
  className = "",
  title,
  shimmer = true,
}: UserAvatarProps) {
  const choice = avatarChoice(choiceId ?? undefined);
  const initial = (displayName || "?").trim().slice(0, 1).toUpperCase();
  const ring = normalizeAvatarRing(avatarRing);
  const label = title || displayName || "Profile";
  const showShimmer = shimmer && ring !== "none";

  const classNames = [
    "user-avatar",
    showShimmer ? "user-avatar--shimmer" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const style: CSSProperties | undefined =
    size !== undefined ? ({ "--avatar-size": `${size}px` } as CSSProperties) : undefined;

  const [failedSources, setFailedSources] = useState<string[]>([]);
  const imageSource = [photoUrl, choice.img ? `${import.meta.env.BASE_URL}${choice.img.replace(/^\//, "")}` : null].find(
    (source) => source && !failedSources.includes(source)
  );
  const isIconChoice = !choice.img && choiceId != null;

  return (
    <div
      className={classNames}
      data-ring={ring}
      style={style}
      title={label}
      aria-label={label}
    >
      <div className="user-avatar__inner">
        {imageSource ? (
          <img
            src={imageSource}
            alt=""
            className="user-avatar__photo"
            onError={() => setFailedSources((previous) => [...previous, imageSource])}
          />
        ) : isIconChoice ? (
          <span
            className="user-avatar__fallback user-avatar__glyphface"
            style={{ background: choice.bg || "#00FFFF", color: "#000" }}
          >
            <AvatarChoiceIcon id={choice.id} />
          </span>
        ) : (
          <span
            className="user-avatar__fallback display"
            style={{ background: choice.bg || "#00FFFF", color: "#000" }}
          >
            {initial}
          </span>
        )}
      </div>
      {showShimmer && (
        <span
          className={`user-avatar__shimmer${ring === "chain" ? " user-avatar__shimmer--chain" : ""}`}
          aria-hidden="true"
        />
      )}
      {ring === "chain" && (
        <span className="user-avatar__padlock" aria-hidden="true">
          <AvatarChoiceIcon name="lock-keyhole" />
        </span>
      )}
    </div>
  );
}
