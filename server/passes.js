// Sandbox adaptation of the production Zay'list guest-list, scan and drink lifecycle.
// Only public event metadata crosses from the snapshot. Identity, authority, spots,
// tokens, drinks and scan receipts are created in this database.
import { randomBytes } from "node:crypto";
import { mountEventPush } from "./eventPush.js";
import { mountPartyOperations } from "./partyOperations.js";
import { contactInviteStore } from "./passInvites.js";
import { addNotice } from "./inbox.js";
import { appleGuestPass, googleGuestPass, guestPassPdf, walletAvailability } from "./guestPass.js";
import { publicEvent } from "./snapshot.js";
import { parsePacificDateTime } from "../src/shared/pacificTime.js";

const live = "('pending','accepted','redeemed')";
const num = (value) => Number.isSafeInteger(value) && value >= 0 && value <= 100000;
const unavailable = (res) => res.status(404).json({ error: "This guest list is unavailable." });
const fail = (message, status = 409) => {
  throw Object.assign(new Error(message), { status });
};
const token = () => randomBytes(24).toString("base64url");
function compName(value) {
  const result = typeof value === "string" ? value.trim() : "";
  if (!result || Array.from(result).length > 80 || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(result))
    fail("Enter a name between 1 and 80 characters on one line.", 400);
  return result;
}
export function countPasses(db, id, snap) {
  const counts = db
    .prepare(`SELECT event,count(*) AS n FROM pass_spots WHERE member=? AND state IN ${live} GROUP BY event`)
    .all(id);
  const visible = snap.prepare(`SELECT 1 FROM events WHERE id=? AND ${publicEvent}`);
  return counts.reduce((total, row) => total + (visible.get(row.event) ? row.n : 0), 0);
}

