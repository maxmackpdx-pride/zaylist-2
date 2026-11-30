// Verification for the flag avatar-ring port (Nov 29, 2026).
// Same patched-Chromium launch as shoot-you.mjs; drives the local sandbox
// at 402x874: reads the drawer avatar's data-ring, picks two different
// flag rings in Edit Profile, confirms the drawer avatar + You menu
// header follow, and confirms the choice survives a reload.
// Usage: node scripts/probe-rings.mjs [baseUrl]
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
const out = { steps: {} };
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
  page.on("console", (m) => { if (m.type() === "error") errors.push(`console: ${m.text()}`.slice(0, 200)); });

  const drawerRing = () =>
    page.evaluate(() => document.querySelector(".drawer .glow-avatar .user-avatar")?.getAttribute("data-ring") ?? null);
  const menuRing = () =>
    page.evaluate(() => document.querySelector(".drawer .you-profile .user-avatar")?.getAttribute("data-ring")
      ?? document.querySelector(".drawer .user-avatar")?.getAttribute("data-ring") ?? null);
  const bigRing = () =>
    page.evaluate(() => document.querySelector(".you-overlay .you-avatar-edit .user-avatar")?.getAttribute("data-ring") ?? null);

  async function openEditProfile() {
    await page.click(".drawer .glow-avatar");
    await page.waitForTimeout(900);
    const rows = await page.$$(".drawer .you-row");
    for (const r of rows) {
      const t = await r.textContent();
      if (t && t.includes("Edit Profile")) { await r.click(); break; }
    }
    await page.waitForSelector(".you-ring-grid", { timeout: 15000 });
    await page.waitForTimeout(600);
  }
  async function pickRingAndSave(title) {
    await page.click(`.you-ring-btn[title="${title}"]`);
    await page.waitForTimeout(300);
    await page.click(".you-save-btn");
    await page.waitForFunction(
      () => document.querySelector(".you-save-btn")?.textContent?.includes("Saved"),
      { timeout: 15000 }
    ).catch(() => {});
    await page.waitForTimeout(500);
  }
  async function closeOverlay() {
    await page.click(".you-overlay .overlay-close");
    await page.waitForTimeout(900);
  }

  await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForSelector(".drawer", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(1500);
  out.steps.initialDrawerRing = await drawerRing();
  await page.screenshot({ path: "screenshots/ring-0-home.png" });

  await openEditProfile();
  out.steps.editBigRingBefore = await bigRing();
  await page.screenshot({ path: "screenshots/ring-1-edit-profile.png" });

  await pickRingAndSave("Transgender");
  out.steps.editBigRingAfterTransgender = await bigRing();
  await page.screenshot({ path: "screenshots/ring-2-transgender.png" });
  await closeOverlay();
  out.steps.drawerRingAfterTransgender = await drawerRing();
  await page.click(".drawer .glow-avatar");
  await page.waitForTimeout(900);
  out.steps.menuRingAfterTransgender = await menuRing();
  await page.screenshot({ path: "screenshots/ring-3-menu.png" });

  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForSelector(".drawer", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(1500);
  out.steps.drawerRingAfterReload = await drawerRing();

  await openEditProfile();
  await pickRingAndSave("Bear");
  out.steps.editBigRingAfterBear = await bigRing();
  await closeOverlay();
  out.steps.drawerRingAfterBear = await drawerRing();
  await page.screenshot({ path: "screenshots/ring-4-bear.png" });

  // Restore the as-found state (Progress Pride, no preset face).
  await openEditProfile();
  await pickRingAndSave("Progress Pride");
  await closeOverlay();
  out.steps.drawerRingRestored = await drawerRing();

  out.errors = errors;
  console.log(JSON.stringify(out, null, 2));
} finally {
  await browser.close().catch(() => {});
  if (relay) await relay.close().catch(() => {});
  if (relayDir) await rm(relayDir, { recursive: true, force: true }).catch(() => {});
}
