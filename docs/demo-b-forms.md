# Demo B forms

The React and TypeScript app uses the existing @ alias for src. Shared shadcn components live in `src/components/ui` so registry imports and custom forms use one implementation. The app theme lives in `src/tokens.css`. Tailwind utilities for the left drawer are scoped to `.fc-form` in `src/forms.css`. Demo B loads the compiled CSS and JavaScript directly.

## Rebuild

```sh
npm ci
npm run build:forms
npx tsc --noEmit
node --test tests/*.test.mjs
```

Commit the rebuilt b/outing-fields.css and b/glitz-listing.js with the source. The existing components.json already configures shadcn. On an unconfigured Vite checkout, install TypeScript, React types and Tailwind with `npm install -D typescript @types/react @types/react-dom tailwindcss @tailwindcss/cli`, configure the @ alias, then run `npx shadcn@latest init` and `npx shadcn@latest add button card input label select tabs avatar badge`. Keep the checked-in custom components when updating.

## Integration

The adapted input-modal.tsx uses the existing HTML form as the source of truth. mountOuting moves fields into three mounted panels. Radix controls tab focus, React tracks the active panel, and the drawer owns dismissal and submission. There is no external provider or remote image dependency. Guest tracking is manual and local to the demo session. Sharing opens a system prompt or copies the invitation. Converting a plan replaces it with a public outing and keeps the local guest tracker private.
