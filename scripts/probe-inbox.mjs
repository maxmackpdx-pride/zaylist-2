// Interaction verification for the inbox deep-link pass (Nov 29, 2026).
// Drives the local sandbox at 402x874 in the patched Chromium via
// scripts/relay-local.mjs (same launch as shoot.mjs) and clicks through
// every notification row, reporting where each one lands. NO screenshots.
// Usage: node scripts/probe-inbox.mjs [baseUrl]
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
  await page.waitForTimeout(1200);

  const clickRow = (title) =>
    page.evaluate((t) => {
      const r = [...document.querySelectorAll(".notif-row")].find((b) =>
        b.querySelector(".notif-title")?.textContent.trim() === t);
      r?.click();
      return !!r;
    }, title);

  // Normalize: home + notifications tab open.
  const openInbox = async () => {
    await page.click(".worldmark").catch(() => {});
    await page.waitForTimeout(700);
    await page.click(".drawer .drawer-inbox");
    await page.waitForTimeout(800);
  };

  // 0. Badge + rows as they first appear.
  const badgeBefore = await page.evaluate(() => document.querySelector(".inbox-badge")?.textContent ?? null);
  await page.click(".drawer .drawer-inbox");
  await page.waitForTimeout(800);
  const inboxOpen = await page.evaluate(() => ({
    badgeAfterOpen: document.querySelector(".inbox-badge")?.textContent ?? null,
    activeTab: document.querySelector(".drawer-hero h2")?.textContent.trim() ?? null,
    rows: [...document.querySelectorAll(".notif-row")].map((r) => ({
      title: r.querySelector(".notif-title")?.textContent.trim(),
      sub: r.querySelector(".notif-sub")?.textContent.trim(),
    })),
  }));

  // 1. Mizzed reply → Mizzed overlay opened at the Rooster Rock post.
  await clickRow("Mizzed reply");
  await page.waitForSelector(".mz-flip", { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(400);
  const mizzedLanding = await page.evaluate(() => ({
    overlayTitle: document.querySelector(".overlay .overlay-title")?.textContent ?? null,
    flipOpen: !!document.querySelector(".mz-flip"),
    flipBody: document.querySelector(".mz-flip-body")?.textContent.trim().slice(0, 80) ?? null,
    flipStamp: document.querySelector(".mz-flip .mz-stamp-big")?.textContent.trim() ?? null,
  }));
  await page.click(".overlay .overlay-close");
  await page.waitForTimeout(600);

  // 2. Ride offer → Ridez, the standing offer card; then Accept it.
  await openInbox();
  await clickRow("Ride offer");
  await page.waitForSelector('[data-offer-id="offer-alex"]', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(500);
  const rideLanding = await page.evaluate(() => {
    const card = document.querySelector('[data-offer-id="offer-alex"]');
    return {
      ridezPresent: !!document.querySelector(".rz"),
      offerText: card?.textContent.replace(/\s+/g, " ").trim().slice(0, 120) ?? null,
      offerRing: card ? getComputedStyle(card).boxShadow !== "none" : null,
    };
  });
  await page.evaluate(() => {
    const card = document.querySelector('[data-offer-id="offer-alex"]');
    const b = [...(card?.querySelectorAll("button") ?? [])].find((x) => x.textContent.trim() === "Accept");
    b?.click();
  });
  await page.waitForTimeout(500);
  const rideAfterAccept = await page.evaluate(() =>
    document.querySelector('[data-offer-id="offer-alex"]')?.textContent.replace(/\s+/g, " ").trim().slice(0, 140) ?? null);

  // 3. House chat → Hoüz with the Sunnyside listing opened full-drawer.
  await openInbox();
  await clickRow("House chat");
  await page.waitForSelector("[data-open-listing]", { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(500);
  const houseLanding = await page.evaluate(() => {
    const open = document.querySelector("[data-open-listing]");
    return {
      houzPresent: !!document.querySelector(".hz"),
      openListingId: open?.getAttribute("data-open-listing") ?? null,
      openTitle: open?.querySelector(".hz-title")?.textContent.trim() ?? null,
      drawerDetent: document.querySelector(".drawer")?.className ?? null,
    };
  });

  // 4. Gig reply → Placez on SERVICES AND SHOPS, the Zaylist gig ringed.
  await openInbox();
  await clickRow("Gig reply");
  await page.waitForSelector('[data-gig-id="5"]', { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(500);
  const gigLanding = await page.evaluate(() => {
    const row = document.querySelector('[data-gig-id="5"]');
    return {
      activeCat: document.querySelector(".wz-cat-chip.is-on")?.textContent.trim() ?? null,
      gigTitle: row?.querySelector(".wz-row-title")?.textContent.trim() ?? null,
      gigRing: row ? getComputedStyle(row).boxShadow !== "none" : null,
    };
  });

  console.log(JSON.stringify({ badgeBefore, inboxOpen, mizzedLanding, rideLanding, rideAfterAccept, houseLanding, gigLanding, errors }, null, 1));
} finally {
  await browser.close();
  if (relay) await relay.close();
  if (relayDir) await rm(relayDir, { recursive: true, force: true });
}
