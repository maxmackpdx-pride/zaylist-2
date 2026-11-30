import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import express from "express";
import Database from "better-sqlite3";
import { mountPlaceClaims } from "../server/placeClaims.js";
import { openSnapshot } from "../server/snapshot.js";
import { fileURLToPath } from "node:url";

test("venue reviews separate contributions, ownership, private evidence and the immutable catalogue", async (t) => {
  const db = new Database(":memory:"),
    snapshot = openSnapshot(
      fileURLToPath(new URL("../server", import.meta.url)),
    ).db;
  db.exec(
    "CREATE TABLE account_profiles(id INTEGER PRIMARY KEY,handle TEXT); INSERT INTO account_profiles VALUES(1,'poster'),(2,'reviewer'),(3,'other')",
  );
  const app = express();
  app.use(express.json());
  app.use((req, _res, next) => {
    const id = Number(req.get("x-test-member"));
    req.account = id ? { id, role: id === 2 ? "owner" : "guest" } : null;
    next();
  });
  const directory = mountPlaceClaims(app, db, snapshot);
  const server = await new Promise((resolve) => {
    const l = app.listen(0, "127.0.0.1", () => resolve(l));
  });
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    snapshot.close();
    db.close();
  });
  async function call(path, member, body, want = 200) {
    const r = await fetch(
      "http://127.0.0.1:" + server.address().port + "/api/place-actions" + path,
      {
        method: body ? "POST" : "GET",
        headers: {
          "content-type": "application/json",
          "x-test-member": String(member),
        },
        body: body ? JSON.stringify(body) : undefined,
      },
    );
    const data = await r.json();
    assert.equal(r.status, want, JSON.stringify(data));
    return data;
  }
  const place = directory.catalogue()[0],
    base = {
      name: "Field test cafe",
      type: "cafe",
      address: "14 Example Street",
      description: "Coffee",
    };
  const add = {
    ...base,
    relationship: "runs",
    note: "I operate this cafe.",
    requestKey: randomUUID(),
  };
  await call("/add", 0, add, 401);
  await call("/review", 3, undefined, 403);
  await call("/add", 1, { ...add, description: "  " }, 400);
  const p = await call("/add", 1, add);
  assert.equal((await call("/add", 1, add)).id, p.id);
  assert.equal(
    directory.catalogue().some((r) => r.name === base.name),
    false,
  );
  const [request] = await call("/review", 2);
  assert.equal(request.note, add.note);
  await call("/review/" + p.id, 1, { decision: "approved" }, 403);
  const approved = await call("/review/" + p.id, 2, { decision: "approved" }),
    id = approved.placeId;
  assert.ok(id < 0);
  assert.equal((await call("/add", 1, add)).placeId, id);
  const similar = await call("/matches", 3, { ...base, name: "The Field test cafe Portland", address: base.address + ", Portland OR 97201" });
  assert.equal(similar[0].id, id);
  assert.deepEqual(similar[0].reasons, ["Same name", "Same address", "Same category"]);
  assert.equal((await call("/add", 3, { ...base, name: "Southside", address: base.address, requestKey: randomUUID() })).matches[0].id, id);
  assert.equal(directory.catalogue().find((r) => r.id === id).name, base.name);
  assert.equal(
    directory.snapshotCatalogue().some((r) => r.id === id),
    false,
  );
  assert.equal((await call("/" + id, 1)).mine, false);
  const claim = (await call("/review", 2))[0];
  assert.equal(claim.kind, "claim");
  const second = await call("/" + id + "/claim", 3, {
    note: "I also manage this business.",
    requestKey: randomUUID(),
  });
  await call("/review/" + claim.id, 2, { decision: "approved" });
  assert.equal((await call("/" + id, 1)).mine, true);
  assert.equal(
    (await call("/mine", 3)).find((r) => r.id === second.id).status,
    "declined",
  );
  await call("/" + id + "/edit", 3, base, 403);
  await call("/" + id + "/edit", 1, { ...base, name: "Updated cafe", instagram: "@field.test" });
  assert.equal(directory.catalogue().find((r) => r.id === id).instagram, "https://www.instagram.com/field.test/");
  assert.equal(
    directory.catalogue().find((r) => r.id === id).name,
    "Updated cafe",
  );
  assert.equal(
    (await call("/" + id + "/follow", 3, { follow: true })).following,
    true,
  );
  assert.equal((await call("/" + id, 1)).following, false);
  const duplicate = await call("/add", 3, {
    ...base,
    name: "Updated cafe",
    requestKey: randomUUID(),
  });
  assert.equal(duplicate.matches[0].id, id);
  const snapshotClaim = await call("/" + place.id + "/claim", 1, {
    note: "I manage this storefront.",
    requestKey: randomUUID(),
  });
  await call("/review/" + snapshotClaim.id, 2, { decision: "approved" });
  await call("/" + place.id + "/edit", 1, {
    ...place,
    type: "venue",
    address: "New sandbox address",
    website: "",
    instagram: "",
  });
  assert.equal(directory.catalogue().find((r) => r.id === place.id).lat, null);
  assert.deepEqual(
    directory.snapshotCatalogue().find((r) => r.id === place.id),
    place,
  );
  assert.equal(JSON.stringify(directory.catalogue()).includes(add.note), false);
});
