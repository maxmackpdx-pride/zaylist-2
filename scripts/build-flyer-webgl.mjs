import { build } from "esbuild";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
await build({
  stdin: {
    contents:
      'import {mountScrollFlyerWall} from "./src/components/ui/flyer-wall-scroll";const wall=document.getElementById("flyerwall");if(wall)mountScrollFlyerWall(wall);',
    resolveDir: root,
  },
  bundle: true,
  minify: true,
  format: "iife",
  jsx: "automatic",
  target: ["es2022"],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  outfile: root + "b/flyer-fabric.js",
  legalComments: "eof",
});
