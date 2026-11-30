// Visual verification for the You (avatar) system (Nov 29, 2026).
// Same patched-Chromium launch as shoot.mjs; captures Home (avatar on the
// strip), the YOU menu open in the sheet, and Edit Profile full screen.
import { loadBrowserAuditRuntime } from "/opt/muse/assets/artifacts/scripts/browser_audit_runtime.mjs";
import { parseProxyConfig, startLocalRelay } from "./relay-local.mjs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.argv[2] || "http://127.0.0.1:4173";
const { audit, playwright, executablePath } = await loadBrowserAuditRuntime();
let relay = null, proxyServer = null, relayDir = null;
const pc = parseProxyConfig();
if (pc && pc.username && pc.token) {
  relayDir = await mkdtemp(join(tmpdir(), "hatch-probe-relay-"));
  relay = await startLocalRelay(pc.server, pc.username, pc.token, relayDir);
  proxyServer = relay.server;
}
const browser = await playwright.chromium.launch(audit.buildLaunchOptions(executablePath, proxyServer, null, pc?.username ?? null));
try {
  const ctx = await browser.newContext({
    viewport: { width: 402, height: 874 },
    deviceScaleFactor: 2,
    isMobile: true, hasTouch: true,
    ignoreHTTPSErrors: true,
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`.slice(0, 200)));
  await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector(".drawer", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(1500);
  await page.screenshot({ path: "screenshots/you-1-home.png" });
  await page.click(".drawer .glow-avatar");
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "screenshots/you-2-menu.png" });
  const rows = await page.$$(".drawer .you-row");
  for (const r of rows) {
    const t = await r.textContent();
    if (t && t.includes("Edit Profile")) { await r.click(); break; }
  }
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "screenshots/you-3-edit-profile.png" });
  console.log(JSON.stringify({ errors }, null, 2));
} finally {
  await browser.close().catch(() => {});
  if (relay) await relay.close().catch(() => {});
  if (relayDir) await rm(relayDir, { recursive: true, force: true }).catch(() => {});
}
