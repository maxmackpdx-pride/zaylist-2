# 21st.dev harvest — You system (avatar menu / profile / settings)

Reference for the polish pass. Researched 2026-11-29 from 21st.dev component pages, search-indexed page content, and the 21st Terms of Service.

## Coverage — what could and couldn't be seen

- **Visible:** each component page's About text, the demo/usage code (props, item shapes, dependencies), publish dates, and the full Terms of Service.
- **Not visible:** the components' own source. Every page states "The component's own source comes with a free account" — internals below are reconstructed from usage code + descriptions, not read from source. Treat exact row heights/padding in the originals as unverified.
- Library listings (Ruixen UI, Cnippet) confirm component *names* exist (Account Menu, Edit Profile Sheet/Drawer/Dialog, Account Settings Fieldset); their individual pages were not fully fetchable, so those entries are name/structure-level only.
- Live previews are JS-rendered and did not come through text fetch. Nothing below invents visual detail beyond what the text states.

## Our laws every mapping is checked against

Tokens only (no raw hex) · new glass only for chrome · our icon pack (never lucide/phosphor/remix imports) · Barlow Condensed / Barlow / JetBrains Mono · targets ≥44px · list rows ≥52px · full-screen overlays carry their own title + close · a pop-up stays a pop-up, not a drawer.

---

## 1. User Menu — @kuratlielia (best single find)

Avatar-triggered account menu: **identity header, account links, inline theme + status switches, sign out — and it collapses into a bottom sheet on phones.** That last behavior is exactly our model: the avatar lives on top of the drawer, so on our phone-width surface the "menu" *is* the drawer's You list.

- **Structure (from usage):** `user={{ name, email, plan }}`, `showName` (name beside the trigger), `items[]` each `{ label, icon, keys?, onSelect }`, `onThemeChange(theme)`, `onSignOut()`. Deps: motion, lucide-react.
- **Map to ours:** item array → our You rows (Edit Profile, My Schedule, My Places, Notifications, Settings, Sign Out); identity header → our drawer-top identity block (glow avatar + name); inline switches → our Notifications/Calm rows can live inline in the list instead of a sub-page; `keys` shortcut hints → **drop** (no keyboard shortcuts on a phone surface).
- **Conflicts:** lucide icons → swap to our icon pack (structure only, icons are props, so this is free). Motion lib → use our house ease `cubic-bezier(.16,1,.3,1)` transitions instead of adding `motion`. Plan badge ("Pro") → only if a real plan field exists; never a decorative badge.

## 2. Profile Dropdown — Shadcn Studio dashboard dropdown 02 (@clevision)

Profile dropdown with avatar trigger, account links, logout. Built on @base-ui/react.

- **Structure (from usage):** `ProfileDropdown` with `defaultOpen`, `align`, and a `trigger` slot containing `Avatar` / `AvatarImage` / `AvatarFallback` (initials). The menu body itself wasn't in the usage code — internal grouping unverified.
- **Map to ours:** the Avatar trio maps 1:1 onto our avatar (photo → initials fallback → glyph fallback, same fallback ladder the top-bar helper already built). `align` → irrelevant in the drawer: the list is full-width in the sheet, no floating alignment.
- **Skip:** the floating-popover presentation itself. Our ruling: tapping the avatar switches the drawer sheet to the You list in place — no popover floating over the drawer. Take the avatar/fallback structure, not the popover.

## 3. Avatar components — several authors (@mahmoudilyan, @dixant, others)

Photo avatar with initials/icon fallback, optional presence dot, notification badge, and stacked AvatarGroup with overflow count.

- **Map to ours:** presence dot → only if a real presence state exists (e.g. ZayDark ACTION state); notification badge → our cyan count badge already does this job on the inbox, don't duplicate on the avatar. AvatarGroup → useful later for People/RSVP stacks on cards, not for the You menu.
- **Conflicts:** deps include @phosphor-icons/react and radix-ui variants — icon deps are a **skip** reason for copying code; the *pattern* (fallback ladder, dot, badge slots) is what transfers.

## 4. Dropdown (composable) — @boardui

Composable popover menu: `Dropdown / DropdownTrigger / DropdownPopover / DropdownGroup (label) / DropdownItem`, items carry icon + label + description, controlled `isOpen / onOpenChange`.

- **Map to ours:** the *grouped list with group labels* is the takeaway for a long You list (e.g. YOU / ACTIVITY / SETTINGS groups with small caps group headers). Item descriptions (second line per row) fit our ≥52px rows — label + one muted sub-line.
- **Conflicts:** react-aria-components + @remixicon/react deps — **skip the code**, keep the grouping pattern. Popover anchoring → skip, same as #2.

## 5. Menu (native Popover API) — @lazizbekravshanov

Dropdown action menu on the native Popover API: `Menu / MenuTrigger / MenuContent / MenuLabel / MenuSeparator / MenuItem`, full keyboard arrow + typeahead navigation, destructive item variant.

- **Map to ours:** the transferable bits are semantic, not visual: a distinct **destructive variant** (our Sign Out / any future delete row reads in token Red, separated by a divider at the list foot) and label/separator rhythm (group label → items → separator → next group).
- **Conflicts:** keyboard/typeahead machinery is desktop weight we don't need — **skip** beyond the destructive-variant + separator pattern.

## 6. Switch rows — @halaska-studio, @azabroflovski

Settings-row switches: label left, switch right; controlled `checked / onChange` (or `onCheckedChange`), `aria-switch` role, spring-eased thumb, disabled state. One is noted as MIT-licensed (ported from Oyna UI).

