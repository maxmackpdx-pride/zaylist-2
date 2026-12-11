# Flyer WebGL experiment

Components live in src/components/ui/cloth-works-gallery.tsx and src/components/ui/satin.tsx. The gallery now contains the supplied Three.js renderer, wrapping row, spring, membrane, fold shader, pointer capture and Index view. Satin contains the supplied WebGL2 Verlet membrane, stick constraints, pinch, sheen and settling. The pasted gallery shader strings needed escaped newlines to compile. Both demos are alongside the components with distinct filenames.

The Demo B entry is src/components/ui/flyer-effects-experiment.tsx. Build it with npm run build:flyer-webgl; the checked-in result is b/flyer-webgl.js. The two views mount one effect at a time. Blank sheet textures come from the existing flyers' colors, preserving the preceding experiment. No provider is required. React, React DOM, TypeScript, three and @types/three are installed. Satin has no additional package dependencies. The stock-image Satin demo uses a verified Unsplash image with CORS support. These components require no SVG icons, so no icon package is needed.

The complete original wall remains in experiments/flyer-wall-blank/original-wall.html. At runtime it is held in a template[data-webgl-wall-backup], with its nodes and listeners preserved. The preceding DOM adapter is archived in previous-dom-adapter.tsx. Remove the WebGL entry script and restore the previous blank bundle to return to the prior experiment.

## Paths and optional framework setup

React and TypeScript already work in this repository. Existing shared styles are src/tokens.css; world styles are src/worlds/worlds.css. Demo B also has its own CSS in b/. The reusable UI directory is src/components/ui: source-root /components/ui maps here, and @/components/ui resolves here through the new TypeScript and Vite aliases. Keeping this directory makes reusable components discoverable and matches the shadcn import convention; it does not require a second /components folder at the repository root.

This demo uses scoped CSS and does not currently run Tailwind or shadcn. If you want those utilities in the Vite app, follow the official existing-project setup:

1. Run npm install tailwindcss @tailwindcss/vite.
2. Add import tailwindcss from "@tailwindcss/vite" to vite.config.ts and add tailwindcss() to its plugins array beside react().
3. Create src/tailwind.css containing @import "tailwindcss"; and import that stylesheet from src/main.tsx. Review Tailwind's preflight against the existing tokens before enabling it globally.
4. Run npx shadcn@latest init and choose src/components/ui for the UI alias, @/lib/utils for utilities, and src/tailwind.css for the stylesheet. The @ alias is already configured.
5. Additional shadcn components can then be added with npx shadcn@latest add button.

Official references: https://ui.shadcn.com/docs/installation/vite and https://tailwindcss.com/docs/installation/using-vite.

For a new project, npm create vite@latest with the React + TypeScript template provides TypeScript; this existing repository needs no TypeScript setup.
