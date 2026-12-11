// Build the static PREVIEW export for GitHub Pages.
//   node scripts/build-preview.mjs
// Steps: bake API JSON from the running sandbox server -> vite build with
// VITE_PREVIEW=1 and the Pages base path -> copy baked JSON into
// preview-dist/data -> .nojekyll + 404.html. Output: preview-dist/.
// The base path lives in exactly one place: PREVIEW_BASE below, passed to
// vite.config.ts via the environment. Change it here if the repo name differs.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, "..");
const outDir = path.join(root, "preview-dist");
const PREVIEW_BASE = process.env.PREVIEW_BASE || "/zaylist-2/";

const run = (cmd, args, env = {}) =>
  execFileSync(cmd, args, { cwd: root, stdio: "inherit", env: { ...process.env, ...env } });

// Use the committed public catalogue and demo seeds. A preview build never reads a running member store.

run("npm", ["run", "build:needz"]);

// 2. Build. --outDir on the CLI overrides vite.config's dist; emptyOutDir
//    wipes any previous preview export.
run(path.join(root, "node_modules", ".bin", "vite"),
  ["build", "--outDir", "preview-dist", "--emptyOutDir"],
  { VITE_PREVIEW: "1", PREVIEW_BASE });

// 2b. Base guard: the export MUST reference its assets under
// PREVIEW_BASE. A build that ran without the env (plain `vite build`)
// ships base "/" and every asset 404s on Pages — a white screen that
// local dist-serving probes mask. Fail loudly instead (Dec 1, 2026:
// the ce1481ad republish shipped base "/" and blanked the live demo).
{
  const html = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
  if (!html.includes(`src="${PREVIEW_BASE}assets/`) || !html.includes(`href="${PREVIEW_BASE}assets/`)) {
    throw new Error(`build-preview: index.html does not reference ${PREVIEW_BASE}assets/ — wrong base, refusing to ship`);
  }
}

// 3. Baked JSON -> preview-dist/data (public/ assets already copied by vite).
fs.mkdirSync(path.join(outDir, "data"), { recursive: true });
for (const f of fs.readdirSync(path.join(root, "preview-data"))) {
  fs.copyFileSync(path.join(root, "preview-data", f), path.join(outDir, "data", f));
}

// 4. Pages plumbing: .nojekyll (skip Jekyll) and a 404.html copy of the app
//    shell (the app has no URL routing — this is belt-and-braces so any
//    stray path still lands on the app instead of the Pages 404 page).
fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
fs.copyFileSync(path.join(outDir, "index.html"), path.join(outDir, "404.html"));

console.log(`Preview ready at ${outDir} (base ${PREVIEW_BASE})`);