- **Map to ours:** this is our settings-row atom. Row = full ≥52px tappable row (the whole row toggles, not just the pill — target law), label in Barlow, switch track/thumb colored with tokens (on = the surface's accent token, off = muted neutral token), `role="switch"` + `aria-checked`. Spring easing → replace with house ease; a switch thumb is small enough that the difference is invisible, and one motion token stays law.
- **Conflicts:** none structural. Any copied code would bring Tailwind theme colors → re-token every value; pattern-first is safer.

## 7. Settings page shape — the consensus block pattern (shadcn Pro settings-01 and peers; not 21st-hosted, same ecosystem)

Account settings as a page header + tabbed sections (Profile / Security / Notifications), each section a stack of cards whose footers hold Save/Cancel; avatar upload row, switch rows per notification type, two-factor row with status badge, sessions list with revoke, danger-zone card at the foot.

- **Map to ours:** our full-screen destinations (Edit Profile, Settings, Notifications) follow this skeleton translated to one column: own title + close header, grouped sections, **danger/destructive group last**, sticky Save bar only when the form is dirty (several blocks converge on dirty-only save bars — worth taking). Tabs → **skip**: our model is list → full-screen destination, one level deep, not in-page tabs. Card stacks → our groups are glass panels, not shadcn cards; keep the grouping + footer-action rhythm, not the card chrome.
- **Avatar upload row** (preview + Upload button, initials until a photo exists) maps directly onto Edit Profile's top row.

## 8. Edit-profile-in-sheet family — Cnippet (names verified, internals not)

Cnippet's library lists **Edit Profile Dialog, Edit Profile Drawer, Edit Profile Sheet, Account Settings Fieldset, Account Menu** — i.e. the same form offered at three surface weights, plus a fieldset grouping for account settings.

- **Map to ours:** the useful idea is the *fieldset* grouping (labelled field groups inside one form) for Edit Profile: PHOTO / BASICS / LINKS style groups. The three-surface idea → **skip**: our law already decides the surface (full-screen overlay for Edit Profile); don't reopen dialog-vs-sheet per form.
- **Caveat:** only the library listing was visible; do not treat any internal structure for these as known.

## 9. Drawer / Sheet mechanics — shadcn drawer (vaul), @wensity Drawer, Sheet 01/02 (@shadcnspace)

Bottom sheet drawers with drag-to-dismiss, snap points, drag handle; side sheets with header / scrollable body / footer actions; a Blur Drawer variant (blurred tinted backdrop).

- **Map to ours:** mostly already ours — our drawer has detents (rest/full/peek), a handle, and a lip. Confirm against these: drag handle present, snap points = our detents, footer actions pinned while body scrolls (Edit Profile's Save bar). Blur backdrop → our surfaces sit on OLED black with glass; a blur backdrop behind the You list is unnecessary weight — **skip**.
- **21st's own mobile-nav guidance** (their blog, fetched): bottom-anchored overflow should be a dialog pattern (focus in, Escape closes, focus returns, page behind inert) with a *visible* trigger rather than edge-swipe (competes with browser back gesture); respect `env(safe-area-inset-bottom)` and `100dvh`. Both already match our build's direction — cheap confirmation, worth keeping the focus-return behavior in mind for the You list's open/close.

---

## Licensing / usage terms — factual summary

From the 21st Terms of Service (fetched in full, 21st.dev/terms):

- **§2:** All code, content, and materials on the Marketplace "are the sole and exclusive property of their respective authors and 21st Labs Inc." Users are granted access to view and use content *solely through the official 21st.dev platform* in accordance with the Terms. The Terms themselves contain **no blanket license grant** to copy component code.
- **§3:** Prohibited: redistributing/selling/licensing Marketplace content without authorization; republishing media assets or metadata without written permission; copying and redistributing components to other sites **without a clear, visible link back to the original component page**.
- **§3.1:** Publishers confirm they wrote the item or hold the rights; where an item builds on open-source work, the original licence must be kept and the author visibly credited — "MIT allows reuse; it does not allow republishing someone else's work as your own creation."
- **In practice (third-party reporting, consistent across sources):** the license is **per component, chosen by its author** — many components are MIT, some show no/unknown license. The platform code itself (github.com/serafimcloud/21st) is MIT, but that does not license hosted components. Installs run through the shadcn CLI (`npx shadcn@latest add "https://21st.dev/r/{author}/{slug}"`), which copies source into your project; component source on the site is behind a free account, and paid plans gate higher install/generation quotas.
- **Bottom line for us:** patterns and structures are free to learn from. Before *copying code* from any specific component: check that component's stated license (page or the author's upstream repo); if it's MIT, keep the notice and credit the author; if the license is unstated/unknown, default is all-rights-reserved — reimplement the pattern instead of copying. Our polish pass is pattern-first anyway (tokens, glass, icon pack, and fonts all get replaced), which keeps us clear of the redistribution clauses.

## Short list for the polish pass

1. User Menu (@kuratlielia) — structure of the You list: identity header, item array, inline switches, sign-out foot. Rebuilt in our drawer, our icons.
2. Grouped list + group labels (@boardui pattern) if the You list grows past one screen.
3. Switch row atom (@halaska-studio pattern) — whole-row toggle, token colors, aria-switch.
4. Settings skeleton (ecosystem consensus) — grouped sections, dirty-only sticky Save, destructive group last, avatar-upload row on Edit Profile.
5. Destructive row variant + separators (Menu pattern) for Sign Out.
6. Skips: floating popovers over the drawer, in-page settings tabs, lucide/phosphor/remix icon deps, `motion`/react-aria/vaul additions, shortcut-key hints, blur backdrops, decorative plan badges.
