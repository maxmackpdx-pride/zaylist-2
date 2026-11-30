import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import express from "express";
import Database from "better-sqlite3";
import { installAuth, signupCount } from "../server/auth.js";

test("device confirmation, recovery, suspension and signup counts stay bound to the account", async (t) => {
  const db = new Database(":memory:");
  const app = express();
  app.use(express.json());
  installAuth(app, db);
  const server = await new Promise((resolve) => {
    const listener = app.listen(0, "127.0.0.1", () => resolve(listener));
  });
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    db.close();
  });
  const base = "http://127.0.0.1:" + server.address().port;
  async function call(path, cookie = "", body) {
    return fetch(base + path, {
      method: body === undefined ? "GET" : "POST",
      headers: { Cookie: cookie, "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  }
  const cookies = (response) =>
    response.headers
      .getSetCookie()
      .map((line) => line.split(";")[0])
      .join("; ");
  async function register(handle) {
    const result = await call("/api/auth/register", "", {
      handle,
      email: handle + "@example.test",
      password: "test password 1",
      role: "owner",
    });
    assert.equal(result.status, 201);
    const { account } = await result.json();
    assert.equal(account.role, "guest");
    return { cookie: cookies(result), id: account.id };
  }
  const member = await register("member");
  const owner = await register("owner");
  db.prepare("UPDATE accounts SET role='owner' WHERE id=?").run(owner.id);
  const end = Date.now();
  db.prepare("UPDATE accounts SET created_at=? WHERE id=?").run(
    end - 90 * 86400000,
    owner.id,
  );
  assert.equal(signupCount(db, end), 1);
  assert.equal(signupCount(db, end - 90 * 86400000), 1);

  const qr = await call("/api/auth/qr/session", "", {});
  const device = cookies(qr);
  const session = await qr.json();
  const challenge = new URL(session.payload).hash.slice(
    "#confirm-device=".length,
  );
  const status = "/api/auth/qr/session/" + session.sessionId + "/status";
  assert.deepEqual(await (await call(status, device)).json(), {
    status: "waiting",
  });
  assert.deepEqual(await (await call(status)).json(), { status: "expired" });
  assert.equal(
    (await call("/api/auth/qr/scan", "", { challenge })).status,
    200,
  );
  assert.equal(
    (await call("/api/auth/qr/confirm", "", { challenge })).status,
    401,
  );
  assert.equal(
    (await call("/api/auth/qr/confirm", member.cookie, { challenge })).status,
    200,
  );
  const confirmed = await call(status, device);
  assert.deepEqual(await confirmed.json(), { status: "confirmed" });
  const desktop = cookies(confirmed);
  assert.equal(
    (await (await call("/api/auth/me", desktop)).json()).account.id,
    member.id,
  );
  assert.deepEqual(await (await call(status, device)).json(), {
    status: "expired",
  });

  const moderation = "/api/sandbox/admin/accounts";
  const suspension = { handle: "member", reason: "Sandbox test" };
  assert.equal(
    (await call(moderation + "/suspend", member.cookie, suspension)).status,
    403,
  );
  assert.equal(
    (await call(moderation + "/suspend", owner.cookie, suspension)).status,
    200,
  );
  assert.equal(
    (await (await call("/api/auth/me", member.cookie)).json()).account,
    null,
  );
  assert.equal(
    (
      await call("/api/auth/suspension-appeal", member.cookie, {
        body: "Please review this test suspension.",
      })
    ).status,
    200,
  );
  const [appeal] = await (
    await call(moderation + "/appeals", owner.cookie)
  ).json();
  assert.equal(
    (
      await call(moderation + "/appeals/" + appeal.id, owner.cookie, {
        decision: "restore",
      })
    ).status,
    200,
  );
  assert.equal(
    (await (await call("/api/auth/me", member.cookie)).json()).account.id,
    member.id,
  );

  const rawToken = "fixture-reset-token";
  db.prepare("INSERT INTO password_resets VALUES(?,?,?)").run(
    createHash("sha256").update(rawToken).digest("hex"),
    member.id,
    Date.now() + 60000,
  );
  const reset = { token: rawToken, password: "changed test password" };
  assert.equal((await call("/api/auth/password/reset", "", reset)).status, 200);
  assert.equal((await call("/api/auth/password/reset", "", reset)).status, 410);
  for (const cookie of [member.cookie, desktop])
    assert.equal(
      (await (await call("/api/auth/me", cookie)).json()).account,
      null,
    );
});
