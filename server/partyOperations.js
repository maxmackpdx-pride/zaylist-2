// Each edition is an existing, rostered pass event. A saved party copies only
// reusable settings and procedures. Guest identities and team grants stay local.
export function mountPartyOperations(app, db, { team, mutation, active, ended, roomLeft, fail, key }) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS party_tasks (
      id INTEGER PRIMARY KEY, event INTEGER NOT NULL REFERENCES pass_lists(event),
      member INTEGER NOT NULL, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0,
      request_id TEXT NOT NULL, UNIQUE(event, request_id)
    );
    CREATE TABLE IF NOT EXISTS party_procedures (
      id INTEGER PRIMARY KEY, event INTEGER NOT NULL REFERENCES pass_lists(event),
      audience TEXT NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL,
      UNIQUE(event,title,audience)
    );
    CREATE TABLE IF NOT EXISTS party_templates (
      id INTEGER PRIMARY KEY, owner INTEGER NOT NULL, title TEXT NOT NULL COLLATE NOCASE,
      capacity INTEGER NOT NULL, general TEXT NOT NULL, talent TEXT NOT NULL,
      procedures TEXT NOT NULL, UNIQUE(owner,title)
    );
    CREATE TABLE IF NOT EXISTS party_editions (
      event INTEGER PRIMARY KEY REFERENCES pass_lists(event),template INTEGER NOT NULL REFERENCES party_templates(id)
    );
  `);
  const roles = new Set(["team", "full", "promoter", "staff", "talent"]);
  const procedures = db.prepare(
    "SELECT id,title,body,audience FROM party_procedures WHERE event=? ORDER BY title",
  );
  const saveProcedure = db.prepare(`INSERT INTO party_procedures(event,audience,title,body) VALUES(?,?,?,?)
    ON CONFLICT(event,title,audience) DO UPDATE SET body=excluded.body`);
  const saveEdition = db.prepare(
    "INSERT INTO party_editions(event,template) VALUES(?,?) ON CONFLICT(event) DO UPDATE SET template=excluded.template",
  );
  const path = "/team/:id/operations";
  function field(value, limit) {
    if (typeof value !== "string" || !value.trim() || value.trim().length > limit)
      fail("Complete the fields within their limits.", 400);
    return value.trim();
  }
  function operation(req, ownerOnly = false) {
    const scope = team(req);
    active(scope.e);
    if(scope.rights.role==="talent") fail("This operation is unavailable.",403);
    if (ownerOnly && scope.rights.role !== "owner") fail("This operation is unavailable.", 403);
    return scope;
  }
  app.get("/api/passes" + path + "/preview/:role", (req,res,next) => {
    try {
      const {id, e, rights} = team(req);
      if (rights.role !== "owner") fail("Event owner access required.", 403);
      const role = req.params.role;
      if (!["full","promoter","staff","talent","guest"].includes(role)) fail("Choose a preview role.",400);
      const teamRole = role !== "guest";
      const sections = teamRole ? ["Guest list","Door and bar","Staff chat","Event update"] : [];
      if(teamRole && role!=="talent") sections.push("My assigned tasks");
      if (role === "full" || role === "promoter") sections.push("Edit guest list","Guest messages");
      if (role === "full") sections.push("Owner Desk","Team and allowances","Grant drink comps");
      const visible = teamRole && role!=="talent" ? procedures.all(id).filter(p=>role === "full" || p.audience === "team" || p.audience === role) : [];
      res.json({title:e.title,team:teamRole,sections,procedures:visible.map(({id,title,body})=>({id,title,body}))});
    } catch (err) {
      if (err.status) res.status(err.status).json({error:err.message}); else next(err);
    }
  });
  app.get("/api/passes" + path, (req, res, next) => {
    try {
      const { id, e, rights } = team(req);
      if(rights.role==="talent") fail("This operation is unavailable.",403);
      const owner = rights.role === "owner";
      const tasks = db
        .prepare(
          `SELECT t.id,t.title,t.done,p.handle,t.member=? mine FROM party_tasks t
        JOIN account_profiles p ON p.id=t.member WHERE t.event=? AND (? OR t.member=?) ORDER BY t.done,t.id`,
        )
        .all(req.account.id, id, Number(owner), req.account.id);
      const roster = owner
        ? db
            .prepare(
              "SELECT t.member,p.handle FROM pass_team t JOIN account_profiles p ON p.id=t.member WHERE event=? ORDER BY p.handle",
            )
            .all(id)
        : [];
      const templates = owner
        ? db.prepare("SELECT id,title FROM party_templates WHERE owner=? ORDER BY title").all(req.account.id)
        : [];
      const edition = db
        .prepare(
          "SELECT t.title FROM party_editions e JOIN party_templates t ON t.id=e.template WHERE e.event=?",
        )
        .get(id);
      res.json({
        owner,
        editProcedures: rights.allocate,
        ended: ended(e),
        tasks,
        roster,
        templates,
        edition: edition?.title,
        procedures: procedures
          .all(id)
          .filter((p) => rights.allocate || p.audience === "team" || p.audience === rights.role),
      });
    } catch (err) {
      if (err.status) res.status(err.status).json({ error: err.message });
      else next(err);
    }
  });
  mutation(path + "/assign", (req) => {
    const { id } = operation(req, true);
    const { member, requestId } = req.body;
    if (
      !Number.isSafeInteger(member) ||
      !db.prepare("SELECT 1 FROM pass_team WHERE event=? AND member=?").get(id, member)
    )
      fail("Choose a member of this event team.", 400);
    if (!key(requestId)) fail("Refresh and try the assignment again.", 400);
    const title = field(req.body.title, 180);
    const existing = db
      .prepare("SELECT member,title FROM party_tasks WHERE event=? AND request_id=?")
      .get(id, requestId);
    if (existing && (existing.member !== member || existing.title !== title))
      fail("This request was already used.");
    if (!existing)
      db.prepare("INSERT INTO party_tasks(event,member,title,request_id) VALUES(?,?,?,?)").run(
        id,
        member,
        title,
        requestId,
      );
    return { ok: true };
  });
  mutation(path + "/complete", (req) => {
    const { id } = operation(req);
    const task = db
      .prepare("SELECT id FROM party_tasks WHERE event=? AND id=? AND member=?")
      .get(id, Number(req.body.task), req.account.id);
    if (!task) fail("Task unavailable.", 404);
    db.prepare("UPDATE party_tasks SET done=1 WHERE id=?").run(task.id);
    return { ok: true };
  });
  mutation(path + "/procedure", (req) => {
    const { id, rights } = operation(req);
    if (!rights.allocate) fail("This operation is unavailable.", 403);
    if (!roles.has(req.body.audience)) fail("Choose a team audience.", 400);
    saveProcedure.run(id, req.body.audience, field(req.body.title, 120), field(req.body.body, 4000));
    return { ok: true };
  });
  mutation(path + "/remove-procedure", (req) => {
    const { id, rights } = operation(req);
    if (!rights.allocate) fail("This operation is unavailable.", 403);
    db.prepare("DELETE FROM party_procedures WHERE event=? AND id=?").run(id, Number(req.body.procedure));
    return { ok: true };
  });
  mutation(path + "/save-party", (req) => {
    const { id } = operation(req, true);
    const title = field(req.body.title, 100);
    const list = db.prepare("SELECT capacity,general,talent FROM pass_lists WHERE event=?").get(id);
    const tpl = db
      .prepare(
        `INSERT INTO party_templates(owner,title,capacity,general,talent,procedures) VALUES(?,?,?,?,?,?)
      ON CONFLICT(owner,title) DO UPDATE SET capacity=excluded.capacity,general=excluded.general,
      talent=excluded.talent,procedures=excluded.procedures RETURNING id`,
      )
      .get(
        req.account.id,
        title,
        list.capacity,
        list.general,
        list.talent,
        JSON.stringify(procedures.all(id)),
      );
    saveEdition.run(id, tpl.id);
    return { ok: true };
  });
  mutation(path + "/apply-party", (req) => {
    const { id } = operation(req, true);
    const tpl = db
      .prepare("SELECT * FROM party_templates WHERE id=? AND owner=?")
      .get(Number(req.body.template), req.account.id);
    if (!tpl) fail("Saved party unavailable.", 404);
    const { capacity } = db.prepare("SELECT capacity FROM pass_lists WHERE event=?").get(id);
    if (tpl.capacity < capacity - roomLeft(id))
      fail("The saved party has fewer spots than this edition already reserved.");
    const existing = db.prepare("SELECT template FROM party_editions WHERE event=?").get(id);
    if (existing?.template === tpl.id) return { ok: true };
    if (existing) fail("This edition is already attached to another saved party.");
    db.prepare("UPDATE pass_lists SET capacity=?,general=?,talent=? WHERE event=?").run(
      tpl.capacity,
      tpl.general,
      tpl.talent,
      id,
    );
    for (const p of JSON.parse(tpl.procedures)) saveProcedure.run(id, p.audience, p.title, p.body);
    saveEdition.run(id, tpl.id);
    return { ok: true };
  });
}
