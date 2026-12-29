# 2.0 Admin and Directory Parity Plan

Tucker's directive, Dec 29, 2026: "Do whatever needs to be done, but everything from 1.0 needs to be gone, and all of this process needs to be able to be done from 2.0."

Scope: the whole directory process, end to end from 2.0. Sequence rule (standing): nothing from 1.0 is deleted until its 2.0 replacement is live-verified, and removal needs Tucker's separate go. Push stop applies per push; clobber check before any push; shipping state reported the same day it changes.

## What 2.0 already has (checked Dec 29, 2026)

- AdminDesk (src/admin/AdminDesk.tsx): Overview counts (events, places, destinations, gigs, housing, sellz), sandbox activity numbers, content by world.
- PlaceReviewDesk ("Venue requests") in the AdminDesk: pending ownership claims and new place submissions, record detail, possible matches, review note, approve/decline. Backed by server/placeClaims.js (/api/place-actions/review, /review/:request, /add, /:id/claim, /:id/edit, /:id/follow, /matches, /mine).
- User-side place claim, edit, follow actions and an AddPlace flow (src/components/PlaceClaimActions.tsx).
- Moderation queue (sandbox rows, remove only), ReportQueue, AccountReviewDesk, PropertyManagerDesk.

## What a full-parity build requires

1. Directory as live data in 2.0, not snapshot: a directory store and API in the 2.0 server holding the full live directory (161 records on 1.0 at Dec 29, 2026), with migration/import from 1.0 and the registry adds (the four Dec 28 bookshops first).
2. Full Directory management in the AdminDesk: searchable list of every record, edit, owner assignment (link a record to a member/owner), logo slot management.
3. Logo requests: submission route for owners, a queue in the desk, approve/decline with the finished logo landing in the record's existing slot.
4. Venue claims and new venue review at parity: already partly built (PlaceReviewDesk); extend to logo requests and to claim/release assignment between reviewers.
5. Review Desk parity: one needs-attention queue across kinds (events/claims, promoters, venue claims, new venues, moderation, missed connections, GIFTZ), claim/release per item, approve/reject per kind, plus an activity log of decisions.
6. Overview parity: real counts from the live store, including the rolling 90-day sign-up count (currently null in the sandbox).
7. Live deployment wiring: the desk must run on the live deployment. (Superseded Dec 29, 2026: Demo B is retired, "We are live now. It goes there." Demo B was already removed from GitHub Pages on Dec 22, 2026, commit d4edbad3 "Retire Demo B from GitHub Pages" on gh-pages, and the /b/ URL was verified 404 on Dec 29, 2026. Remnants still in the repo: the b-src source folder, vite.demo-b.config.ts, and the codex/demo-b-* and codex/needz-demo-b* branches, which are Codex work and are not deleted without Tucker's explicit go.)
8. Auth: platform-owner gating equivalent to 1.0's role-filtered admin (2.0 currently relies on server and wallet owner checks in the sandbox).

## 1.0 removal checklist (each item only after its 2.0 replacement is live-verified, and only on Tucker's separate go)

- 1.0 admin Venue Claims & logos tab (claims queue, new venue submissions, logo requests)
- 1.0 Full Directory list and owner assignment in the admin
- 1.0 Review Desk (Overview, needs-attention queue, activity log)
- 1.0 public Add a Place submission route, once the 2.0 submission route is live-verified and receiving real submissions
- The rest of the 1.0 admin and site surfaces follow the existing 1.0 removal review (NOT PASS, zero of 1,540 cleared at last review); this plan covers the directory and admin slice only.

## Blocked item

- The four Dec 28 bookshop directory submissions on 1.0 are paused on the saved zaylist.com member login being rejected by the Add a Place drawer sign-in ("Invalid credentials"); a corrected-login card was sent to Tucker Dec 29, 2026 in the QSearch side chat.

Made-by: Muse
