import { previewPoster } from "./board/previewPoster";
import { useState, type ImgHTMLAttributes } from "react";
import type { EventRow } from "../api";
import { parsePacificDateTime } from "../shared/pacific";

// The published eventz-day v3 color assets come from production's
// motifRecipes.snapshot.ts. Local weekday covers are the seven originals
// from the production ThisWeekRail, also used when the artwork CDN is offline.
const motifVersions = {
  mon: "f83143dba2efff8f",
  tue: "bb3baf9cbd58a7b0",
  wed: "2fb62bc5cabc0e44",
  thu: "665f5616edc69f91",
  fri: "149fac484466b238",
  sat: "5fd692e743498af6",
  sun: "3e0ed480f0e52a24",
};
type Day = keyof typeof motifVersions;
const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "America/Los_Angeles" });
const motifBase = "https://zaylist-foundation-library.maxmackpdx.workers.dev/api/design/v1/motifs";

type Props = Pick<ImgHTMLAttributes<HTMLImageElement>, "className" | "onLoad" | "loading"> & {
  event: Pick<EventRow, "date_start" | "poster_image_url">;
  small?: boolean;
};

export function posterUrl(value: string | null) {
  const path = value?.trim();
  if (!path || path.includes("/placeholders/")) return null;
  try {
    const url = new URL(path, "https://zaylist.com");
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch { return null; }
}

export function EventArtwork({ event, small, ...props }: Props) {
  const timestamp = parsePacificDateTime(event.date_start);
  const day = timestamp === null ? null : weekday.format(timestamp).toLowerCase() as Day;
  const cover = day && `${import.meta.env.BASE_URL}motifs/days/covers/${day}.webp`;
  const motif = day && !small && `${motifBase}/eventz-day-${day}-v3-day-color/file?v=${motifVersions[day]}`;
  const poster = posterUrl(event.poster_image_url);
  const sources = [previewPoster(poster), poster, motif, cover].filter((src): src is string => !!src);
  return <ArtworkImage key={sources.join("|")} sources={sources} {...props}/>;
}

function ArtworkImage({ sources, ...props }: Omit<Props, "event" | "small"> & { sources: string[] }) {
  const [index, setIndex] = useState(0);
  if (!sources[index]) return <span className={props.className} aria-hidden="true"/>;
  return <img {...props} alt="" src={sources[index]} onError={() => setIndex(index + 1)}/>;
}