export function mountPasses(app, db, snap) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS pass_lists(event INTEGER PRIMARY KEY, owner INTEGER NOT NULL REFERENCES accounts(id), capacity INTEGER NOT NULL CHECK(capacity>=0), general TEXT NOT NULL DEFAULT '', talent TEXT NOT NULL DEFAULT '');
    CREATE TABLE IF NOT EXISTS pass_team(event INTEGER NOT NULL REFERENCES pass_lists(event), member INTEGER NOT NULL REFERENCES accounts(id), role TEXT NOT NULL CHECK(role IN ('full','promoter','staff','talent')), allowance INTEGER NOT NULL CHECK(allowance>=0), drinks INTEGER NOT NULL, PRIMARY KEY(event,member));
    CREATE TABLE IF NOT EXISTS pass_spots(id INTEGER PRIMARY KEY, event INTEGER NOT NULL REFERENCES pass_lists(event), member INTEGER NOT NULL REFERENCES accounts(id), authority INTEGER NOT NULL REFERENCES accounts(id), state TEXT NOT NULL CHECK(state IN ('pending','accepted','redeemed','declined','gifted','removed','expired')), prior INTEGER REFERENCES pass_spots(id), token TEXT UNIQUE, drink_total INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    CREATE UNIQUE INDEX IF NOT EXISTS pass_one_spot ON pass_spots(event, member) WHERE state IN ('pending','accepted','redeemed');
    CREATE INDEX IF NOT EXISTS pass_holder ON pass_spots(member,id);
    CREATE TABLE IF NOT EXISTS pass_receipts(id INTEGER PRIMARY KEY, spot INTEGER NOT NULL REFERENCES pass_spots(id), actor INTEGER NOT NULL REFERENCES accounts(id), kind TEXT NOT NULL CHECK(kind IN ('entry','drink')), request_id TEXT, at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);
    CREATE UNIQUE INDEX IF NOT EXISTS pass_one_admission ON pass_receipts(spot) WHERE kind='entry';
    CREATE UNIQUE INDEX IF NOT EXISTS pass_drink_request ON pass_receipts(actor,request_id) WHERE request_id IS NOT NULL;
    CREATE TABLE IF NOT EXISTS pass_draws(id INTEGER PRIMARY KEY,event INTEGER NOT NULL REFERENCES pass_lists(event),actor INTEGER NOT NULL REFERENCES accounts(id),eligible INTEGER NOT NULL,awarded INTEGER NOT NULL,at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,request_id TEXT NOT NULL,UNIQUE(actor,request_id));
    CREATE TABLE IF NOT EXISTS pass_draw_schedule(event INTEGER PRIMARY KEY REFERENCES pass_lists(event),days_before INTEGER NOT NULL,daily_limit INTEGER,actor INTEGER NOT NULL REFERENCES accounts(id));
    CREATE TABLE IF NOT EXISTS pass_draw_slots(event INTEGER NOT NULL REFERENCES pass_lists(event),slot TEXT NOT NULL,PRIMARY KEY(event,slot));
    CREATE TABLE IF NOT EXISTS pass_chat(id INTEGER PRIMARY KEY,event INTEGER NOT NULL REFERENCES pass_lists(event),actor INTEGER NOT NULL REFERENCES accounts(id),body TEXT NOT NULL,at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,request_id TEXT NOT NULL,UNIQUE(actor,request_id));
  `);
  const contactInvites = contactInviteStore(db);
  // Older scans stored admission and drink receipts, but read-only inspections
  // left no record. Preserve every lock that can be recovered from that data.
  db.transaction(() => {
    const columns = db.prepare("PRAGMA table_info(pass_spots)").all().map(c => c.name);
    if (!columns.includes("guest_name")) {
      db.exec(`ALTER TABLE pass_spots ADD COLUMN guest_name TEXT;
        UPDATE pass_spots SET guest_name=(
          SELECT coalesce(nullif(display_name,''),handle) FROM account_profiles WHERE id=pass_spots.member
        );`);
    }
    if (!columns.includes("first_scanned_at")) {
      db.exec(`ALTER TABLE pass_spots ADD COLUMN first_scanned_at TEXT;
        UPDATE pass_spots SET first_scanned_at=coalesce(
          (SELECT min(at) FROM pass_receipts WHERE spot=pass_spots.id), created_at
        ) WHERE state='redeemed' OR EXISTS (SELECT 1 FROM pass_receipts WHERE spot=pass_spots.id);`);
    }
  }).immediate();
  app.use("/api/passes", (req, res, next) => {
    res.set("Cache-Control", "private, no-store");
    if (!req.account) return res.status(401).json({ error: "Sign in to open your guest passes." });
    next();
  });
  const eventQuery = snap.prepare(
    "SELECT id,title,venue_name AS venue,date_start AS dateStart,date_end AS dateEnd,ticket_url AS ticket,admission FROM events WHERE id=? AND status='LIVE' AND is_public=1 AND coalesce(is_private,0)=0",
  );
  const event = (id) => eventQuery.get(id);
  const ended = (e) => {
    const end = parsePacificDateTime(e?.dateEnd || e?.dateStart);
    return end == null || end < Date.now();
  };
  const member = (handle) =>
    db.prepare("SELECT id FROM account_profiles WHERE handle=? COLLATE NOCASE").get(
      String(handle ?? "")
        .trim()
        .replace(/^@/, ""),
    )?.id;
  const name = (id) =>
    db.prepare("SELECT coalesce(nullif(display_name,''), handle) n FROM account_profiles WHERE id=?").get(id)
      ?.n;
  const holderName = spot => spot.guest_name ?? name(spot.member);
  const access = (id, user) => {
    const list = db.prepare("SELECT * FROM pass_lists WHERE event=?").get(id);
    if (!list) return null;
    const row = db.prepare("SELECT * FROM pass_team WHERE event=? AND member=?").get(id, user);
    const role = list.owner === user ? "owner" : row?.role;
    if (!role) return null;
    const allocate = role === "owner" || role === "full";
    return {
      role,
      allocate,
      edit: allocate || role === "promoter",
      grantDrinks: allocate || !!row?.drinks,
      allowance: row?.allowance ?? 0,
    };
  };
  const used = (spot, kind) =>
    db.prepare("SELECT count(*) n FROM pass_receipts WHERE spot=? AND kind=?").get(spot, kind).n;
  const key = (value) => typeof value === "string" && /^[a-zA-Z0-9-]{16,64}$/.test(value);
  const mutation = (path, fn) =>
    app.post("/api/passes" + path, (req, res, next) => {
      try {
        res.json(db.transaction(() => fn(req)).immediate());
      } catch (error) {
        if (error.status) res.status(error.status).json({ error: error.message });
        else next(error);
      }
    });
  const issue = (eventId, recipient, authority, previous = null, drinks = 0, guestName = null) => {
    if (!recipient) fail("Member unavailable. Check their handle.", 404);
    if (
      db
        .prepare(`SELECT 1 FROM pass_spots WHERE event=? AND member=? AND state IN ${live}`)
        .get(eventId, recipient)
    )
      fail("This person already has a spot.");
    const spotId = Number(
      db
        .prepare(
          "INSERT INTO pass_spots(event,member,authority,state,prior,drink_total,guest_name) VALUES(?,?,?,'pending',?,?,?)",
        )
        .run(eventId, recipient, authority, previous, drinks, guestName ?? name(recipient)).lastInsertRowid,
    );
    addNotice(
      db,
      recipient,
      "pass",
      spotId,
      "Guest spot for " + event(eventId).title,
      "Accept, decline or gift your spot.",
    );
    return spotId;
  };
  const team = (req) => {
    const id = Number(req.params.id),
      e = event(id),
      rights = access(id, req.account.id);
    if (!e || !rights) fail("This guest list is unavailable.", 404);
    return { id, rights, e };
  };
  const active = (e) => {
    if (ended(e)) fail("This event has ended.");
  };
  const roomLeft = (id) =>
    db
      .prepare(
        `SELECT capacity-(SELECT count(*) FROM pass_spots WHERE event=? AND state IN ${live}) n FROM pass_lists WHERE event=?`,
      )
      .get(id, id).n - contactInvites.pending(id);
  mountEventPush(app,db,{team,active,mutation,fail,key});
  mountPartyOperations(app, db, {team, mutation, active, ended, roomLeft, fail, key});
  function drawSpots(id, actor, count, requestId, skipEmpty = false) {
    const past = db
      .prepare("SELECT event,eligible,awarded FROM pass_draws WHERE actor=? AND request_id=?")
      .get(actor, requestId);
    if (past) {
      if (past.event !== id) fail("This draw request has already been used.");
      return past;
    }
    const candidates = db
      .prepare(
        `SELECT r.account_id AS id FROM rsvps r JOIN accounts a ON a.id=r.account_id WHERE r.event_id=? AND NOT EXISTS(SELECT 1 FROM pass_spots s WHERE s.event=r.event_id AND s.member=r.account_id AND s.state IN ('pending','accepted','redeemed','declined')) ORDER BY random()`,
      )
      .all(id);
    const winners = candidates.slice(0, Math.min(count, roomLeft(id)));
    if (!winners.length && skipEmpty) return { eligible: candidates.length, awarded: 0 };
    for (const w of winners) issue(id, w.id, actor);
    db.prepare("INSERT INTO pass_draws(event,actor,eligible,awarded,request_id) VALUES(?,?,?,?,?)").run(
      id,
      actor,
      candidates.length,
      winners.length,
      requestId,
    );
    return { eligible: candidates.length, awarded: winners.length };
  }
  const day = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  // Each due slot is claimed in the same transaction as the draw and its
  // invitations. A zero-eligible slot stays available when the next RSVP lands.
  function dueDraws(now = Date.now()) {
    const today = day.format(now);
    for (const plan of db.prepare("SELECT * FROM pass_draw_schedule").all()) {
      const id = plan.event,
        e = event(id),
        start = parsePacificDateTime(e?.dateStart);
      if (
        !e?.ticket ||
        e.admission === "FREE" ||
        start == null ||
        start <= now ||
        access(id, plan.actor)?.role !== "owner"
      )
        continue;
      if ((Date.parse(day.format(start)) - Date.parse(today)) / 86400000 > plan.days_before) continue;
      db.transaction(() => {
        const slot = plan.daily_limit ? today : "once";
        if (db.prepare("SELECT 1 FROM pass_draw_slots WHERE event=? AND slot=?").get(id, slot)) return;
        const remaining = roomLeft(id);
        if (remaining <= 0) return;
        const result = drawSpots(
          id,
          plan.actor,
          plan.daily_limit ?? remaining,
          "schedule-" + id + "-" + slot,
          true,
        );
        if (result.awarded) db.prepare("INSERT INTO pass_draw_slots(event,slot) VALUES(?,?)").run(id, slot);
      }).immediate();
    }
  }
  const scheduler = setInterval(() => {
    try {
      dueDraws();
      void contactInvites
        .deliver((id) => {
          const e = event(id);
          return !!e && !ended(e);
        })
        .catch(() => console.error("Guest invitation delivery will retry."));
    } catch {
      console.error("Guest-list draw will retry.");
    }
  }, 60000);
  scheduler.unref();
  mutation("/team/:id/schedule", (req) => {
    const { id, rights, e } = team(req);
    active(e);
    if (rights.role !== "owner" || !e.ticket || e.admission === "FREE")
      fail("Draw unavailable for this event.", 403);
    const { days, daily } = req.body;
    if (days === null) {
      db.prepare("DELETE FROM pass_draw_schedule WHERE event=?").run(id);
      return { ok: true };
    }
    if (!num(days) || (daily !== null && (!num(daily) || daily === 0)))
      fail("Choose a draw window and an optional positive daily limit.", 400);
    db.prepare(
      "INSERT INTO pass_draw_schedule(event,days_before,daily_limit,actor) VALUES(?,?,?,?) ON CONFLICT(event) DO UPDATE SET days_before=excluded.days_before,daily_limit=excluded.daily_limit,actor=excluded.actor",
    ).run(id, days, daily, req.account.id);
    dueDraws();
    return { ok: true };
  });
  const personal = (req) => {
    const s = db
      .prepare("SELECT * FROM pass_spots WHERE id=? AND member=?")
      .get(req.params.spot, req.account.id);
    if (!s || !event(s.event)) fail("This guest spot is unavailable.", 404);
    return s;
  };
  const passView = (s) => {
    const e = event(s.event);
    if (!e) return null;
    const past = ended(e);
    const onList = ["accepted", "redeemed"].includes(s.state);
    const list = db.prepare("SELECT general,talent FROM pass_lists WHERE event=?").get(s.event);
    return {
      id: s.id,
      event: e.id,
      title: e.title,
      holder: holderName(s),
      canGift: !past && !s.first_scanned_at && ["pending", "accepted"].includes(s.state),
      venue: e.venue,
      dateStart: e.dateStart,
      ended: past,
      state: s.state,
      token: onList && !past ? s.token : null,
      drinks: s.drink_total - used(s.id, "drink"),
      message: onList ? list.general : "",
      talentMessage: onList && access(s.event, s.member)?.role === "talent" ? list.talent : "",
    };
  };
  app.get("/api/passes", (req, res) => {
    const user = req.account;
    const spots = db
      .prepare("SELECT * FROM pass_spots WHERE member=? ORDER BY id DESC")
      .all(user.id)
      .map(passView)
      .filter(Boolean);
    const teams = db
      .prepare("SELECT event FROM pass_lists WHERE owner=? UNION SELECT event FROM pass_team WHERE member=?")
      .all(user.id, user.id)
      .map((s) => event(s.event))
      .filter(Boolean);
    res.json({
      spots,
      teams,
      canConfigure: user.role === "owner" || !!app.locals.hostedEvents?.(user.id).length,
      canAdmin: user.role === "owner",
      deskEvents: teams.filter(e=>access(e.id,user.id)?.allocate).map(e=>e.id),
      canDesk: user.role === "owner" || user.role === "full" || teams.some(e=>access(e.id,user.id)?.role==="full"),
      wallet: walletAvailability(),
    });
  });
  app.get("/api/passes/events/:id/mine", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || !event(id)) return res.json({spot:null});
    const spot = db.prepare(`SELECT id, state FROM pass_spots WHERE member=? AND event=?
      AND state IN ('pending','accepted','redeemed') ORDER BY id DESC LIMIT 1`).get(req.account.id,id);
    res.json({spot:spot ?? null});
  });
  app.get("/api/passes/events", (req, res) => {
    const hosted = app.locals.hostedEvents?.(req.account.id) || [];
    if (req.account.role !== "owner" && !hosted.length) return unavailable(res);
    const rows = snap
      .prepare(
        "SELECT id,title,venue_name AS venue,date_start AS dateStart,date_end AS dateEnd FROM events WHERE status='LIVE' AND is_public=1 AND coalesce(is_private,0)=0 ORDER BY date_start",
      )
      .all();
    const taken = new Set(
      db
        .prepare("SELECT event FROM pass_lists")
        .all()
        .map((s) => s.event),
    );
    res.json(rows.filter((e) => (req.account.role==="owner" || hosted.includes(e.id)) && !taken.has(e.id) && !ended(e)));
  });
  mutation("/configure", (req) => {
    if (req.account.role !== "owner" && (req.body.handle || !app.locals.hostedEvents?.(req.account.id).includes(Number(req.body.event))))
      fail("This guest list is unavailable.", 404);
    const e = event(Number(req.body.event));
    if (!e || !num(req.body.capacity) || !req.body.capacity)
      fail("Choose an event and a positive spot limit.", 400);
    active(e);
    if (db.prepare("SELECT 1 FROM pass_lists WHERE event=?").get(e.id))
      fail("This event already has a guest list.");
    const owner = req.body.handle ? member(req.body.handle) : req.account.id;
    if (!owner) fail("Member unavailable. Check the host handle.", 404);
    db.prepare("INSERT INTO pass_lists(event,owner,capacity) VALUES(?,?,?)").run(
      e.id,
      owner,
      req.body.capacity,
    );
    return { ok: true };
  });
  app.get("/api/passes/team/:id", (req, res) => {
    const id = Number(req.params.id),
      rights = access(id, req.account.id),
      e = event(id);
    if (!rights || !e) return unavailable(res);
    const entries = db
      .prepare(
        `SELECT s.id,s.state,s.drink_total AS drinks,p.handle,coalesce(s.guest_name,nullif(p.display_name,''),p.handle) AS name,
          s.authority AS issuer,s.first_scanned_at AS firstScan
          FROM pass_spots s JOIN account_profiles p ON p.id=s.member WHERE s.event=? AND s.state IN ${live} AND (? <> 'promoter' OR s.authority=?) ORDER BY p.handle`,
      )
      .all(id,rights.role,req.account.id)
      .map(({issuer, firstScan, ...entry}) => ({
        ...entry,
        canRename: issuer === req.account.id && !ended(e) && !firstScan && entry.state !== "redeemed",
      }));
    const roster = rights.allocate
      ? db
          .prepare(
            "SELECT p.handle,t.role,t.allowance,t.drinks FROM pass_team t JOIN account_profiles p ON p.id=t.member WHERE t.event=? ORDER BY p.handle",
          )
          .all(id)
      : [];
    const list = db.prepare("SELECT capacity,general,talent FROM pass_lists WHERE event=?").get(id);
    res.json({
      event: e,
      ended: ended(e),
      rights,
      entries,
      roster,
      remaining: rights.allocate ? roomLeft(id) : Math.max(0, rights.allowance - db.prepare(`SELECT count(*) AS n FROM pass_spots WHERE event=? AND authority=? AND state IN ${live}`).get(id,req.account.id).n - contactInvites.pending(id,req.account.id)),
      capacity: rights.allocate ? list.capacity : rights.allowance,
      contactDelivery: contactInvites.allowedMethods(),
      invites: contactInvites.list(id, req.account.id, rights.allocate, !ended(e)),
      schedule: rights.role==="owner"
        ? (db
            .prepare("SELECT days_before AS days,daily_limit AS daily FROM pass_draw_schedule WHERE event=?")
            .get(id) ?? null)
        : undefined,
      general: rights.edit ? list.general : undefined,
      talent: rights.edit ? list.talent : undefined,
      drawAvailable: rights.role==="owner" && !!e.ticket && e.admission !== "FREE",
    });
  });
  mutation("/team/:id/config", (req) => {
    const { id, rights, e } = team(req);
    active(e);
    if (rights.role !== "owner") fail("Event owner access required.", 403);
    const occupied =
      db.prepare(`SELECT count(*) n FROM pass_spots WHERE event=? AND state IN ${live}`).get(id).n +
      contactInvites.pending(id);
    if (!num(req.body.capacity) || req.body.capacity < occupied)
      fail("Choose a limit that covers the existing spots.", 400);
    db.prepare("UPDATE pass_lists SET capacity=? WHERE event=?").run(req.body.capacity, id);
    return { ok: true };
  });
  mutation("/team/:id/roster", (req) => {
    const { id, rights, e } = team(req);
    active(e);
    if (!rights.allocate) fail("Allocation access required.", 403);
    const who = member(req.body.handle),
      role = req.body.role,
      owner = db.prepare("SELECT owner FROM pass_lists WHERE event=?").get(id).owner;
    if (!who || who === owner || who === req.account.id) fail("Choose another team member.", 400);
    const previous = access(id, who)?.role;
    if ((role === "full" || previous === "full") && rights.role !== "owner")
      fail("Only the event owner can change full access.", 403);
    if (role === "remove") {
      db.prepare("DELETE FROM pass_team WHERE event=? AND member=?").run(id, who);
      return { ok: true };
    }
    if (
      !["full", "promoter", "staff", "talent"].includes(role) ||
      !num(req.body.allowance) ||
      typeof req.body.drinks !== "boolean"
    )
      fail("Choose a role, an allowance and a drink privilege.", 400);
    db.prepare(
      "INSERT INTO pass_team(event,member,role,allowance,drinks) VALUES(?,?,?,?,?) ON CONFLICT(event,member) DO UPDATE SET role=excluded.role,allowance=excluded.allowance,drinks=excluded.drinks",
    ).run(id, who, role, req.body.allowance, Number(req.body.drinks));
    return { ok: true };
  });
  mutation("/team/:id/invite", (req) => {
    const { id, rights, e } = team(req);
    active(e);
    const drinks = req.body.drinks ?? 0;
    if (!num(drinks) || (drinks && !rights.grantDrinks)) fail("Drink grant unavailable.", 403);
    if (roomLeft(id) <= 0) fail("All guest spots are allocated.");
    const usedSpots =
      db
        .prepare(`SELECT count(*) n FROM pass_spots WHERE event=? AND authority=? AND state IN ${live}`)
        .get(id, req.account.id).n + contactInvites.pending(id, req.account.id);
    if (!rights.allocate && usedSpots >= rights.allowance) fail("Your spot allowance is used.");
    return { id: issue(id, member(req.body.handle), req.account.id, null, drinks) };
  });
  mutation("/team/:id/contact", (req) => {
    const { id, rights, e } = team(req);
    active(e);
    const { kind, delivery, requestId } = req.body,
      contact = contactInvites.contactValue(kind, req.body.contact);
    if (!contact || !key(requestId) || !["manual", "provider"].includes(delivery))
      fail("Enter a valid email or international phone number.", 400);
    const old = db
      .prepare("SELECT * FROM pass_invites WHERE authority=? AND request_id=?")
      .get(req.account.id, requestId);
    if (old) {
      if (old.event !== id || old.contact !== contact || old.state !== "pending")
        fail("This invitation has changed.");
      return { id: old.id, claim: old.delivery === "manual" ? old.secret : undefined, status: old.delivery };
    }
    if (delivery === "provider" && !contactInvites.allowedMethods()[kind])
      fail("Delivery is unavailable. Choose a private link instead.", 503);
    if (roomLeft(id) <= 0) fail("All guest spots are allocated.");
    const usedSpots =
      db
        .prepare(`SELECT count(*) n FROM pass_spots WHERE event=? AND authority=? AND state IN ${live}`)
        .get(id, req.account.id).n + contactInvites.pending(id, req.account.id);
    if (!rights.allocate && usedSpots >= rights.allowance) fail("Your spot allowance is used.");
    if (
      db
        .prepare("SELECT 1 FROM pass_invites WHERE event=? AND kind=? AND contact=? AND state='pending'")
        .get(id, kind, contact)
    )
      fail("An invitation already exists for this contact.");
    const secret = contactInvites.newSecret(),
      status = delivery === "manual" ? "manual" : "queued";
    const result = db
      .prepare(
        "INSERT INTO pass_invites(event,authority,kind,contact,digest,secret,request_id,delivery,created_at) VALUES(?,?,?,?,?,?,?,?,?)",
      )
      .run(
        id,
        req.account.id,
        kind,
        contact,
        contactInvites.hash(secret),
        secret,
        requestId,
        status,
        Date.now(),
      );
    return { id: Number(result.lastInsertRowid), claim: delivery === "manual" ? secret : undefined, status };
  });
  mutation("/team/:id/contact/:invite", (req) => {
    const { id, rights, e } = team(req);
    active(e);
    const row = db
      .prepare("SELECT * FROM pass_invites WHERE id=? AND event=? AND state='pending'")
      .get(req.params.invite, id);
    if (!row || (!rights.allocate && row.authority !== req.account.id)) fail("Invitation unavailable.", 404);
    if (req.body.action === "rename") {
      if (row.authority !== req.account.id) fail("Only the issuer can rename this comp.", 403);
      db.prepare("UPDATE pass_invites SET guest_name=? WHERE id=?").run(compName(req.body.name),row.id);
      return { ok: true };
    }
    if (req.body.action === "revoke") {
      db.prepare("UPDATE pass_invites SET state='removed',secret=NULL WHERE id=?").run(row.id);
      return { ok: true };
    }
    if (req.body.action === "link") {
      const secret = contactInvites.newSecret();
      db.prepare("UPDATE pass_invites SET secret=?,digest=?,delivery='manual' WHERE id=?").run(
        secret,
        contactInvites.hash(secret),
        row.id,
      );
      return { claim: secret };
    }
    fail("Choose an invitation action.", 400);
  });
  mutation("/claim", (req) => {
    const secret = req.body.claim;
    if (typeof secret !== "string" || !/^[a-zA-Z0-9_-]{43}$/.test(secret))
      fail("Invitation unavailable.", 404);
    const invite = db.prepare("SELECT * FROM pass_invites WHERE digest=?").get(contactInvites.hash(secret));
    if (
      !invite ||
      !event(invite.event) ||
      (invite.kind === "email" && invite.contact !== req.account.email.toLowerCase())
    )
      fail("Invitation unavailable for this account.", 404);
    if (invite.state === "claimed" && invite.claimed_by === req.account.id) return { spot: invite.spot };
    if (invite.state !== "pending") fail("This invitation has already been settled.");
    active(event(invite.event));
    const existing = db
      .prepare(`SELECT id FROM pass_spots WHERE event=? AND member=? AND state IN ${live}`)
      .get(invite.event, req.account.id);
    const spot =
      existing?.id ??
      issue(invite.event, req.account.id, invite.authority, null, invite.drink_total, invite.guest_name);
    db.prepare("UPDATE pass_invites SET state='claimed',secret=NULL,claimed_by=?,spot=? WHERE id=?").run(
      req.account.id,
      spot,
      invite.id,
    );
    return { spot };
  });
  mutation("/team/:id/draw", (req) => {
    const { id, rights, e } = team(req);
    active(e);
    if (rights.role !== "owner" || !e.ticket || e.admission === "FREE")
      fail("Draw unavailable for this event.", 403);
    const { count, requestId } = req.body;
    if (!num(count) || count < 1 || !key(requestId)) fail("Enter the number of spots to draw.", 400);
    return drawSpots(id, req.account.id, count, requestId);
  });
  mutation("/team/:id/messages", (req) => {
    const { id, e, rights } = team(req);
    active(e);
    if (!rights.edit) fail("Editing access required.", 403);
    if (![req.body.general, req.body.talent].every((x) => typeof x === "string" && x.length <= 1500))
      fail("Keep each message within 1,500 characters.", 400);
    db.prepare("UPDATE pass_lists SET general=?,talent=? WHERE event=?").run(
      req.body.general.trim(),
      req.body.talent.trim(),
      id,
    );
    return { ok: true };
  });
  mutation("/team/:id/entry", (req) => {
    const { id, rights, e } = team(req);
    active(e);
    const s = db
      .prepare(`SELECT * FROM pass_spots WHERE id=? AND event=? AND state IN ${live}`)
      .get(req.body.spot, id);
    if (!s || (rights.role==="promoter" && s.authority!==req.account.id)) fail("This spot is unavailable.", 404);
    if (req.body.action === "rename") {
      if (s.authority !== req.account.id) fail("Only the issuer can rename this comp.", 403);
      if (s.first_scanned_at || s.state === "redeemed") fail("The first scan locked this comp name.");
      db.prepare("UPDATE pass_spots SET guest_name=? WHERE id=?").run(compName(req.body.name), s.id);
    } else if (req.body.action === "remove" && rights.edit) {
      db.prepare("UPDATE pass_spots SET state='removed', token=NULL WHERE id=?").run(s.id);
      addNotice(db, s.member, "pass", s.id, "Guest spot removed", e.title);
    } else if (req.body.action === "drinks" && rights.grantDrinks) {
      if (!num(req.body.drinks) || req.body.drinks < used(s.id, "drink"))
        fail("Choose a limit at least as high as the drinks already served.", 400);
      db.prepare("UPDATE pass_spots SET drink_total=? WHERE id=?").run(req.body.drinks, s.id);
    } else fail("This action is unavailable.", 403);
    return { ok: true };
  });
  mutation("/spot/:spot", (req) => {
    const s = personal(req);
    active(event(s.event));
    const action = req.body.action;
    if (action === "accept" && s.state === "accepted") return { ok: true };
    if (action === "regenerate" && ["accepted", "redeemed"].includes(s.state))
      db.prepare("UPDATE pass_spots SET token=? WHERE id=?").run(token(), s.id);
    else if (action === "accept" && s.state === "pending")
      db.prepare("UPDATE pass_spots SET state='accepted',token=? WHERE id=?").run(token(), s.id);
    else if (action === "decline" && ["accepted", "pending"].includes(s.state))
      db.prepare("UPDATE pass_spots SET state='declined',token=NULL WHERE id=?").run(s.id);
    else if (action === "gift" && ["accepted", "pending"].includes(s.state)) {
      if (s.first_scanned_at) fail("This comp has already been scanned.");
      const who = member(req.body.handle);
      if (!who || who === s.member) fail("Choose another member by handle.", 400);
      db.prepare("UPDATE pass_spots SET state='gifted', token=NULL WHERE id=?").run(s.id);
      return { id: issue(s.event, who, s.authority, s.id, s.drink_total) };
    } else fail("This spot has changed. Open your passes again.");
    return { ok: true };
  });
  mutation("/team/:id/scan", (req) => {
    const { id, e } = team(req);
    active(e);
    const s = db
      .prepare("SELECT * FROM pass_spots WHERE event=? AND token=? AND state IN ('accepted','redeemed')")
      .get(id, String(req.body.token || "").trim());
    if (!s) fail("Code not recognized for this event.", 404);
    let message;
    if (req.body.action === "admit") {
      const first = db.prepare("SELECT actor,at FROM pass_receipts WHERE spot=? AND kind='entry'").get(s.id);
      if (first) message = "Already admitted by " + name(first.actor) + " at " + first.at + " UTC.";
      else {
        db.prepare("INSERT INTO pass_receipts(spot,actor,kind) VALUES(?,?,'entry')").run(
          s.id,
          req.account.id,
        );
        db.prepare("UPDATE pass_spots SET state='redeemed' WHERE id=?").run(s.id);
        message = "Admitted.";
      }
    } else if (req.body.action === "drink") {
      if (!key(req.body.requestId)) fail("Refresh the scan and try again.", 400);
      const first = db
        .prepare("SELECT spot FROM pass_receipts WHERE actor=? AND request_id=?")
        .get(req.account.id, req.body.requestId);
      if (first && first.spot !== s.id) fail("This request has already been used.");
      if (!first) {
        if (used(s.id, "drink") >= s.drink_total) fail("No drinks remaining on this pass.");
        db.prepare("INSERT INTO pass_receipts(spot,actor,kind,request_id) VALUES(?,?,'drink',?)").run(
          s.id,
          req.account.id,
          req.body.requestId,
        );
      }
      message = "Drink served.";
    } else if (req.body.action === "inspect")
      message = s.state === "redeemed" ? "Already admitted." : "Ready for admission.";
    else fail("Choose a scan action.", 400);
    const scannedName = holderName(s);
    if (!s.first_scanned_at)
      db.prepare("UPDATE pass_spots SET first_scanned_at=CURRENT_TIMESTAMP,guest_name=? WHERE id=?").run(scannedName, s.id);
    return { message, remaining: s.drink_total - used(s.id, "drink") };
  });
  app.get("/api/passes/spot/:spot/file/:format", async (req, res, next) => {
    try {
      const s = personal(req),
        e = event(s.event);
      active(e);
      if (!s.token || !["accepted", "redeemed"].includes(s.state)) return unavailable(res);
      const p = {
        entryId: s.id,
        token: s.token,
        title: e.title,
        holder: holderName(s),
        venue: e.venue || "",
        dateStart: e.dateStart,
      };
      const f = req.params.format,
        w = walletAvailability();
      if (f === "pdf") return res.attachment("Zaylist-guest-pass.pdf").send(await guestPassPdf(p));
      if (f === "apple" && w.apple)
        return res
          .attachment("Zaylist-guest-pass.pkpass")
          .type("application/vnd.apple.pkpass")
          .send(await appleGuestPass(p));
      if (f === "google" && w.google) return res.redirect(googleGuestPass(p));
      return res.status(503).json({ error: "Wallet signing is unavailable." });
    } catch (error) {
      if (error.status) res.status(error.status).json({ error: error.message });
      else next(error);
    }
  });
  const chatAccess = (id, user) =>
    event(id) &&
    (access(id, user) ||
      db
        .prepare("SELECT 1 FROM pass_spots WHERE event=? AND member=? AND state IN ('accepted','redeemed')")
        .get(id, user));
  app.get("/api/passes/chat/:id", (req, res) => {
    const id = Number(req.params.id);
    if(app.locals.roomChat){
      try{return res.json(app.locals.roomChat.read("event",id,req.account.id).map(m=>({id:m.id,body:m.body,handle:m.name,at:m.sentAt})));}
      catch(e){if(e.status)return res.status(e.status).json({error:e.message});throw e;}
    }
    if (!chatAccess(id, req.account.id)) return unavailable(res);
    res.json(
      db
        .prepare(
          "SELECT c.id,p.handle,c.body,c.at FROM pass_chat c JOIN account_profiles p ON p.id=c.actor WHERE event=? ORDER BY c.id DESC LIMIT 100",
        )
        .all(id)
        .reverse(),
    );
  });
  mutation("/chat/:id", (req) => {
    const id = Number(req.params.id);
    if(app.locals.roomChat)return app.locals.roomChat.send("event",id,req.account.id,req.body.body,req.body.requestId);
    if (!chatAccess(id, req.account.id)) fail("This chat is unavailable.", 404);
    const body = typeof req.body.body === "string" ? req.body.body.trim() : "";
    if (!body || body.length > 1500 || !key(req.body.requestId))
      fail("Write a message within 1,500 characters.", 400);
    const existing = db
      .prepare("SELECT event,body FROM pass_chat WHERE actor=? AND request_id=?")
      .get(req.account.id, req.body.requestId);
    if (existing && (existing.event !== id || existing.body !== body))
      fail("This message request has already been used.");
    if (!existing)
      db.prepare("INSERT INTO pass_chat(event,actor,body,request_id) VALUES(?,?,?,?)").run(
        id,
        req.account.id,
        body,
        req.body.requestId,
      );
    return { ok: true };
  });
}
