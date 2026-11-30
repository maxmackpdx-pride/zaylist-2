// Follow-up probe: the states shoot-dock.mjs run 1 mis-navigated —
// true Outzide, event open at the full detent, and the apps-height
// settle after a keyboard step. Results are written to a JSON file so
// nothing is lost if the shell is cut.
// Usage: node scripts/shoot-dock2.mjs [baseUrl] [outDir]
import { loadBrowserAuditRuntime } from "/opt/muse/assets/artifacts/scripts/browser_audit_runtime.mjs";
import { parseProxyConfig, startLocalRelay } from "./relay-local.mjs";
import { mkdirSync, writeFileSync } from "node:fs";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const base = process.argv[2] || "http://127.0.0.1:4173";
const outDir = process.argv[3] || "/home/hatch/workspace/new-zaylist-build/screenshots/dock";
mkdirSync(outDir, { recursive: true });

const { audit, playwright, executablePath } = await loadBrowserAuditRuntime();
let relay = null, proxyServer = null;
const pc = parseProxyConfig();
if (pc && pc.username && pc.token) {
  const relayDir = await mkdtemp(join(tmpdir(), "hatch-probe-relay-"));
  relay = await startLocalRelay(pc.server, pc.username, pc.token, relayDir);
  proxyServer = relay.server;
}
const browser = await playwright.chromium.launch(audit.buildLaunchOptions(executablePath, proxyServer, null, pc?.username ?? null));
const report = { steps: [], errors: [] };
const flush = () => writeFileSync(join(outDir, "dock2-report.json"), JSON.stringify(report, null, 2));

try {
  const ctx = await browser.newContext({
    viewport: { width: 402, height: 874 },
    deviceScaleFactor: 2,
    isMobile: true, hasTouch: true,
    ignoreHTTPSErrors: true,
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(15000);
  page.on("pageerror", (e) => report.errors.push(`pageerror: ${e.message}`.slice(0, 220)));
  page.on("console", (m) => { if (m.type() === "error") report.errors.push(`console: ${m.text()}`.slice(0, 220)); });

  const shot = async (name) => { await page.screenshot({ path: join(outDir, name) }); report.steps.push(`shot ${name}`); flush(); };
  const step = async (name, fn) => {
    try { await fn(); report.steps.push(`OK ${name}`); }
    catch (e) { report.steps.push(`FAIL ${name}: ${String(e).slice(0, 200)}`); }
    flush();
  };
  const dockState = async (label) => {
    const s = await page.evaluate(() => {
      const dock = document.querySelector(".mdock");
      const r = dock?.getBoundingClientRect();
      return {
        detent: dock?.getAttribute("data-detent"),
        optics: dock?.getAttribute("data-optics") || null,
        height: r ? Math.round(r.height) : null,
        lensRenderer: document.querySelector(".mdock-optics")?.getAttribute("data-renderer") || null,
        tab: document.querySelector(".drawer-hero h2")?.textContent ?? null,
      };
    });
    report.steps.push(`${label}: ${JSON.stringify(s)}`);
    flush();
    return s;
  };

  await page.goto(base + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForTimeout(4000);

  await step("keyboard settle: rest -> apps height settles at 142", async () => {
    await page.locator(".mdock-handle").click();
    await page.waitForTimeout(800);
    await page.locator(".mdock-handle").focus();
    await page.keyboard.press("ArrowDown");
    await page.waitForTimeout(1200);
    const s = await dockState("settled apps");
    if (s.detent !== "apps" || s.height !== 142) throw new Error(`detent=${s.detent} height=${s.height}`);
  });

  await step("world slider -> placez", async () => {
    await page.getByRole("slider", { name: "Choose a world" }).press("Home");
    await page.waitForTimeout(3500);
    await dockState("placez");
  });

  await step("rail placez -> outzide (2 rights)", async () => {
    const slider = page.getByRole("slider", { name: /choose a world/i });
    await slider.focus();
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(250);
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(2500);
    const label = await page.evaluate(() => document.querySelector(".wz-title, .oz-title")?.textContent ?? document.title);
    report.steps.push(`outzide check: ${label}`);
  });
  await shot("e01-outzide.png");

  await step("rail outzide -> placez, open event -> full", async () => {
    const slider = page.getByRole("slider", { name: /choose a world/i });
    await slider.focus();
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(250);
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(1800);
    await page.locator(".wz-event-head").first().click();
    await page.waitForTimeout(1500);
    const s = await dockState("event open");
    if (s.detent !== "full") throw new Error(`expected full, got ${s.detent}`);
    if (s.height !== 772) throw new Error(`expected height 772, got ${s.height}`);
  });
  await shot("e02-event-full.png");

  await step("close event -> rest 460", async () => {
    await page.getByRole("button", { name: /close event/i }).click();
    await page.waitForTimeout(1000);
    const s = await dockState("event closed");
    if (s.detent !== "rest" || s.height !== 460) throw new Error(`detent=${s.detent} height=${s.height}`);
  });
} finally {
  flush();
  console.log(JSON.stringify(report, null, 2));
  await browser.close().catch(() => {});
}
