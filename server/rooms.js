import {recordDarkFlag,visibleDarkMessage,visibleDarkObject,consumeDarkAction} from "./darkProtection.js";
import { chatModeration } from "./chatModeration.js";
import { deliverDirectMessage, addNotice } from "./inbox.js";
import { darkBlocked, applyDarkBlock } from "./darkSafety.js";
import { visibleDarkParty } from "./darkParties.js";
import { takeDarkSwipe, eligible as visibleDarkPeer } from "./darkDeck.js";
import { randomUUID } from "node:crypto";
import { eventRides, distanceMeters } from "./rideEvents.js";
import { destinationCheckedIn } from "./community.js";
import { membersBlocked } from "./members.js";
import { publicEvent } from "./snapshot.js";
import { checkinExpiresAt, parsePacificDateTime } from "../src/shared/pacificTime.js";

const hour = 3600000,
  day = 24 * hour;
const missing = () => {
  throw Object.assign(new Error("This conversation is unavailable."), { status: 404 });
};
function reject(message, status = 400) {
  throw Object.assign(new Error(message), { status });
}
const short = (value, max) => (typeof value === "string" && value.trim().length <= max ? value.trim() : "");

// Opaque keys cannot be joined to a public profile or a numeric member URL.
export function darkPeerKey(db, memberId) {
  const row = db.prepare("SELECT peer_key FROM dark_peer_keys WHERE member=?").get(memberId);
  if (row) return row.peer_key;
  const key = randomUUID();
  db.prepare("INSERT OR IGNORE INTO dark_peer_keys VALUES(?,?)").run(memberId, key);
  return db.prepare("SELECT peer_key FROM dark_peer_keys WHERE member=?").get(memberId).peer_key;
}
export function mountRooms(app, db, { snapshot, places, clock = Date.now }) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS place_presence(member INTEGER NOT NULL,biz INTEGER NOT NULL,expires INTEGER NOT NULL,PRIMARY KEY(member,biz));
    CREATE TABLE IF NOT EXISTS dark_peer_keys(member INTEGER PRIMARY KEY,peer_key TEXT UNIQUE NOT NULL);
    CREATE TABLE IF NOT EXISTS conversation_messages(id INTEGER PRIMARY KEY,kind TEXT NOT NULL,ref TEXT NOT NULL,sender INTEGER NOT NULL,name TEXT NOT NULL,body TEXT NOT NULL,sent INTEGER NOT NULL,request TEXT NOT NULL,quoted INTEGER,edited INTEGER NOT NULL DEFAULT 0,UNIQUE(sender,request));
    CREATE INDEX IF NOT EXISTS conversation_timeline ON conversation_messages(kind,ref,id);
    CREATE TABLE IF NOT EXISTS conversation_reads(member INTEGER NOT NULL,kind TEXT NOT NULL,ref TEXT NOT NULL,through INTEGER NOT NULL,PRIMARY KEY(member,kind,ref));
    CREATE TABLE IF NOT EXISTS conversation_reactions(message INTEGER NOT NULL,member INTEGER NOT NULL,PRIMARY KEY(message,member));
    CREATE TRIGGER IF NOT EXISTS conversation_reaction_cleanup AFTER DELETE ON conversation_messages BEGIN DELETE FROM conversation_reactions WHERE message=OLD.id; END;
    CREATE TABLE IF NOT EXISTS dark_forums(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,owner INTEGER,restricted INTEGER DEFAULT 0,created INTEGER NOT NULL,auto_delete INTEGER DEFAULT 0,slow INTEGER DEFAULT 0,hold INTEGER DEFAULT 0);
    CREATE TABLE IF NOT EXISTS dark_forum_members(forum INTEGER NOT NULL,member INTEGER NOT NULL,status TEXT NOT NULL,joined INTEGER NOT NULL,note TEXT NOT NULL DEFAULT '',PRIMARY KEY(forum,member));

    CREATE TABLE IF NOT EXISTS dark_pairs(first INTEGER NOT NULL,second INTEGER NOT NULL,exposed INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(first,second));
    CREATE TABLE IF NOT EXISTS forum_creations(forum INTEGER PRIMARY KEY,member INTEGER NOT NULL,created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS dark_likes(sender INTEGER NOT NULL,recipient INTEGER NOT NULL,PRIMARY KEY(sender,recipient));
    CREATE TABLE IF NOT EXISTS event_room_expiry(ref TEXT PRIMARY KEY,remove_at INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS conversation_hidden(member INTEGER NOT NULL,kind TEXT NOT NULL,ref TEXT NOT NULL,through INTEGER NOT NULL,PRIMARY KEY(member,kind,ref));
  `);
  const one = (sql, ...args) => db.prepare(sql).get(...args),
    all = (sql, ...args) => db.prepare(sql).all(...args),
    run = (sql, ...args) => db.prepare(sql).run(...args);
  for (const [i, name] of ["Bator Bros", "Dungeon Masters", "Locker Room Talk"].entries())
    run(
      "INSERT OR IGNORE INTO dark_forums(id,name,restricted,created) VALUES(?,?,?,0)",
      -i - 1,
      name,
      Number(i === 1),
    );
  const mods = chatModeration(db, clock),
    rideAccess = eventRides(db, snapshot);
  run(
    "INSERT OR IGNORE INTO forum_creations SELECT id,owner,created FROM dark_forums WHERE owner IS NOT NULL",
  );
  const profile = (id) => one("SELECT handle,display_name AS name FROM account_profiles WHERE id=?", id);
  const ack = (uid) => !!one("SELECT 1 FROM dark_adult_consent_v2 WHERE owner=?", uid);
  const mode = (uid) =>
    one("SELECT mode FROM dark_night WHERE owner=? AND ends>?", uid, clock())?.mode || "Anonymous";
  const persona = (uid) =>
    one("SELECT persona FROM dark_profiles WHERE owner=?", uid)?.persona || "Anonymous";
  const pair = (a, b) => [Math.min(a, b), Math.max(a, b)];
  function roomRows(uid) {
    const rows = [...(app.locals.housingIntroRows?.(uid)||[])];
    const add = (kind, ref, title, extra = {}) =>
      rows.push({ kind, refId: String(ref), title, writable: true, ...extra });
    for (const r of all("SELECT biz FROM place_presence WHERE member=? AND expires>?", uid, clock())) {
      const place = snapshot.prepare("SELECT name FROM businesses WHERE id=? AND active=1").get(r.biz);
      if (place) add("place", r.biz, place.name);
    }
    for (const r of all("SELECT club_id AS id FROM club_roster WHERE account_id=?", uid)) {
      const club = snapshot
        .prepare("SELECT name FROM businesses WHERE id=? AND type='group' AND active=1")
        .get(r.id);
      if (club) add("club", r.id, club.name);
    }
    for (const r of all("SELECT dest_id AS id FROM checkins WHERE account_id=?", uid)) {
      const p = places.get(r.id);
      if (p && destinationCheckedIn(db, r.id, uid, clock()))
        add(
          ["rooster-rock", "collins-beach", "sauvie-island"].includes(r.id) || p.kind === "nude_beach"
            ? "beach"
            : "destination",
          r.id,
          p.name,
        );
    }
    for (const r of all("SELECT dest_id AS id FROM buddy_marks WHERE account_id=?", uid)) {
      const place = places.get(r.id);
      if (place) add("buddy", r.id, place.name + " · Buddies");
    }
    for (const r of all(
      "SELECT t.id,t.destination,t.owner,t.direction FROM ridez_trips t WHERE t.closed=0 AND t.expires>? AND (t.owner=? OR EXISTS(SELECT 1 FROM ridez_matches m WHERE m.trip=t.id AND m.guest=? AND m.status='accepted'))",
      clock(),
      uid,
      uid,
    )) {
      const scope = rideAccess.scopeFor(r.id),
        depart = r.direction === "departing";
      if (
        rideAccess.canAccess(scope, uid, clock(), depart) &&
        rideAccess.canAccess(scope, r.owner, clock(), depart)
      )
        add("ride", r.id, r.destination);
    }
    for (const r of all(
      "SELECT r.id,r.name FROM afterz_rooms r WHERE EXISTS(SELECT 1 FROM afterz_discovery WHERE owner=?) AND r.closes>? AND (r.host=? OR EXISTS(SELECT 1 FROM afterz_guests g WHERE g.room=r.id AND g.guest=? AND g.status='accepted'))",
      uid,
      clock(),
      uid,
      uid,
    ))
      if(!app.locals.afterzVisible || app.locals.afterzVisible(r.id,uid))add("afterz", r.id, r.name);
    const rsvps = all(
      "SELECT event_id AS id FROM rsvps WHERE account_id=? UNION SELECT event AS id FROM pass_spots WHERE member=? AND state IN ('accepted','redeemed')",
      uid,
      uid,
    ).map((r) => r.id);
    const assigned = all(
      "SELECT event AS id FROM pass_team WHERE member=? UNION SELECT event AS id FROM pass_lists WHERE owner=?",
      uid,
      uid,
    ).map((r) => r.id);
    for (const id of new Set([...rsvps, ...assigned])) {
      const e = snapshot
        .prepare("SELECT title,date_start,date_end FROM events WHERE id=? AND " + publicEvent)
        .get(id);
      if (!e) continue;
      const start = parsePacificDateTime(e.date_start),
        end = parsePacificDateTime(e.date_end) || start;
      if (start == null || clock() < start - 48 * hour || clock() >= end + 4 * hour + 7 * day) continue;
      const closes = end + 4 * hour;
      run(
        "INSERT INTO event_room_expiry VALUES(?,?) ON CONFLICT(ref) DO UPDATE SET remove_at=excluded.remove_at",
        String(id),
        closes + 7 * day,
      );
      add("event", id, e.title, {
        writable: clock() < closes,
        closes,
        canPin: !!one("SELECT 1 FROM pass_lists WHERE event=? AND owner=?", id, uid),
      });
      if (assigned.includes(id))
        add("staff", id, e.title + " · Staff", { writable: clock() < closes, closes });
    }
    if (ack(uid)) {
      add("dark", "city", "Portland city chat", { moderate: mods.mine("city", uid) });
      if (one("SELECT 1 FROM sqlite_master WHERE type='table' AND name='dark_parties'")) {
        for (const p of all(
          "SELECT p.id,p.title,p.owner FROM dark_parties p WHERE p.ends>? AND (p.owner=? OR EXISTS(SELECT 1 FROM dark_party_guests g WHERE g.party=p.id AND g.member=? AND g.status='accepted'))",
          clock(),
          uid,
          uid,
        ))
          if (!darkBlocked(db, uid, p.owner) && visibleDarkObject(db,"dark-party",p.id,uid)) add("party", p.id, p.title);
      }
      for (const f of all(
        "SELECT f.id,f.name,f.owner FROM dark_forums f JOIN dark_forum_members m ON m.forum=f.id WHERE m.member=? AND m.status='joined'",
        uid,
      ))
        if(!f.owner || !darkBlocked(db,uid,f.owner))add("dark", f.id, f.name, { moderate: mods.mine(String(f.id), uid) });
      for (const p of all("SELECT * FROM dark_pairs WHERE first=? OR second=?", uid, uid)) {
        const other = p.first === uid ? p.second : p.first;
        if (darkBlocked(db, uid, other)) continue;
        add("match", darkPeerKey(db, other), p.exposed ? persona(other) : "Anonymous match", {
          exposed: !!p.exposed,
          mode: mode(uid),
        });
      }
    }
    for (const r of all(
      "SELECT t.id,p.body FROM mizzed_threads t JOIN mizzed_posts p ON p.id=t.post_id WHERE (t.poster=? OR t.responder=?)",
      uid,
      uid,
    ))
      add("mizzed", r.id, "Mizzed reply");
    for (const r of all(
      "SELECT a.id,l.title FROM listing_asks a JOIN local_listings l ON l.id=a.listing WHERE a.status='PENDING' AND (a.sender=? OR l.owner=?)",
      uid,
      uid,
    ))
      add("housing", r.id, r.title, { writable: false });
    for (const ticket of all("SELECT id,subject FROM member_intake WHERE member=?", uid))
      add("system", ticket.id, ticket.subject, { writable: false });
    return rows.filter((r) => {
      if (r.kind !== "match" && r.kind !== "mizzed") return true;
      const ref = storageRef(r.kind, r.refId, uid),
        h = one(
          "SELECT through FROM conversation_hidden WHERE member=? AND kind=? AND ref=?",
          uid,
          r.kind,
          ref,
        );
      if (!h) return true;
      return !!(r.kind === "mizzed"
        ? one("SELECT 1 FROM mizzed_replies WHERE thread_id=? AND id>?", ref, h.through)
        : one("SELECT 1 FROM conversation_messages WHERE kind='match' AND ref=? AND id>?", ref, h.through));
    });
  }
  function find(uid, kind, ref) {
    const r = roomRows(uid).find((r) => r.kind === kind && r.refId === String(ref));
    if (!r) missing();
    return r;
  }
  function prune() {
    run(
      "DELETE FROM conversation_messages WHERE kind IN ('staff','event') AND ref IN (SELECT ref FROM event_room_expiry WHERE remove_at<=?)",
      clock(),
    );
    run(
      "DELETE FROM pass_chat WHERE event IN (SELECT CAST(ref AS INTEGER) FROM event_room_expiry WHERE remove_at<=?)",
      clock(),
    );
    run(
      "DELETE FROM conversation_messages AS m WHERE kind='dark' AND EXISTS(SELECT 1 FROM chat_settings f WHERE f.ref=m.ref AND f.auto_delete>0 AND m.sent<=?-f.auto_delete*3600000)",
      clock(),
    );
  }
  const base = "/api/inbox/rooms";
  app.use(base, (req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (!req.account) return res.status(401).json({ error: "Sign in to open conversations." });
    prune();
    next();
  });
  function route(method, path, fn) {
    app[method](base + path, (req, res, next) => {
      try {
        res.json(db.transaction(() => fn(req, req.account.id)).immediate());
      } catch (e) {
        if (e.status) res.status(e.status).json({ error: e.message });
        else next(e);
      }
    });
  }
  function storageRef(kind, ref, uid) {
    if (kind !== "match") return String(ref);
    const other = one("SELECT member FROM dark_peer_keys WHERE peer_key=?", ref)?.member;
    if (!other) missing();
    return pair(uid, other).join("-");
  }
  route("post", "/place/:id/check-in", (req, uid) => {
    const p = snapshot
        .prepare("SELECT id,name,lat,lng FROM businesses WHERE id=? AND active=1")
        .get(req.params.id),
      b = req.body || {};
    if (!p || ![p.lat, p.lng].every(Number.isFinite)) missing();
    if (
      ![b.lat, b.lng, b.accuracy].every(Number.isFinite) ||
      Math.abs(b.lat) > 90 ||
      Math.abs(b.lng) > 180 ||
      b.accuracy < 0 ||
      b.accuracy > 150 ||
      distanceMeters(p, b) > 250
    )
      reject("Check in with an accurate location at the venue.", 403);
    run(
      "INSERT INTO place_presence VALUES(?,?,?) ON CONFLICT(member,biz) DO UPDATE SET expires=excluded.expires",
      uid,
      p.id,
      checkinExpiresAt(clock()),
    );
    return { ok: true };
  });
  // Only internal column names are interpolated. Each query binds the current viewer.
  const unblocked = (column) =>
    `NOT EXISTS(SELECT 1 FROM member_blocks b WHERE (b.blocker=@viewer AND b.blocked=${column}) OR (b.blocked=@viewer AND b.blocker=${column})) AND (@kind NOT IN ('dark','party','match') OR NOT EXISTS(SELECT 1 FROM dark_blocks b WHERE (b.blocker=@viewer AND b.blocked=${column}) OR (b.blocked=@viewer AND b.blocker=${column})))`;
  function timeline(kind, ref, uid, query = "", messageId = null) {
    const messages = all(
      `SELECT m.id,m.name,m.body,m.sender=@viewer AS mine,m.sent,m.edited,q.body AS quote,q.id AS quoteId,
      (SELECT count(*) FROM conversation_reactions a WHERE a.message=m.id AND ${unblocked("a.member")}) AS reaction,
      EXISTS(SELECT 1 FROM conversation_reactions a WHERE a.message=m.id AND a.member=@viewer) AS reacted
      FROM conversation_messages m LEFT JOIN conversation_messages q ON m.quoted=q.id AND q.kind=m.kind AND q.ref=m.ref AND ${unblocked("q.sender")} AND ${visibleDarkMessage("q")}
      WHERE m.kind=@kind AND m.ref=@ref AND ${unblocked("m.sender")} AND ${visibleDarkMessage("m")} AND (@id IS NULL OR m.id=@id) AND (@term='' OR instr(lower(m.body),lower(@term))>0) AND m.id>coalesce((SELECT through FROM conversation_hidden WHERE member=@viewer AND kind=m.kind AND ref=m.ref),0)
      ORDER BY m.id DESC LIMIT 150`,
      { viewer: uid, kind, ref: storageRef(kind, ref, uid), term: query, id: messageId },
    ).reverse();
    return messages.map((m) => ({ ...m, sentAt: new Date(m.sent).toISOString() }));
  }
  route("get", "", (_, uid) =>
    roomRows(uid).map((room) => {
      const { kind, refId } = room;
      if(kind==="introduction" && !room.writable)return {...room,unread:0};
      if (kind === "mizzed") {
        const unread = one(
          "SELECT count(*) AS n FROM mizzed_replies m WHERE thread_id=? AND account_id<>? AND id>max(coalesce((SELECT through FROM conversation_reads WHERE kind='mizzed' AND ref=? AND member=?),0),coalesce((SELECT through FROM conversation_hidden WHERE kind='mizzed' AND ref=? AND member=?),0))",
          refId,
          uid,
          refId,
          uid,
          refId,
          uid,
        ).n;
        return { ...room, unread };
      }
      const unread = one(
        `SELECT count(*) AS n FROM conversation_messages m WHERE kind=@kind AND ref=@ref AND sender<>@viewer
      AND ${unblocked("m.sender")} AND ${visibleDarkMessage("m")} AND id>max(coalesce((SELECT through FROM conversation_reads WHERE member=@viewer AND kind=m.kind AND ref=m.ref),0),
      coalesce((SELECT through FROM conversation_hidden WHERE member=@viewer AND kind=m.kind AND ref=m.ref),0))`,
        { kind, ref: storageRef(kind, refId, uid), viewer: uid },
      ).n;
      return { ...room, unread };
    }),
  );
  function presentAt(kind, ref, uid) {
    let present = [];
    if (["place", "destination", "beach", "event"].includes(kind)) {
      const roster =
        kind === "event"
          ? all(
              "SELECT a.owner AS id FROM ridez_at_venue a JOIN rsvps r ON r.event_id=a.event_id AND r.account_id=a.owner WHERE a.event_id=? AND a.expires>?",
              ref,
              clock(),
            )
          : kind === "place"
            ? all("SELECT member AS id FROM place_presence WHERE biz=? AND expires>?", ref, clock())
            : all("SELECT account_id AS id FROM checkins WHERE dest_id=?", ref).filter((r) =>
                destinationCheckedIn(db, ref, r.id, clock()),
              );
      if (roster.some((r) => r.id === uid))
        present = roster
          .filter((r) => r.id !== uid && !membersBlocked(db, uid, r.id))
          .map((r) => profile(r.id))
          .filter(Boolean);
    }
    return present;
  }
  route("post", "/:kind/:ref/contact", (req, uid) => {
    const { kind, ref } = req.params;
    find(uid, kind, ref);
    const handle = short(req.body?.handle, 33),
      body = short(req.body?.body, 1500),
      key = short(req.body?.requestId, 64);
    if (!body || !/^[a-z0-9-]{16,64}$/i.test(key)) reject("Write a message of up to 1,500 characters.");
    if (!presentAt(kind, ref, uid).some((p) => p.handle === handle)) missing();
    const recipient = one("SELECT id FROM account_profiles WHERE handle=?", handle).id;
    const result = deliverDirectMessage(db, uid, recipient, body, key);
    if (!result) missing();
    if (result.conflict) reject("Message changed. Try again.", 409);
    return result;
  });
  route("get", "/:kind/:ref/view", (req, uid) => {
    const { kind, ref } = req.params,
      room = find(uid, kind, ref);
    if(kind==="introduction" && !room.writable)return {room,writable:false,messages:[]};
    if (kind === "system") {
      const t = one("SELECT * FROM member_intake WHERE id=? AND member=?", ref, uid);
      if (!t) missing();
      const messages = [
        { id: 1, body: t.body, name: "You", mine: true, sentAt: new Date(t.created).toISOString() },
      ];
      if (t.reply)
        messages.push({
          id: 2,
          body: t.reply,
          name: "Zaylist",
          mine: false,
          sentAt: new Date(t.created).toISOString(),
        });
      return { room, writable: false, messages };
    }
    if (kind === "housing") {
      const ask = one("SELECT note,created_at FROM listing_asks WHERE id=?", ref);
      return {
        room,
        writable: false,
        messages: [
          { id: 1, body: ask.note, name: "Pending request", sentAt: new Date(ask.created_at).toISOString() },
        ],
      };
    }
    const messages = timeline(kind, ref, uid, short(req.query.q, 120), Number(req.query.message) || null);
    const present = presentAt(kind, ref, uid);
    const extras = {};
    if (kind === "dark") {
      mods.active(ref, uid);
      extras.governance = mods.state(ref, uid);
      extras.settings = one(
        "SELECT slow,hold,auto_delete AS autoDelete FROM chat_settings WHERE ref=?",
        ref,
      ) || { slow: 0, hold: 0, autoDelete: 0 };
    }
    if (kind === "event" || kind === "dark")
      extras.pinned = one(
        `SELECT m.body FROM chat_pins p JOIN conversation_messages m ON p.message=m.id WHERE p.kind=@kind AND p.ref=@ref AND ${unblocked("m.sender")} AND ${visibleDarkMessage("m")}`,
        { kind, ref, viewer: uid },
      )?.body;
    const muted =
      kind === "dark" &&
      one("SELECT 1 FROM chat_sanctions WHERE ref=? AND member=? AND until_at>?", ref, uid, clock());
    const hold = extras.settings?.hold || 0;
    const joined =
      hold &&
      (ref === "city"
        ? one("SELECT acknowledged AS at FROM dark_adult_consent_v2 WHERE owner=?", uid)
        : one("SELECT joined AS at FROM dark_forum_members WHERE forum=? AND member=?", ref, uid));
    const held = joined && !room.moderate && clock() - joined.at < hold * 60000;
    return {
      present,
      room,
      writable: !!room.writable && !muted && !held,
      readOnlyReason: muted
        ? "You can read this chat while muted."
        : held
          ? "New members can read during the posting hold."
          : null,
      messages,
      moderate: room.moderate,
      ...extras,
    };
  });
  route("post", "/:kind/:ref/hide", (req, uid) => {
    const { kind } = req.params;
    if (!["match", "mizzed"].includes(kind)) missing();
    find(uid, kind, req.params.ref);
    const ref = storageRef(kind, req.params.ref, uid);
    const latest =
      kind === "mizzed"
        ? one("SELECT max(id) AS n FROM mizzed_replies WHERE thread_id=?", ref)
        : one("SELECT max(id) AS n FROM conversation_messages WHERE kind=? AND ref=?", kind, ref);
    run(
      "INSERT INTO conversation_hidden VALUES(?,?,?,?) ON CONFLICT(member,kind,ref) DO UPDATE SET through=max(through,excluded.through)",
      uid,
      kind,
      ref,
      latest?.n || 0,
    );
    return { ok: true };
  });
  route("post", "/:kind/:ref/read", (req, uid) => {
    const { kind } = req.params;
    find(uid, kind, req.params.ref);
    const ref = storageRef(kind, req.params.ref, uid);
    const through =
      one("SELECT max(id) AS n FROM conversation_messages WHERE kind=? AND ref=?", kind, ref).n || 0;
    run(
      "INSERT INTO conversation_reads VALUES(?,?,?,?) ON CONFLICT(member,kind,ref) DO UPDATE SET through=max(through,excluded.through)",
      uid,
      kind,
      ref,
      through,
    );
    run(
      "UPDATE inbox_notices SET seen=1 WHERE account_id=? AND kind='room' AND ref_id=?",
      uid,
      kind + "/" + req.params.ref,
    );
    return { ok: true };
  });
  function writeMessage(req, uid) {
    const { kind } = req.params,
      room = find(uid, kind, req.params.ref),
      ref = storageRef(kind, req.params.ref, uid),
      b = req.body || {};
    if (!room.writable || ["housing", "mizzed"].includes(kind)) missing();
    const forum = kind === "dark" ? one("SELECT hold,slow FROM chat_settings WHERE ref=?", ref) : null;
    if (
      kind === "dark" &&
      one("SELECT 1 FROM chat_sanctions WHERE ref=? AND member=? AND until_at>?", ref, uid, clock())
    )
      reject("You can read this chat while muted.", 403);
    if (b.action === "send") {
      const body = short(b.body, 1500),
        key = short(b.requestId, 64);
      if (!body || !/^[a-z0-9-]{16,64}$/i.test(key)) reject("Write a message of up to 1,500 characters.");
      const old = one("SELECT * FROM conversation_messages WHERE sender=? AND request=?", uid, key);
      if (old) {
        if (old.body !== body || old.kind !== kind || old.ref !== ref)
          reject("This message request has already been used.", 409);
        return { ok: true };
      }
      if (
        b.quote != null &&
        !one(
          `SELECT 1 FROM conversation_messages m WHERE id=@id AND kind=@kind AND ref=@ref AND ${unblocked("m.sender")} AND ${visibleDarkMessage("m")}`,
          { id: b.quote, kind, ref, viewer: uid },
        )
      )
        reject("Quoted message unavailable.");
      if (
        forum?.slow &&
        one(
          "SELECT 1 FROM conversation_messages WHERE kind=? AND ref=? AND sender=? AND sent>?",
          kind,
          ref,
          uid,
          clock() - forum.slow * 1000,
        )
      )
        reject("Slow mode is on. Try again shortly.", 429);
      if (
        forum?.hold &&
        !room.moderate &&
        (ref === "city"
          ? one(
              "SELECT 1 FROM dark_adult_consent_v2 WHERE owner=? AND acknowledged>?",
              uid,
              clock() - forum.hold * 60000,
            )
          : one(
              "SELECT 1 FROM dark_forum_members WHERE forum=? AND member=? AND joined>?",
              ref,
              uid,
              clock() - forum.hold * 60000,
            ))
      )
        reject("New members can read during the posting hold.", 403);
      if(["dark","match","party"].includes(kind))consumeDarkAction(db,uid,"message",clock());
      let anonymous =
        ((kind === "dark" || kind === "party") && mode(uid) === "Anonymous") ||
        (kind === "event" && !!b.anonymous);
      if (kind === "match") {
        const [a, c] = ref.split("-").map(Number);
        const exposed = !!one("SELECT exposed FROM dark_pairs WHERE first=? AND second=?", a, c)?.exposed;
        if (exposed && mode(uid) === "Anonymous" && !b.confirmExposure)
          reject("Your profile is known to this person. Confirm before sending.", 409);
        anonymous = !exposed && mode(uid) === "Anonymous";
        if (!anonymous && (exposed || mode(uid === a ? c : a) === "Profile"))
          run("UPDATE dark_pairs SET exposed=1 WHERE first=? AND second=?", a, c);
      }
      const sent=run(
        "INSERT INTO conversation_messages(kind,ref,sender,name,body,sent,request,quoted) VALUES(?,?,?,?,?,?,?,?)",
        kind,
        ref,
        uid,
        anonymous
          ? "Anonymous"
          : kind === "dark" ||
              kind === "party" ||
              kind === "match" ||
              (kind === "afterz" &&
                one(
                  "SELECT 1 FROM afterz_details WHERE room=? AND json_extract(spec,'$.profileMode')='ZayDark'",
                  ref,
                ))
            ? persona(uid)
            : profile(uid).name,
        body,
        clock(),
        key,
        b.quote ?? null,
      );
      if (kind === "dark" && body.includes("@")) {
        const authors = all(
          "SELECT DISTINCT sender,name FROM conversation_messages WHERE kind='dark' AND ref=? AND name<>'Anonymous' AND sender<>?",
          ref,
          uid,
        );
        const mentioned = new Set();
        const content = body.toLowerCase();
        for (const author of authors) {
          const mention = "@" + author.name.toLowerCase();
          const at = content.indexOf(mention);
          if (
            at < 0 ||
            /[\p{L}\p{N}_]/u.test(content[at + mention.length] || "") ||
            darkBlocked(db, uid, author.sender) ||
            mentioned.has(author.sender)
          )
            continue;
          if (!roomRows(author.sender).some((r) => r.kind === kind && r.refId === ref)) continue;
          const notice=addNotice(db, author.sender, "room", kind + "/" + ref, "You were mentioned", room.title, uid);
          run("INSERT INTO dark_notice_messages VALUES(?,?,?,?)",notice,kind,ref,sent.lastInsertRowid);
          mentioned.add(author.sender);
        }
      }
      if (["club", "place", "beach", "destination"].includes(kind)) {
        const recipients =
          kind === "club"
            ? all("SELECT account_id AS member FROM club_roster WHERE club_id=?", ref)
            : kind === "place"
              ? all("SELECT member FROM place_presence WHERE biz=? AND expires>?", ref, clock())
              : all("SELECT account_id AS member FROM checkins WHERE dest_id=?", ref).filter((r) =>
                  destinationCheckedIn(db, ref, r.member, clock()),
                );
        for (const row of recipients)
          if (row.member !== uid && !membersBlocked(db, uid, row.member))
            addNotice(db, row.member, "room", kind + "/" + ref, "New room message", room.title, uid);
      }
    } else {
      const m = one(
        "SELECT sender FROM conversation_messages WHERE id=? AND kind=? AND ref=?",
        b.id,
        kind,
        ref,
      );
      if(m && ["dark","party","match"].includes(kind) && !one(`SELECT 1 FROM conversation_messages m WHERE m.id=@id AND ${visibleDarkMessage("m")}`,{id:b.id,viewer:uid}))missing();
      if (!m || (["dark", "party", "match"].includes(kind) ? darkBlocked : membersBlocked)(db, uid, m.sender))
        missing();
      if (b.action === "pin" && (room.moderate || room.canPin)) {
        run(
          "INSERT INTO chat_pins VALUES(?,?,?) ON CONFLICT(kind,ref) DO UPDATE SET message=excluded.message",
          kind,
          ref,
          b.id,
        );
      } else if (b.action === "mute" && room.moderate && m.sender !== uid) {
        run(
          "INSERT INTO chat_sanctions VALUES(?,?,?) ON CONFLICT(ref,member) DO UPDATE SET until_at=excluded.until_at",
          ref,
          m.sender,
          clock() + day,
        );
      } else if (b.action === "react" && kind === "dark") {
        if (!run("DELETE FROM conversation_reactions WHERE member=? AND message=?", uid, b.id).changes)
          run("INSERT INTO conversation_reactions VALUES(?,?)", b.id, uid);
      } else if (b.action === "delete" && (m.sender === uid || room.moderate))
        run("DELETE FROM conversation_messages WHERE id=?", b.id);
      else if (b.action === "edit" && m.sender === uid && short(b.body, 1500))
        run("UPDATE conversation_messages SET body=?,edited=1 WHERE id=?", b.body.trim(), b.id);
      else missing();
    }
    return { ok: true };
  }
  route("post", "/:kind/:ref/report", (req, uid) => {
    const { kind, ref } = req.params;
    const room=find(uid, kind, ref);
    if(kind==="introduction" && !room.writable)missing();
    const msg = one(
      "SELECT id,body,sender FROM conversation_messages WHERE kind=? AND ref=? AND id=?",
      kind,
      storageRef(kind, ref, uid),
      req.body?.id,
    );
    if (
      !msg ||
      msg.sender === uid ||
      (["dark", "party", "match"].includes(kind) ? darkBlocked : membersBlocked)(db, uid, msg.sender)
    )
      missing();
    if(["dark","party","match"].includes(kind) && !one(`SELECT 1 FROM conversation_messages m WHERE m.id=@id AND ${visibleDarkMessage("m")}`,{id:msg.id,viewer:uid}))missing();
    if(req.body.action==="block"){
      if(!["dark","party","match"].includes(kind) || !["dark","platform"].includes(req.body.scope))reject("Choose a block scope.");
      applyDarkBlock(db,uid,msg.sender,req.body.scope);return {ok:true};
    }
    if (["dark", "party", "match"].includes(kind))applyDarkBlock(db, uid, msg.sender, req.body.scope || "none");
    const reason = short(req.body.reason, 240);
    if (!reason) reject("Explain what happened.");
    run(
      "INSERT OR IGNORE INTO chat_reports(kind,ref,message,reporter,reason,excerpt,created) VALUES(?,?,?,?,?,?,?)",
      kind,
      storageRef(kind, ref, uid),
      msg.id,
      uid,
      reason,
      msg.body,
      clock(),
    );
    if(["dark","match","party"].includes(kind))recordDarkFlag(db,{kind,ref:storageRef(kind,ref,uid),message:msg.id,author:msg.sender,reporter:uid,at:clock()});
    return { ok: true };
  });
  route("post", "/dark/:ref/govern", (req, uid) => {
    const ref = req.params.ref,
      r = find(uid, "dark", ref),
      b = req.body || {};
    if (b.action === "settings") {
      if (!r.moderate) missing();
      if (
        ![0, 24, 168].includes(b.autoDelete) ||
        ![0, 10, 30, 60].includes(b.slow) ||
        ![0, 5, 15].includes(b.hold)
      )
        reject("Choose a forum setting.");
      run(
        "INSERT INTO chat_settings VALUES(?,?,?,?) ON CONFLICT(ref) DO UPDATE SET slow=excluded.slow,hold=excluded.hold,auto_delete=excluded.auto_delete",
        ref,
        b.slow,
        b.hold,
        b.autoDelete,
      );
      return { ok: true };
    }
    return mods.govern(ref, uid, b);
  });
  route("post", "/:kind/:ref/message", writeMessage);
  app.use(base + "/dark-directory", (req, res, next) =>
    ack(req.account.id) ? next() : res.status(403).json({ error: "Enter ZayDark first." }),
  );
  route("get", "/dark-directory", (req,uid) => {
    const pairs=col=>`NOT EXISTS(SELECT 1 FROM dark_blocks WHERE (blocker=@uid AND blocked=${col}) OR (blocked=@uid AND blocker=${col})) AND NOT EXISTS(SELECT 1 FROM member_blocks WHERE (blocker=@uid AND blocked=${col}) OR (blocked=@uid AND blocker=${col}))`;
    return all(`SELECT f.id,f.name,f.owner=@uid AS owner,f.restricted,m.status='joined' AS joined,m.status='pending' AS pending,
      (SELECT count(*) FROM dark_forum_members x WHERE x.forum=f.id AND x.status='joined' AND ${pairs("x.member")}) AS members
      FROM dark_forums f LEFT JOIN dark_forum_members m ON m.forum=f.id AND m.member=@uid WHERE ${pairs("f.owner")} ORDER BY f.id DESC`,{uid});
  });
  route("post", "/dark-directory", (req, uid) => {
    const b = req.body || {},
      action = b.action;
    if (action === "report" || action === "block") {
      const { kind, ref } = b;
      const content =
        kind === "profile"
          ? one(
              "SELECT p.owner,p.persona AS title,p.description,p.intents FROM dark_profiles p JOIN dark_peer_keys k ON p.owner=k.member WHERE k.peer_key=?",
              String(ref),
            )
          : kind === "party"
            ? one("SELECT * FROM dark_parties WHERE id=? AND ends>?", ref, clock())
            : null;
      if (
        !content ||
        uid === content.owner ||
        (kind === "profile"
          ? !visibleDarkPeer(db, uid, content.owner, clock())
          : !one("SELECT 1 FROM dark_night WHERE owner=? AND ends>?", uid, clock()) ||
            !visibleDarkParty(db, content, uid))
      )
        missing();
      if(action==="block"){
        if(!["dark","platform"].includes(b.scope))reject("Choose a block scope.");
        applyDarkBlock(db,uid,content.owner,b.scope);return {ok:true};
      }
      const reason = short(b.reason, 240);
      if (!reason) reject("Choose a reason.");
      const target = String(kind === "profile" ? ref : content.id);
      run(
        "INSERT OR IGNORE INTO chat_reports(kind,ref,message,reporter,reason,excerpt,created) VALUES(?,?,0,?,?,?,?)",
        "dark-" + kind,
        target,
        uid,
        reason,
        kind==="profile" && mode(content.owner)==="Anonymous" ? "Anonymous · "+JSON.parse(content.intents).join(", ") : content.title + " · " + content.description,
        clock(),
      );
      recordDarkFlag(db,{kind:"dark-"+kind,ref:target,message:0,author:content.owner,reporter:uid,at:clock()});
      applyDarkBlock(db, uid, content.owner, b.scope || "none");
      return { ok: true };
    }
    if (action === "like") {
      const other = one("SELECT member FROM dark_peer_keys WHERE peer_key=?", String(b.member))?.member;
      if (other === uid || !Number.isSafeInteger(other) || !ack(other) || darkBlocked(db, uid, other))
        missing();
      const [x, y] = pair(uid, other);
      if (
        mode(uid) === "Anonymous" &&
        one("SELECT exposed FROM dark_pairs WHERE first=? AND second=?", x, y)?.exposed &&
        !b.confirmExposure
      )
        return { warning: true, matched: false };
      takeDarkSwipe(db, uid, other, "like", clock());
      run("INSERT OR IGNORE INTO dark_likes VALUES(?,?)", uid, other);
      const mutual = !!one("SELECT 1 FROM dark_likes WHERE sender=? AND recipient=?", other, uid);
      const [a, c] = pair(uid, other);
      if (mutual) run("INSERT OR IGNORE INTO dark_pairs(first,second) VALUES(?,?)", a, c);
      return { matched: mutual, ...(mutual ? { refId: darkPeerKey(db, other) } : {}) };
    }
    if (action === "create") {
      const name = short(b.name, 64);
      if (!name) reject("Choose a forum name.");
      const recent = all(
        "SELECT created FROM forum_creations WHERE member=? AND created>?",
        uid,
        clock() - 365 * day,
      );
      if (recent.length >= 3 || recent.some((f) => f.created > clock() - 30 * day))
        reject("One forum per month and three per year.", 409);
      const id = Number(
        run(
          "INSERT INTO dark_forums(name,owner,restricted,created) VALUES(?,?,?,?)",
          name,
          uid,
          Number(!!b.restricted),
          clock(),
        ).lastInsertRowid,
      );
      run("INSERT INTO forum_creations VALUES(?,?,?)", id, uid, clock());
      run(
        "INSERT INTO dark_forum_members(forum,member,status,joined) VALUES(?,?,'joined',?)",
        id,
        uid,
        clock(),
      );
      return { id };
    }
    const f = one("SELECT * FROM dark_forums WHERE id=?", b.id);
    if (!f || (f.owner && darkBlocked(db,uid,f.owner))) missing();
    if (action === "join") {
      const note = short(b.name, 200);
      if (f.restricted && !note) reject("Write a one-line request.");
      run(
        "INSERT OR IGNORE INTO dark_forum_members VALUES(?,?,?,?,?)",
        f.id,
        uid,
        f.restricted ? "pending" : "joined",
        clock(),
        note,
      );
    } else if (action === "leave")
      run("DELETE FROM dark_forum_members WHERE forum=? AND member=?", f.id, uid);
    else if (action === "approve" && mods.mine(String(f.id), uid)) {
      const target = one("SELECT member FROM dark_peer_keys WHERE peer_key=?", String(b.member));
      if (!target || darkBlocked(db,uid,target.member)) missing();
      run(
        "UPDATE dark_forum_members SET status='joined',joined=? WHERE forum=? AND member=? AND status='pending'",
        clock(),
        f.id,
        target.member,
      );
    } else if (action === "close" && f.owner === uid) {
      if (one("SELECT count(*) n FROM dark_forum_members WHERE forum=? AND status='joined'", f.id).n <= 15) {
        run("DELETE FROM conversation_messages WHERE kind='dark' AND ref=?", String(f.id));
        run("DELETE FROM dark_forum_members WHERE forum=?", f.id);
        run("DELETE FROM dark_forums WHERE id=?", f.id);
        run("DELETE FROM forum_creations WHERE forum=?", f.id);
        run("DELETE FROM chat_chairs WHERE ref=?", String(f.id));
      } else {
        run("UPDATE dark_forums SET owner=NULL WHERE id=?", f.id);
        run("DELETE FROM dark_forum_members WHERE forum=? AND member=?", f.id, uid);
      }
    } else reject("Choose a forum action.");
    return { id: f.id };
  });
  route("get", "/dark-directory/:id/requests", (req, uid) => {
    const id = req.params.id;
    find(uid, "dark", id);
    if (!mods.mine(String(id), uid)) missing();
    return all("SELECT member,note FROM dark_forum_members WHERE forum=? AND status='pending'", id).filter(p=>!darkBlocked(db,uid,p.member)).map(
      (p) => ({
        member: darkPeerKey(db, p.member),
        name: mode(p.member) === "Profile" ? persona(p.member) : "Anonymous",
        note: p.note,
      }),
    );
  });
  // Historical room routes and the inbox read/write the same records and authorization.
  app.locals.roomChat = {
    rows: roomRows,
    read(kind, ref, uid) {
      find(uid, kind, ref);
      return timeline(kind, ref, uid);
    },
    send(kind, ref, uid, body, requestId = randomUUID()) {
      return db
        .transaction(() =>
          writeMessage(
            { params: { kind, ref: String(ref) }, body: { action: "send", body, requestId } },
            uid,
          ),
        )
        .immediate();
    },
    cityFeed(uid) {
      return ack(uid)
        ? timeline("dark", "city", uid)
            .slice(-75)
            .map(({ id, body, sent }) => ({ id, body, time: sent }))
        : [];
    },
  };
  // Import old conversation timelines once. Legacy records keep their original sender masking.
  if (!one("SELECT 1 FROM meta WHERE key='unified-chat-import-1'")) {
    db.transaction(() => {
      const copy = (kind, id, actor, name, body, sent, request) =>
        run(
          "INSERT OR IGNORE INTO conversation_messages(kind,ref,sender,name,body,sent,request) VALUES(?,?,?,?,?,?,?)",
          kind,
          String(id),
          actor,
          name,
          body,
          sent,
          request,
        );
      for (const m of all(
        "SELECT * FROM room_messages WHERE kind IN ('club','destination','buddy') ORDER BY id",
      ))
        copy(
          m.kind === "destination" && ["rooster-rock", "collins-beach", "sauvie-island"].includes(m.ref)
            ? "beach"
            : m.kind,
          m.ref,
          m.account_id,
          profile(m.account_id)?.name || "Member",
          m.body,
          Date.parse(m.sent_at),
          "legacy-community-" + m.id,
        );
      for (const m of all("SELECT * FROM afterz_room_chat ORDER BY id")) {
        const dark = one(
          "SELECT 1 FROM afterz_details WHERE room=? AND json_extract(spec,'$.profileMode')='ZayDark'",
          m.room,
        );
        copy(
          "afterz",
          m.room,
          m.sender,
          dark ? persona(m.sender) : profile(m.sender)?.name || "Member",
          m.body,
          m.sent,
          "legacy-afterz-" + m.id,
        );
      }
      for (const m of all("SELECT * FROM dark_chat ORDER BY id"))
        copy("dark", "city", 0, "Anonymous", m.body, m.time, "legacy-city-" + m.id);
      for (const m of all("SELECT * FROM pass_chat ORDER BY id")) {
        const e = snapshot.prepare("SELECT date_start,date_end FROM events WHERE id=?").get(m.event);
        const end = e && (parsePacificDateTime(e.date_end) || parsePacificDateTime(e.date_start));
        if (!end) continue;
        const remove = end + 4 * hour + 7 * day;
        run("INSERT OR REPLACE INTO event_room_expiry VALUES(?,?)", String(m.event), remove);
        if (remove > clock())
          copy(
            "event",
            m.event,
            m.actor,
            profile(m.actor)?.name || "Member",
            m.body,
            Date.parse(m.at.replace(" ", "T") + "Z"),
            "legacy-event-" + m.id,
          );
      }
      run("INSERT INTO meta VALUES('unified-chat-import-1','1')");
      prune();
    }).immediate();
  }
  const timer = setInterval(prune, hour);
  timer.unref();
  return () => clearInterval(timer);
}
