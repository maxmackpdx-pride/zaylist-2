#!/usr/bin/env node
/**
 * Reminder: this repo is not zaylist.com.
 * Demo B / 2.0 work is copied into pdx-pride-guide for production.
 */

const LIVE_HEALTH = "https://www.zaylist.com/api/health";

console.log("=== zaylist-2 / Demo B — NOT production ===");
console.log("This checkout:  maxmackpdx-pride/zaylist-2");
console.log("Role:           read-only sandbox + Demo B source");
console.log("Static preview: https://maxmackpdx-pride.github.io/zaylist-2/");
console.log("");
console.log("Production is a different repo:");
console.log("  maxmackpdx-pride/pdx-pride-guide @ master");
console.log("  Railway project/service pdx-pride-guide");
console.log("  https://www.zaylist.com");
console.log("");
console.log("Transfer rule (Tucker): COPY approved Demo B into pdx-pride-guide.");
console.log("Do not connect production to this sandbox. Do not say Demo B is live.");
console.log("Maps: this sandbox has fake/stub maps. Wire production map-foundation / Mapz");
console.log("      from pdx-pride-guide into the copied Demo B shell — do not ship fake maps.");
console.log("");

try {
  const res = await fetch(LIVE_HEALTH, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(15000),
  });
  const health = await res.json();
  console.log("Live health (production Pride Guide):");
  console.log("  gitSha:", health.gitSha);
  console.log("  railwayEnvironment:", health.railwayEnvironment);
  console.log("  deploymentId:", health.deploymentId);
  console.log("");
  console.log("If that SHA is not from pdx-pride-guide master, investigate Railway source.");
} catch (err) {
  console.error("Could not probe production health:", err.message || err);
  process.exitCode = 1;
}
