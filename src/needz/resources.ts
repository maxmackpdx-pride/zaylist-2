import { isCrisisQuery, rankForCrisis } from "./crisisSearch";

export type Program = {
  name: string;
  desc?: string;
  scope?: string;
  addr?: string;
  phone?: string;
  phoneLabel?: string;
  url?: string;
  cta?: string;
  sourceUrl?: string;
  sourceChecked?: string;
};
export type Resource = {
  id: string;
  name: string;
  desc: string;
  scope: string;
  sub?: string;
  categories: string[];
  serviceTags?: string[];
  aliases?: string[];
  mark?: string;
  addr?: string;
  phone?: string;
  phoneLabel?: string;
  email?: string;
  hours?: string;
  url?: string;
  cta?: string;
  howToStart?: string;
  locations?: { name: string; address: string; hours?: string; phone?: string; sourceUrl?: string }[];
  programs?: Program[];
  sourceChecked?: string;
  sourceUrl?: string;
  alt?: string;
  altLabel?: string;
  contactChecked?: string;
};
type Directory = { categories: { id: string; name: string }[]; resources: Resource[] };
let loading: Promise<Directory> | undefined;
export function loadResources() {
  return (loading ??= fetch(import.meta.env.BASE_URL + "data/needz.json")
    .then((r) => {
      if (!r.ok) throw Error("Directory unavailable.");
      return r.json() as Promise<Directory>;
    })
    .catch((e) => {
      loading = undefined;
      throw e;
    }));
}
export function searchable(r: Resource) {
  return [
    r.name,
    r.sub,
    r.scope,
    r.desc,
    r.addr,
    r.howToStart,
    ...r.categories,
    ...(r.aliases || []),
    ...(r.serviceTags || []),
    ...(r.programs || []).flatMap((p) => [p.name, p.desc, p.scope, p.addr]),
    ...(r.locations || []).flatMap((l) => [l.name, l.address]),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}
const digits = (v: string) => v.replace(/\D/g, "");
export function matchResources(resources: Resource[], query: string) {
  const term = query.trim().toLowerCase(),
    words = term.split(/\s+/),
    phone = /^[\d()+ .-]+$/.test(term) ? digits(term) : "";
  const matches = (r: Resource) => {
    const hay = searchable(r);
    return (
      words.every((w) => hay.includes(w)) ||
      (phone.length >= 3 &&
        [r.phone, ...(r.programs || []).map((p) => p.phone), ...(r.locations || []).map((l) => l.phone)].some(
          (n) => n && digits(n).includes(phone),
        ))
    );
  };
  if (isCrisisQuery(term)) return rankForCrisis(resources, term, searchable, matches);
  const rank = (r: Resource) => {
    const n = r.name.toLowerCase();
    return n === term ? 0 : n.startsWith(term) ? 1 : n.includes(term) ? 2 : 3;
  };
  return resources.filter(matches).sort((a, b) => rank(a) - rank(b));
}
export type Area = "OR" | "WA" | "ALL";
export function covers(r: Resource, area: Area) {
  if (area === "ALL" || /\bnational\b|^U\.S\.|Pacific Northwest/i.test(r.scope)) return true;
  const wa = /Vancouver, WA|Southwest Washington|Clark County/i.test(r.scope);
  return area === "WA" ? wa : !wa || /\bOregon\b|Vancouver|Clark County/i.test(r.scope);
}
export const starts = [
  {
    id: "home",
    accent: "var(--red)",
    title: "Housing & shelter",
    hint: "Rent, a place to stay",
    cats: ["safety"],
    guide: "Start with the intake number or application listed by the provider.",
    filters: [
      ["Shelter tonight", "shelter"],
      ["Rent help", "rent"],
      ["Eviction", "eviction"],
    ],
  },
  {
    id: "food",
    accent: "var(--orange)",
    title: "Food & groceries",
    hint: "Pantries, meals, SNAP",
    cats: ["food"],
    guide: "Choose a pantry or meal program. Check pickup hours and what to bring.",
    filters: [
      ["Pantries", "pantr"],
      ["Meals", "meal"],
      ["SNAP", "snap"],
    ],
  },
  {
    id: "health",
    accent: "var(--cyan)",
    title: "Health & care",
    hint: "Clinics, testing, coverage",
    cats: ["health", "mental-health", "harm-reduction"],
    guide: "Check how to book, which services are offered and whether walk-ins are accepted.",
    filters: [
      ["Testing", "testing"],
      ["Mental health", "mental"],
      ["Coverage", "insurance"],
    ],
  },
  {
    id: "work",
    accent: "var(--acid-green)",
    title: "Work & money",
    hint: "Jobs, bills, money help",
    cats: ["money", "legal"],
    guide: "Check the program’s service area and eligibility before applying.",
    filters: [
      ["Work", "employ"],
      ["Bills", "utility"],
      ["Legal help", "legal"],
    ],
  },
  {
    id: "people",
    accent: "var(--acid-yellow)",
    title: "Find your people",
    hint: "Groups and community",
    cats: ["community", "family", "youth", "arts"],
    guide: "Find a group, check who it serves and see how to join.",
    filters: [
      ["Youth", "youth"],
      ["Families", "famil"],
      ["Older adults", "older"],
    ],
  },
  {
    id: "unsure",
    accent: "var(--afterz-yellow)",
    title: "I’m not sure",
    hint: "Help me find a start",
    cats: [],
    guide: "211info can help you identify a service. You can also search across the directory.",
    filters: [
      ["Referrals", "referral"],
      ["Drop-in", "drop-in"],
      ["Peer support", "peer"],
    ],
  },
];
export type Start = (typeof starts)[number];
export function categoryRows(records: Resource[], start: Start) {
  if (start.id === "unsure") return records;
  return records.filter((r) => {
    if (r.categories.some((c) => start.cats.includes(c))) return true;
    const terms = [r.name, r.sub, ...(r.serviceTags || []), ...(r.programs || []).map((p) => p.name)]
      .filter(Boolean)
      .join(" ");
    return start.id === "home"
      ? /shelter|rent assistance|eviction|housing (help|assistance|support|navigation)/i.test(terms)
      : start.id === "food"
        ? /food (bank|pantr|assistance)|grocer|free meals|meal program|\bsnap\b/i.test(terms)
        : false;
  });
}
export function readableNumber(value: string) {
  const raw = value.replace(/^tel:/, "");
  const [number, extension] = raw.split(/;ext=/i),
    n = digits(number).replace(/^1(?=\d{10}$)/, "");
  return (
    (n.length === 10 ? n.slice(0, 3) + "-" + n.slice(3, 6) + "-" + n.slice(6) : number) +
    (extension ? " ext. " + extension : "")
  );
}
