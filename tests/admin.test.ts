import assert from "node:assert/strict";
import { test } from "node:test";
import { randomBytes, randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { POST } from "../src/app/api/admin/[action]/route";
import { POST as submit } from "../src/app/api/order/route";
import { db } from "../src/server/db";
import { sessionCookie, challengeCookie } from "../src/server/cookies";
import { hashPassword, passwordMatches } from "../src/server/password";

const origin = "https://shop.example";
async function call(action: string, body: object, cookie = "", from = origin) {
  const request = new NextRequest(origin + "/api/admin/" + action, {
    method: "POST", body: JSON.stringify(body),
    headers: { host: "shop.example", origin: from, "content-type": "application/json", cookie },
  });
  return POST(request, { params: Promise.resolve({ action }) });
}

test("admin mutations require a session and same-origin JSON", async () => {
  assert.equal((await call("order", {})).status, 401);
  assert.equal((await call("product", {})).status, 401);
  assert.equal((await call("login", {}, "", "https://other.example")).status, 403);
  assert.equal((await call("verify", { code: "000000" })).status, 401);
});

test("server stores a salted password hash", async () => {
  const password = randomBytes(30).toString("hex");
  const hash = await hashPassword(password);
  assert.notEqual(hash, await hashPassword(password));
  assert.equal(await passwordMatches(password, hash), true);
  assert.equal(await passwordMatches(password + "!", hash), false);
});

const url = process.env.TEST_DATABASE_URL;
test("PostgreSQL: private Telegram challenge, attempts, expiry, session, orders and logout", {
  skip: !url && "Set TEST_DATABASE_URL to a dedicated, migrated local test database",
}, async t => {
  assert.ok(url && ["localhost", "127.0.0.1"].includes(new URL(url).hostname));
  process.env.DATABASE_URL = url;
  process.env.ADMIN_BOT_TOKEN = "mock-auth";
  process.env.TELEGRAM_BOT_TOKEN = "mock-orders";
  process.env.TELEGRAM_CHAT_ID = "-100";
  const password = randomBytes(30).toString("hex");
  const credentials = { email: randomUUID() + "@example.test", password };
  const telegramId = String(Math.floor(Math.random() * 1e9) + 1);
  const admin = await db().admin.create({ data: {
    email: credentials.email, telegramId, passwordHash: await hashPassword(password),
  } });
  const orderId = randomUUID();
  t.after(async () => {
    await db().admin.delete({ where: { id: admin.id } });
    await db().customerOrder.deleteMany({ where: { id: orderId } });
    await db().$disconnect();
  });
  let code = "", failure = false, notifications = 0;
  const telegram = t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const body = JSON.parse(String(init?.body));
    if (String(input).includes("mock-auth/")) {
      assert.equal(body.chat_id, telegramId);
      assert.equal(body.protect_content, true);
      code = body.text.match(/\b\d{6}\b/)[0];
      return Response.json({ ok: !failure, result: { chat: { id: Number(telegramId), type: "private" } } });
    }
    assert.equal(body.chat_id, "-100");
    notifications++;
    return Response.json({ ok: true });
  });
  const resetCooldown = () => db().admin.update({ where: { id: admin.id }, data: { lastSentAt: null } });
  const attempt = async () => {
    await resetCooldown();
    const response = await call("login", credentials);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { step: "verify" });
    assert.equal(response.cookies.get(sessionCookie), undefined);
    const cookie = response.cookies.get(challengeCookie)!;
    assert.ok(cookie.httpOnly && cookie.sameSite === "strict");
    return challengeCookie + "=" + cookie.value;
  };
  assert.equal((await call("login", { ...credentials, password: "incorrect" })).status, 401);
  assert.equal(telegram.mock.callCount(), 0);
  failure = true;
  assert.equal((await call("login", credentials)).status, 503);
  assert.equal(await db().challenge.count({ where: { adminId: admin.id } }), 0);
  failure = false;
  const first = await attempt();
  assert.equal((await call("order", {}, first)).status, 401);
  assert.equal((await call("verify", { code })).status, 401);
  const wrongCode = String((Number(code) + 1) % 1000000).padStart(6, "0");
  for (let i = 0; i < 5; i++) assert.equal((await call("verify", { code: wrongCode }, first)).status, 401);
  assert.equal((await call("verify", { code }, first)).status, 401);
  const expired = await attempt();
  await db().challenge.update({ where: { adminId: admin.id }, data: { expiresAt: new Date(0) } });
  assert.equal((await call("verify", { code }, expired)).status, 401);
  const third = await attempt();
  const both = await Promise.all([call("verify", { code }, third), call("verify", { code }, third)]);
  assert.deepEqual(both.map(item => item.status).sort(), [200, 401]);
  const session = both.find(item => item.status === 200)!.cookies.get(sessionCookie)!;
  assert.ok(session.httpOnly && session.sameSite === "strict");
  const cookie = sessionCookie + "=" + session.value;
  assert.equal((await call("login", credentials)).status, 429);
  assert.equal((await call("login", credentials)).status, 429);

  const order = { id: orderId, demo: false, name: "Демо", phone: "+996 000 000 000",
    items: [{ id: "setup", qty: 2 }], total: 2400 };
  const checkout = (data: object) => submit(new Request(origin + "/api/order", {
    method: "POST", body: JSON.stringify(data), headers: { "content-type": "application/json" },
  }));
  process.env.SHOP_MODE = "demo";
  assert.equal((await checkout({ ...order, demo: true })).status, 200);
  assert.equal(await db().customerOrder.count({ where: { id: orderId } }), 0);
  process.env.SHOP_MODE = "telegram";
  assert.equal((await checkout(order)).status, 200);
  assert.equal((await checkout(order)).status, 200);
  assert.equal((await checkout({ ...order, name: "Другой клиент" })).status, 400);
  assert.equal(notifications, 1);
  const update = { id: orderId, status: "PROCESSING" };
  assert.equal((await call("order", update, cookie)).status, 200);
  const saved = await db().customerOrder.findUniqueOrThrow({ where: { id: orderId } });
  assert.equal(saved.status, "PROCESSING");
  assert.equal(saved.notified, true);
  assert.equal((await call("logout", {}, cookie)).status, 200);
  assert.equal((await call("order", update, cookie)).status, 401);
});
