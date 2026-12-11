import { build } from "esbuild";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
await build({
  stdin: {
    contents:
      'import {mountClothWall} from "./src/components/ui/cloth-works-engine";import {blankFlyerExperiment} from "./src/components/ui/blank-flyer-experiment";const wall=document.getElementById("flyerwall");if(wall){blankFlyerExperiment(wall);mountClothWall(wall);}',
    resolveDir: root,
  },
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2022"],
  outfile: root + "b/cloth-works-blank.js",
  legalComments: "eof",
});
