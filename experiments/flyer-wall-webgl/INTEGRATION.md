# Flyer wall cloth integration

Components live in src/components/ui/cloth-works-gallery.tsx and src/components/ui/satin.tsx. The gallery now contains the supplied Three.js renderer, wrapping row, spring, membrane, fold shader, pointer capture and Index view. Satin contains the supplied WebGL2 Verlet membrane, stick constraints, pinch, sheen and settling. The pasted gallery shader strings needed escaped newlines to compile. Both demos are alongside the components with distinct filenames.

Demo B now mounts src/components/ui/flyer-wall-scroll.ts in the original three-column wall. Build it with npm run build:flyer-webgl; the checked-in entry is b/flyer-scroll.js. It combines the gallery membrane with Satin's fold shading and a restrained sheen. Native vertical scroll velocity and acceleration drive the motion; light pointer brushes remain, with no pointer capture or hold-to-gather. Stiffness eases from 100% at the top to 30% at the bottom. Displacement is limited to 3% of width in the sheet plane and 6% in depth, scaled by the local flexibility.

Original flyer markup, text, attachments, submit slots, hearts, load-more and detail links stay in place. A single shared WebGL canvas is pointer-transparent. html2canvas-pro captures visible rows into textures for moving paper; once a sheet settles the original DOM is shown again. Edited/resized rows refresh their textures. Reduced motion, unavailable WebGL or a failed capture leave the real wall visible. No provider is required. React, React DOM, TypeScript, three and @types/three were already installed; html2canvas-pro 2.6.6 is the added dependency.

The two standalone supplied components and their demos remain available in src/components/ui. The separate blank comparison view is retained in flyer-effects-experiment.tsx but is no longer mounted. The original wall backup remains in experiments/flyer-wall-blank/original-wall.html. Removing the flyer-scroll entry restores the untouched static wall with no animation.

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
