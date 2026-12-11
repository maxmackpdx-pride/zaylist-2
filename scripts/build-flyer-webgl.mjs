import { build } from "esbuild";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
await build({
  stdin: {
    contents:
      'import {mountFlyerEffectsExperiment} from "./src/components/ui/flyer-effects-experiment";const wall=document.getElementById("flyerwall");if(wall)mountFlyerEffectsExperiment(wall);',
    resolveDir: root,
  },
  bundle: true,
  minify: true,
  format: "iife",
  jsx: "automatic",
  target: ["es2022"],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  outfile: root + "b/flyer-webgl.js",
  legalComments: "eof",
});
