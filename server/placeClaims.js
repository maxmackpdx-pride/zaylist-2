import { placeFields } from "./snapshot.js";

const types = [
  "bar",
  "restaurant",
  "cafe",
  "venue",
  "service",
  "shop",
  "hotel",
  "nonprofit",
  "healthcare",
  "realestate",
  "group",
  "campground",
];
const limits = {
  name: 120,
  description: 2400,
  address: 200,
  neighborhood: 80,
  hours: 320,
  phone: 40,
  website: 500,
  instagram: 500,
};
function reject(status, message) {
  throw Object.assign(new Error(message), { placeStatus: status });
}
function note(value) {
  const text = typeof value === "string" ? value.trim() : "";
  if (text.length < 10 || text.length > 500)
    reject(
      400,
      "Tell the reviewer how you are connected to this place in 10 to 500 characters.",
    );
  return text;
}
function fields(input) {
  const data = {};
  for (const [key, max] of Object.entries(limits)) {
    const text = String(input[key] ?? "").trim();
    if (text.length > max) reject(400, "Shorten the " + key + " field.");
    data[key] = text;
  }
  if (data.name.length < 2 || !types.includes(input.type))
    reject(400, "Enter a place name and choose a category.");
  for (const key of ["website", "instagram"]) {
    if (!data[key]) continue;
    try {
      const url = new URL(data[key]);
      if (
        !["http:", "https:"].includes(url.protocol) ||
        url.username ||
        url.password
      )
        throw Error();
    } catch {
      reject(400, "Enter a complete public " + key + " URL.");
    }
  }
  return { ...data, type: input.type };
}
const fold = (value) =>
  String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]/g, "");
function matches(rows, data, except) {
  return rows
    .filter(
      (r) =>
        r.id !== except &&
        (fold(r.name) === fold(data.name) ||
          (data.address &&
            fold(r.address) === fold(data.address) &&
            (fold(r.name).includes(fold(data.name)) ||
              fold(data.name).includes(fold(r.name))))),
    )
    .slice(0, 6)
    .map(({ id, name, address }) => ({ id, name, address }));
}

