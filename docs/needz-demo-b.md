# Needz recovery for Demo B

December 11, 2026. Source: Tucker's Needz conversation and selected option 1, followed by his instruction to adapt it to Demo B and approval to implement the proposed restoration.

## Recovered decisions

- Start with “What do you need?” and “Choose a starting point.” Six wide, divided choices: Housing & shelter; Food & groceries; Health & care; Work & money; Find your people; I’m not sure. No motivational hero, two-mode chooser or plan builder.
- Needz content uses red. Directory resources use their category's token color. Existing Demo B wheel, map, header and drawer remain intact.
- Food stands alone. It expands below the choices into its own section, with a way back. Search by ZIP for pantries, meals, produce and SNAP spending locations. Benefits links cover Oregon SNAP, Double Up Food Bucks and Washington Basic Food.
- Food results are compact rows, not full directory cards. Show the provider's name, address, hours, service notes, phone and website when available. Otherwise link explicitly to its Food Finder listing. Show “Online options” only when the source supplies an ordering URL, without promising stock, delivery or an available appointment.
- Emotional-support details stay closed until selected. The existing shortcut for explicit urgent searches remains. Trevor and 988 are visible when support expands; additional lines remain under More options.
- A discreet “Are you safe?” entry lives among results, with call/text 911 options and local availability guidance. Expanding the entry does not place a call or send a text.
- Oregon is the default, with Vancouver included in Portland metro coverage. Provider records and nested programs/locations remain sourced from the existing catalogue.
- Directory cards use the available width, a larger logo field and a shorter text area.

## Integration

The repository contains both the React app and the separately bundled Demo B at `public/b/index.html`. Demo B previously derived Needz from a short business list. Its editable bundled template now mounts a `needz-demo` custom element, containing the shared React 19 Needz directory in a shadow root. This keeps the wheel and other rooms unchanged.

`npm run build:needz` builds the React module into `public/needz-embed` and patches the bundled template idempotently. The main build and preview export regenerate it. `scripts/integrate-needz-b.mjs` changes only the Needz insertion, view flag and module import in the decoded template, preserving bundled assets.

The Express build mounts `/api/food-resources`. It reads Oregon Food Bank's public, undocumented endpoint, validates query inputs, normalizes text and HTTP(S) links, slices detailed pages and applies category filtering. A bounded cache refreshes after 30 minutes; on an upstream failure, saved results can be returned for up to 24 hours with their original refresh time and a stale label. Requests time out after 10 seconds and the route limits repeated searches. No source HTML is rendered. No API key is required.

Static GitHub Pages has no Express API. ZIP search there shows an explicit fallback to Oregon Food Bank, with benefits links still usable. Publishing this branch does not deploy a live Food Finder proxy. The upstream endpoint can change.

## Verification

- `npm run build:needz`: passed.
- Scoped TypeScript check of the Needz directory, Food component and embed entry: passed.
- `node --test test/food-resources.test.mjs`: four meaningful tests passed, covering normalization, safe links, pagination, cache/deduplication, SNAP routing, stale expiry, validation and source fallback.
- Live upstream probes: groceries and SNAP returned results for 97215 and 98660.
- Local Chromium / Playwright, actual Demo B at 402 by 874: starting choices; Food below the choices; ZIP searches; SNAP switching; Vancouver results; back navigation; support closed by default and expanded on selection; Trevor present; provider details; urgent-query shortcut; failed-search retry and source fallback. No page errors. No content overflow at 375, 402, 480 and 960 pixel viewport widths.
- The cloud browser could not connect to the workspace-local server. Local Playwright was used for the browser check instead.
- Full-repository typecheck/build remain blocked by pre-existing main-branch shell errors, including missing InboxStatus, NotificationList and useOpenEventCard exports. These files were not changed by this work. This branch is for review, not a claim that the complete app is release-ready.

## Visual comparison

The approved “Choose your starting point.png” concept and the latest local browser captures were inspected directly. The original concept is 850 by 1850; comparison uses Demo B's native 402 by 874 phone viewport, with additional responsive checks.

| Point | Concept | Adaptation checked |
| --- | --- | --- |
| Copy | Short question and starting instruction | Preserved; Food split out by Tucker's later instruction |
| Layout | One divided list with wide rows | Restored from the newer two-column choices |
| Type | Condensed display labels, readable body text | Existing Barlow Condensed and Barlow used |
| Color | Red page accents, category-colored icons | Red content accents and category tokens; existing green wheel retained |
| Icon treatment | Outline need icons and chevrons | Outline icons, heart for talk, question mark for unsure, chevrons restored |
| Resources | Logo-led wide cards | One-column cards, taller logo field, compact text, source details retained |
| Container | Old full-page shell | Intentionally adapted to the existing Demo B map and drawer |
| Support state | Concept showed support below choices | Tucker's later conditional-visibility instruction takes precedence |

Visible copy differences are intentional: separate Food choice, Oregon + Vancouver region label, existing catalogue search/count, and Demo B's current shell. No new navigation mode or plan-building workflow was added. The result was checked against the approved direction as adapted to Demo B, rather than treating the old production chrome as a replacement for Demo B.
