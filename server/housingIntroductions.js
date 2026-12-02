// Roommate introductions are private. Re-evaluate the source listings and every member's
// preferences before returning even a room title or notification count.
import { addNotice } from "./inbox.js";
import { membersBlocked } from "./members.js";
const price = (v) => {
  const match = String(v)
    .replaceAll(",", "")
    .trim()
    .match(/^\$?\s*(\d+(?:\.\d{1,2})?)\s*(?:\/mo(?:nth)?|monthly)?$/i);
  return match ? Math.round(Number(match[1]) * 100) : 0;
};
const month = (v) => (String(v).match(/^(\d{4}-(?:0[1-9]|1[0-2]))(?:-\d{2})?$/) || [])[1];
const area = (v) => String(v).trim().toLocaleLowerCase();
export function housingIntroductions(db, route, auth, reject, direct) {
  db.exec(`CREATE TABLE IF NOT EXISTS housing_intro_prefs(owner INTEGER PRIMARY KEY,enabled INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS housing_nudges(id INTEGER PRIMARY KEY,declined INTEGER NOT NULL DEFAULT 0,revision INTEGER NOT NULL DEFAULT 0,proposal TEXT,formed INTEGER,asked INTEGER,answer TEXT);
  CREATE TABLE IF NOT EXISTS housing_nudge_members(nudge INTEGER NOT NULL,member INTEGER NOT NULL,listing INTEGER NOT NULL,hello INTEGER NOT NULL DEFAULT 0,vote INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(nudge,member));
  CREATE INDEX IF NOT EXISTS housing_nudges_by_member ON housing_nudge_members(member,nudge);
  CREATE TABLE IF NOT EXISTS housing_nudge_declines(a INTEGER NOT NULL,b INTEGER NOT NULL,PRIMARY KEY(a,b));
  CREATE TABLE IF NOT EXISTS housing_nudge_migrations(version INTEGER PRIMARY KEY);`);
  if (
    !db
      .prepare("PRAGMA table_info(local_listings)")
      .all()
      .some((c) => c.name === "household_size")
  )
    db.exec("ALTER TABLE local_listings ADD COLUMN household_size INTEGER NOT NULL DEFAULT 0");
  if (
    !db
      .prepare("PRAGMA table_info(housing_nudges)")
      .all()
      .some((c) => c.name === "thread")
  )
    db.exec("ALTER TABLE housing_nudges ADD COLUMN thread INTEGER");
  const one = (q, ...v) => db.prepare(q).get(...v),
    all = (q, ...v) => db.prepare(q).all(...v),
    run = (q, ...v) => db.prepare(q).run(...v);
  const enabled = (id) => one("SELECT enabled FROM housing_intro_prefs WHERE owner=?", id)?.enabled !== 0;
  const roster = (id) =>
    all(
      `SELECT p.*,l.area,l.move_date,l.price,l.household_size,l.archived,l.type,a.display_name AS name,EXISTS(SELECT 1 FROM member_publications v WHERE v.member=p.member AND v.published=1) AS publicName FROM housing_nudge_members p JOIN local_listings l ON l.id=p.listing JOIN account_profiles a ON a.id=p.member WHERE p.nudge=? ORDER BY p.member`,
      id,
    );
  const notify = (uid, id, title) =>
    addNotice(db, uid, "room", "introduction/" + id, title, "Private · Our Haüz");
  function decline(id, people) {
    run("UPDATE housing_nudges SET declined=1 WHERE id=?", id);
    for (const p of people)
      for (const q of people)
        if (p.member < q.member)
          run("INSERT OR IGNORE INTO housing_nudge_declines VALUES(?,?)", p.member, q.member);
  }
  const hasDecline = (a, b) =>
    one("SELECT 1 FROM housing_nudge_declines WHERE a=? AND b=?", Math.min(a, b), Math.max(a, b));
  function fits(people) {
    const first = people[0];
    if (!first || !month(first.move_date) || !area(first.area)) return false;
    return people.every(
      (p) =>
        p.type === "LOOKING" &&
        !p.archived &&
        enabled(p.member) &&
        price(p.price) > 0 &&
        month(p.move_date) === month(first.move_date) &&
        area(p.area) === area(first.area) &&
        (!p.household_size || p.household_size === people.length) &&
        people.every(
          (q) =>
            p === q ||
            (p.member !== q.member &&
              !membersBlocked(db, p.member, q.member) &&
              !hasDecline(p.member, q.member)),
        ),
    );
  }
  const visibleMembers = (people) =>
    people.every((p) => !p.archived && people.every((q) => !membersBlocked(db, p.member, q.member)));
  function managed(people) {
    const cents = people.map((p) => price(p.price)),
      sum = cents.reduce((a, b) => a + b, 0),
      max = Math.max(...cents);
    return all(
      "SELECT id,owner,title,price FROM local_listings WHERE kind='housing' AND type='MANAGED' AND archived=0 AND lower(trim(area))=? ORDER BY id DESC",
      area(people[0].area),
    )
      .filter(
        (m) =>
          price(m.price) > max &&
          price(m.price) <= sum &&
          people.every((p) => m.owner !== p.member && !membersBlocked(db, p.member, m.owner)),
      )
      .sort((a, b) => price(a.price) - price(b.price))[0];
  }
  function shape(group, uid) {
    if (!group || group.declined) return null;
    const people = roster(group.id),
      mine = people.find((p) => p.member === uid),
      ready = people.every((p) => p.hello);
    if (!people.length || !visibleMembers(people) || !fits(people)) return null;
    const target =
      group.asked &&
      one("SELECT owner,title,id,price FROM local_listings WHERE id=? AND archived=0", group.asked);
    const manager =
      !!target && target.owner === uid && people.every((p) => !membersBlocked(db, uid, p.member));
    if (!mine && !manager) return null;
    const property = target || managed(people),
      total = people.reduce((n, p) => n + price(p.price), 0) / 100;
    return {
      id: group.id,
      manager,
      thread: manager ? null : group.thread,
      area: people[0].area,
      month: month(people[0].move_date),
      total,
      ...(mine && people.length === 2
        ? {
            yourBudget: price(mine.price) / 100,
            otherBudget: price(people.find((p) => p.member !== uid).price) / 100,
          }
        : {}),
      people: people.map((p, i) => ({
        name: p.member === uid ? "You" : ready || p.publicName ? p.name : "Seeker " + (i + 1),
        budget: price(p.price) / 100,
        mine: p.member === uid,
      })),
      interested: !!mine?.hello,
      ready,
      managed: property
        ? { id: -property.id, title: property.title, rent: price(property.price) / 100 }
        : null,
      revision: group.revision,
      proposal: group.proposal
        ? ((p) => ({ type: p.type, title: p.title, capacity: p.capacity, property: p.property }))(
            JSON.parse(group.proposal),
          )
        : null,
      consented: mine?.vote === group.revision && group.revision > 0,
      consentCount: people.filter((p) => p.vote === group.revision && group.revision > 0).length,
      formed: group.formed ? -group.formed : null,
      asked: !!group.asked,
      answer: group.answer,
    };
  }
  function list(uid) {
    return all(
      "SELECT DISTINCT g.* FROM housing_nudges g LEFT JOIN housing_nudge_members m ON m.nudge=g.id LEFT JOIN local_listings l ON l.id=g.asked WHERE g.declined=0 AND (m.member=? OR l.owner=?) ORDER BY g.id DESC",
      uid,
      uid,
    )
      .map((g) => shape(g, uid))
      .filter(Boolean);
  }
  const rows = (uid) =>
    list(uid).map((g) => ({
      kind: "introduction",
      refId: String(g.id),
      title: g.manager ? "Household request · " + g.area : "Roommate introduction · " + g.area,
      writable: g.ready && !g.manager && !g.thread,
    }));
  const idFor = (g) => Number(g.lastInsertRowid);
  const attach = (id, p) => {
    run("INSERT INTO housing_nudge_members(nudge,member,listing) VALUES(?,?,?)", id, p.member, p.listing);
    notify(p.member, id, "A roommate introduction");
  };
  db.transaction(() => {
    if (one("SELECT 1 FROM housing_nudge_migrations WHERE version=1")) return;
    if (one("SELECT 1 FROM sqlite_master WHERE name='housing_intros'")) {
      for (const prev of all("SELECT * FROM housing_intros ORDER BY id")) {
        const id = idFor(run("INSERT INTO housing_nudges DEFAULT VALUES"));
        for (const [member, listing, hello] of [
          [prev.first, prev.listing_a, prev.a_yes],
          [prev.second, prev.listing_b, prev.b_yes],
        ]) {
          run(
            "INSERT INTO housing_nudge_members(nudge,member,listing,hello) VALUES(?,?,?,?)",
            id,
            member,
            listing,
            hello,
          );
          run(
            "UPDATE inbox_notices SET kind='room',ref_id=?,sub='Private · Our Haüz' WHERE account_id=? AND kind='house' AND ref_id=? AND title='A roommate introduction'",
            "introduction/" + id,
            member,
            String(-listing),
          );
        }
        if (prev.thread) run("UPDATE housing_nudges SET thread=? WHERE id=?", prev.thread, id);
        if (prev.declined) decline(id, roster(id));
      }
    }
    run("INSERT INTO housing_nudge_migrations VALUES(1)");
  }).immediate();
  function match(id, size) {
    const a = one(
      "SELECT *,id AS listing,owner AS member FROM local_listings WHERE id=? AND archived=0 AND type='LOOKING'",
      id,
    );
    if (!a) return;
    if (size !== undefined) {
      if (![0, 2, 3].includes(size)) reject(400, "Choose two or three people.");
      run("UPDATE local_listings SET household_size=? WHERE id=?", size, id);
      a.household_size = size;
    }
    if (!enabled(a.member) || list(a.member).length) return;
    for (const g of all(
      "SELECT * FROM housing_nudges WHERE declined=0 AND proposal IS NULL AND NOT EXISTS(SELECT 1 FROM housing_nudge_members m WHERE m.nudge=housing_nudges.id AND m.hello=1) ORDER BY id",
    )) {
      const others = roster(g.id);
      if (others.length === 2 && fits([...others, a])) {
        attach(g.id, a);
        return;
      }
    }
    const candidates = all(
      "SELECT *,id AS listing,owner AS member FROM local_listings WHERE archived=0 AND kind='housing' AND type='LOOKING' AND lower(trim(area))=? AND owner<>? ORDER BY id DESC",
      area(a.area),
      a.member,
    ).filter((p) => !list(p.member).length);
    for (let i = 0; i < candidates.length; i++) {
      const b = candidates[i];
      for (const c of candidates.slice(i + 1))
        if (fits([a, b, c])) {
          const id = idFor(run("INSERT INTO housing_nudges DEFAULT VALUES"));
          [a, b, c].forEach((p) => attach(id, p));
          return;
        }
      if (fits([a, b])) {
        const id = idFor(run("INSERT INTO housing_nudges DEFAULT VALUES"));
        [a, b].forEach((p) => attach(id, p));
        return;
      }
    }
  }
  route("get", "/api/housing/introductions", (req) => {
    const uid = auth(req);
    return { enabled: enabled(uid), rows: list(uid) };
  });
  route("post", "/api/housing/introductions/prefs", (req) => {
    const uid = auth(req),
      on = req.body.enabled;
    if (typeof on !== "boolean") reject(400, "Choose your preference.");
    if (!on) for (const g of list(uid)) if (!g.ready && !g.manager) decline(g.id, roster(g.id));
    run(
      "INSERT INTO housing_intro_prefs VALUES(?,?) ON CONFLICT(owner) DO UPDATE SET enabled=excluded.enabled",
      uid,
      +on,
    );
    if (on)
      for (const l of all(
        "SELECT id FROM local_listings WHERE owner=? AND type='LOOKING' AND archived=0",
        uid,
      ))
        match(l.id);
    return { ok: true };
  });
  function object(req) {
    const uid = auth(req),
      group = one("SELECT * FROM housing_nudges WHERE id=?", req.params.id),
      view = shape(group, uid);
    if (!view) reject(404, "Introduction unavailable.");
    return { uid, group, view, people: roster(group.id) };
  }
  route("get", "/api/housing/introductions/:id", (req) => object(req).view);
  route("post", "/api/housing/introductions/:id", (req) => {
    const { uid, group: g, view: v, people } = object(req),
      b = req.body || {};
    if (v.manager) {
      if (!["accept-request", "decline-request"].includes(b.action) || g.answer)
        reject(409, "The household request has changed.");
      run(
        "UPDATE housing_nudges SET answer=? WHERE id=?",
        b.action === "accept-request" ? "Accepted" : "Declined",
        g.id,
      );
      for (const p of people) notify(p.member, g.id, "Response to your household request");
      return { ok: true };
    }
    if (b.action === "dismiss") {
      decline(g.id, people);
      return { ok: true };
    }
    if (b.action === "accept") {
      run("UPDATE housing_nudge_members SET hello=1 WHERE nudge=? AND member=?", g.id, uid);
      if (people.length === 2 && !g.thread && people.every((p) => p.hello || p.member === uid)) {
        const other = people.find((p) => p.member !== uid).member;
        const thread = direct(
          uid,
          other,
          "You both accepted a roommate introduction. " +
            v.area +
            " · " +
            v.month +
            " · $" +
            v.total +
            " combined budget.",
          "housing-nudge-" + g.id,
        );
        run("UPDATE housing_nudges SET thread=? WHERE id=?", thread, g.id);
      }
      return { ok: true };
    }
    if (!v.ready || g.formed || g.asked) reject(409, "This introduction is not open for a new proposal.");
    const basis = JSON.stringify(
      people.map((p) => [p.member, p.listing, p.area, p.price, p.move_date, p.household_size]),
    );
    if (b.action === "propose") {
      if (g.proposal) reject(409, "Review or withdraw the current proposal first.");
      const type = b.type,
        title = String(b.title || "").trim(),
        capacity = Number(b.capacity);
      if (
        !["forming", "managed"].includes(type) ||
        !title ||
        title.length > 120 ||
        !Number.isSafeInteger(capacity) ||
        capacity < people.length ||
        capacity > people.length + 12
      )
        reject(400, "Choose a title and the household size.");
      if (type === "managed" && (!v.managed || b.property !== v.managed.id))
        reject(409, "This property is no longer a fit.");
      const proposal = {
        type,
        title,
        capacity,
        property: type === "managed" ? v.managed.id : null,
        propertyRent: type === "managed" ? v.managed.rent : null,
        organizer: uid,
        basis,
      };
      run(
        "UPDATE housing_nudges SET proposal=?,revision=revision+1 WHERE id=?",
        JSON.stringify(proposal),
        g.id,
      );
      run("UPDATE housing_nudge_members SET vote=? WHERE nudge=? AND member=?", g.revision + 1, g.id, uid);
      for (const p of people) if (p.member !== uid) notify(p.member, g.id, "Review your household proposal");
      return { ok: true };
    }
    if (!g.proposal || b.revision !== g.revision) reject(409, "Review the current proposal.");
    if (b.action === "withdraw") {
      run("UPDATE housing_nudges SET proposal=NULL WHERE id=?", g.id);
      return { ok: true };
    }
    if (b.action !== "consent") reject(400, "Choose a response.");
    const p = JSON.parse(g.proposal);
    if (
      p.basis !== basis ||
      (p.type === "managed" && (v.managed?.id !== p.property || v.managed?.rent !== p.propertyRent))
    )
      reject(409, "The fit has changed. Withdraw this proposal and review a new one.");
    run("UPDATE housing_nudge_members SET vote=? WHERE nudge=? AND member=?", g.revision, g.id, uid);
    if (roster(g.id).every((m) => m.vote === g.revision)) {
      if (p.type === "forming") {
        const newId = idFor(
          run(
            "INSERT INTO local_listings(kind,owner,type,title,body,area,price,move_date,openings,created_at) VALUES('housing',?,'FORMING',?,?,?,?,?,?,?)",
            p.organizer,
            p.title,
            "Household of " + people.length + ".",
            v.area,
            String(v.total),
            people[0].move_date,
            p.capacity - people.length,
            new Date().toISOString(),
          ),
        );
        for (const m of people)
          if (m.member !== p.organizer)
            run(
              "INSERT INTO listing_asks(listing,sender,kind,status,note,created_at) VALUES(?,?,'JOIN','ACCEPTED','Accepted the household proposal.',?)",
              newId,
              m.member,
              Date.now(),
            );
        run("UPDATE housing_nudges SET formed=? WHERE id=?", newId, g.id);
      } else {
        const property = one("SELECT owner FROM local_listings WHERE id=?", -p.property);
        run("UPDATE housing_nudges SET asked=? WHERE id=?", -p.property, g.id);
        notify(property.owner, g.id, "One household is interested");
      }
      for (const m of people)
        notify(
          m.member,
          g.id,
          p.type === "forming" ? "Your household is ready" : "Your joint request was sent",
        );
    }
    return { ok: true };
  });
  return { match, rows };
}