export function mountPlaceClaims(app, db, snapshot) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS venue_changes(id INTEGER PRIMARY KEY,actor INTEGER NOT NULL,kind TEXT NOT NULL,place_id INTEGER,record TEXT NOT NULL DEFAULT '{}',note TEXT NOT NULL DEFAULT '',distinct_note TEXT NOT NULL DEFAULT '',request_key TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'pending',reviewer INTEGER,decision_note TEXT NOT NULL DEFAULT '',created_at INTEGER NOT NULL, UNIQUE(actor,request_key));
    CREATE UNIQUE INDEX IF NOT EXISTS venue_pending_claim ON venue_changes(actor,place_id) WHERE kind='claim' AND status='pending';
    CREATE TABLE IF NOT EXISTS venue_editions(place_id INTEGER PRIMARY KEY,record TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS venue_stewards(place_id INTEGER PRIMARY KEY,account_id INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS venue_followers(place_id INTEGER NOT NULL,account_id INTEGER NOT NULL,PRIMARY KEY(place_id,account_id));`);
  const snapshotCatalogue = () =>
    snapshot
      .prepare(
        "SELECT " +
          placeFields.join(",") +
          " FROM businesses WHERE active=1 ORDER BY name",
      )
      .all();
  function catalogue() {
    const rows = new Map(snapshotCatalogue().map((r) => [r.id, r]));
    for (const item of db
      .prepare("SELECT place_id,record FROM venue_editions")
      .all()) {
      const original = rows.get(item.place_id);
      if (item.place_id > 0 && !original) continue;
      const content = JSON.parse(item.record);
      const coordinates =
        original && content.address !== original.address
          ? { lat: null, lng: null }
          : {};
      rows.set(item.place_id, {
        ...original,
        ...content,
        ...coordinates,
        id: item.place_id,
      });
    }
    return [...rows.values()].sort((a, b) => a.name.localeCompare(b.name));
  }
  const find = (id) => {
    const place = catalogue().find((r) => r.id === Number(id));
    if (!place) reject(404, "This place is unavailable.");
    return place;
  };
  const member = (req) => {
    if (!req.account) reject(401, "Sign in to continue.");
    return req.account.id;
  };
  const reviewer = (req) => {
    member(req);
    if (req.account.role !== "owner" && !app.locals.canReview?.(req.account,"places")) reject(403, "Owner access required.");
    return req.account.id;
  };
  const owner = (id) =>
    db.prepare("SELECT account_id FROM venue_stewards WHERE place_id=?").get(id)
      ?.account_id;
  const rowFor = (id) =>
    db.prepare("SELECT * FROM venue_changes WHERE id=?").get(id);
  const ownRequests = (actor) =>
    db
      .prepare(
        "SELECT id,kind,place_id AS placeId,record,status,decision_note AS reason FROM venue_changes WHERE actor=? ORDER BY id DESC LIMIT 100",
      )
      .all(actor)
      .map((r) => ({ ...r, record: JSON.parse(r.record) }));
  const project = (row) => ({
    id: row.id,
    kind: row.kind,
    status: row.status,
    placeId: row.place_id,
  });
  function saveRequest(req, kind, id, data = {}, reason = "", distinct = "") {
    const actor = member(req),
      key = String(req.body.requestKey || "");
    if (!/^[a-zA-Z0-9-]{16,80}$/.test(key))
      reject(400, "Refresh the form and try again.");
    const previous = db
      .prepare("SELECT * FROM venue_changes WHERE actor=? AND request_key=?")
      .get(actor, key);
    if (previous) {
      if (
        previous.kind !== kind ||
        (kind !== "add" && previous.place_id !== id) ||
        previous.record !== JSON.stringify(data) ||
        previous.note !== reason ||
        previous.distinct_note !== distinct
      )
        reject(409, "The request changed. Submit the form again.");
      return project(previous);
    }
    if (kind === "claim") {
      if (owner(id)) reject(409, "This place already has a sandbox manager.");
      const pending = db
        .prepare(
          "SELECT * FROM venue_changes WHERE kind='claim' AND actor=? AND place_id=? AND status='pending'",
        )
        .get(actor, id);
      if (pending) return project(pending);
    }
    const row = db
      .prepare(
        "INSERT INTO venue_changes(actor,kind,place_id,record,note,distinct_note,request_key,created_at) VALUES (?,?,?,?,?,?,?,?)",
      )
      .run(
        actor,
        kind,
        id,
        JSON.stringify(data),
        reason,
        distinct,
        key,
        Date.now(),
      );
    return project(rowFor(row.lastInsertRowid));
  }
  function route(method, path, handler) {
    app[method]("/api/place-actions" + path, (req, res, next) => {
      try {
        const value =
          method === "get"
            ? handler(req)
            : db.transaction(() => handler(req)).immediate();
        res.set("Cache-Control", "private, no-store").json(value);
      } catch (e) {
        if (e.placeStatus)
          return res.status(e.placeStatus).json({ error: e.message });
        next(e);
      }
    });
  }
  route("get", "/mine", (req) => ownRequests(member(req)));
  route("get", "/review", (req) => {
    reviewer(req);
    const places = new Map(catalogue().map((r) => [r.id, r]));
    return db
      .prepare(
        `SELECT q.*,p.handle FROM venue_changes q LEFT JOIN account_profiles p ON p.id=q.actor WHERE status='pending' ORDER BY q.id`,
      )
      .all()
      .map((row) => {
        const data = JSON.parse(row.record);
        return {
          ...project(row),
          record: data,
          handle: row.handle,
          note: row.note,
          distinctNote: row.distinct_note,
          name:
            data.name || places.get(row.place_id)?.name || "Unavailable place",
          matches:
            row.kind === "add" ? matches([...places.values()], data) : [],
        };
      });
  });
  route("get", "/:id", (req) => {
    const row = find(req.params.id),
      user = req.account?.id,
      manager = owner(row.id);
    return {
      owned: !!manager,
      mine: !!user && manager === user,
      following:
        !!user &&
        !!db
          .prepare(
            "SELECT 1 FROM venue_followers WHERE place_id=? AND account_id=?",
          )
          .get(row.id, user),
      latest: user
        ? (ownRequests(user).find(
            (q) => q.placeId === row.id && q.kind === "claim",
          ) ?? null)
        : null,
    };
  });
  route("post", "/matches", (req) => {
    member(req);
    return matches(catalogue(), fields(req.body));
  });
  route("post", "/add", (req) => {
    member(req);
    const data = fields(req.body);
    const reason = req.body.relationship === "runs" ? note(req.body.note) : "";
    const distinct = String(req.body.distinctNote || "").trim();
    if (distinct.length > 500) reject(400, "Shorten the explanation.");
    const possible = matches(catalogue(), data);
    if (possible.length && distinct.length < 10) return { matches: possible };
    return saveRequest(req, "add", null, data, reason, distinct);
  });
  route("post", "/:id/claim", (req) => {
    member(req);
    const row = find(req.params.id);
    return saveRequest(req, "claim", row.id, {}, note(req.body.note));
  });
  route("post", "/:id/follow", (req) => {
    const user = member(req),
      row = find(req.params.id);
    if (typeof req.body.follow !== "boolean")
      reject(400, "Choose follow or unfollow.");
    if (req.body.follow)
      db.prepare("INSERT OR IGNORE INTO venue_followers VALUES (?,?)").run(
        row.id,
        user,
      );
    else
      db.prepare(
        "DELETE FROM venue_followers WHERE place_id=? AND account_id=?",
      ).run(row.id, user);
    return { following: req.body.follow };
  });
  route("post", "/:id/edit", (req) => {
    const user = member(req),
      row = find(req.params.id);
    if (owner(row.id) !== user)
      reject(403, "Only this place’s assigned manager can edit it.");
    const data = fields(req.body);
    db.prepare(
      "INSERT INTO venue_editions VALUES (?,?) ON CONFLICT(place_id) DO UPDATE SET record=excluded.record",
    ).run(row.id, JSON.stringify(data));
    return { placeId: row.id };
  });
  route("post", "/review/:request", (req) => {
    const user = reviewer(req),
      row = rowFor(req.params.request);
    if (!row) reject(404, "Request unavailable.");
    const status = req.body.decision;
    if (!["approved", "declined"].includes(status))
      reject(400, "Choose a review decision.");
    if (row.status === status) return project(row);
    if (row.status !== "pending")
      reject(409, "This request was already reviewed.");
    if (row.actor === user)
      reject(403, "A different sandbox owner must review your request.");
    const decisionNote = String(req.body.reason || "").trim();
    if (decisionNote.length > 500) reject(400, "Shorten the review note.");
    let id = row.place_id;
    if (status === "approved" && row.kind === "add") {
      if (
        matches(catalogue(), JSON.parse(row.record)).length &&
        !row.distinct_note &&
        decisionNote.length < 10
      )
        reject(
          409,
          "A similar place exists. Record why this listing is distinct before approval.",
        );
      id = -row.id;
      db.prepare("INSERT INTO venue_editions VALUES (?,?)").run(id, row.record);
      if (row.note)
        db.prepare(
          "INSERT INTO venue_changes(actor,kind,place_id,note,request_key,created_at) VALUES (?,'claim',?,?,?,?)",
        ).run(row.actor, id, row.note, "claim-from-add-" + row.id, Date.now());
    }
    if (status === "approved" && row.kind === "claim") {
      find(id);
      if (owner(id)) reject(409, "This place already has a sandbox manager.");
      db.prepare("INSERT INTO venue_stewards VALUES (?,?)").run(id, row.actor);
      db.prepare(
        "UPDATE venue_changes SET status='declined',reviewer=?,decision_note='A manager has been assigned.' WHERE kind='claim' AND place_id=? AND status='pending' AND id<>?",
      ).run(user, id, row.id);
    }
    db.prepare(
      "UPDATE venue_changes SET status=?,place_id=?,reviewer=?,decision_note=? WHERE id=?",
    ).run(status, id, user, decisionNote, row.id);
    return project(rowFor(row.id));
  });
  return { catalogue, snapshotCatalogue };
}
