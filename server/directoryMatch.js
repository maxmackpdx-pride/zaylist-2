// The name, address and confidence rules match production's shared/directoryMatch.ts.
function normalizeName(value) {
  return value.toLowerCase().normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/^the\s+/, "")
    .replace(/['`]/g, "")
    .replace(/\b(club|bar|theatre|theater|lounge|pdx|portland)\b/g, " ")
    .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function normalizeAddress(value) {
  return (value || "").toLowerCase()
    .replace(/,?\s*portland,?\s*(or|oregon)?\s*\d{0,5}(-\d{4})?/gi, "")
    .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

function sameName(left, right) {
  const a = normalizeName(left), b = normalizeName(right);
  if (!a || !b) return false;
  return a === b || (a.length >= 4 && b.length >= 4 && (a.includes(b) || b.includes(a)));
}

function nameTokens(value) {
  return new Set(value.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(word => word.length > 2));
}

function nameOverlap(left, right) {
  const a = nameTokens(left), b = nameTokens(right);
  if (!a.size || !b.size) return 0;
  const shared = [...a].filter(word => b.has(word)).length;
  return shared / new Set([...a, ...b]).size;
}

function scoreListing(listing, place) {
  const reasons = [];
  let score = 0;
  if (sameName(listing.name, place.name)) {
    score += 50;
    reasons.push("Same name");
  } else {
    const overlap = nameOverlap(listing.name, place.name);
    if (overlap >= 0.45) {
      score += Math.round(overlap * 35);
      reasons.push("Similar name");
    }
  }
  const address = normalizeAddress(listing.address);
  if (address && address === normalizeAddress(place.address)) {
    score += 40;
    reasons.push("Same address");
  }
  const neighborhood = listing.neighborhood?.trim().toLowerCase();
  if (neighborhood && neighborhood === place.neighborhood?.trim().toLowerCase()) {
    score += 10;
    reasons.push("Same neighborhood");
  }
  if (listing.type && listing.type === place.type) {
    score += 5;
    reasons.push("Same category");
  }
  return { id: place.id, name: place.name, address: place.address ?? null, score, reasons };
}

export function findDirectoryMatches(listing, places) {
  return places.map(place => scoreListing(listing, place))
    .filter(match => match.score >= 30)
    .sort((left, right) => right.score - left.score)
    .slice(0, 5)
    .map(({ score, ...match }) => ({
      ...match, confidence: score >= 70 ? "high" : score >= 45 ? "medium" : "low",
    }));
}
