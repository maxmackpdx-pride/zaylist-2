import { build } from "esbuild";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
await build({
  stdin: {
    contents:
      'import {mountClothWall} from "./src/components/ui/cloth-works-engine";const wall=document.getElementById("flyerwall");if(wall)mountClothWall(wall);',
    resolveDir: root,
  },
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2022"],
  outfile: root + "b/cloth-works.js",
  legalComments: "eof",
});
