import { test } from "node:test";
import assert from "node:assert/strict";
import order from "../api/order.js";

const sample = {
  demo: true,
  name: "Тест Демо",
  phone: "+996 000 000 000",
  items: [{ id: "air-m2", qty: 2, price: 1 }, { id: "setup", qty: 1 }],
};

async function request(body, method = "POST") {
  const req = { method, headers: { "content-type": "application/json" }, body };
  const result = {};
  await order(req, {
    writeHead(code) { result.status = code; },
    end(data) { result.data = JSON.parse(data); },
  });
  return result;
}

test("demo totals come from the catalog and never reach Telegram", async t => {
  delete process.env.SHOP_MODE;
  const fetch = t.mock.method(globalThis, "fetch", () => { throw Error("unexpected"); });
  assert.deepEqual((await request(null, "GET")).data, { demo: true });
  const { status, data } = await request(sample);
  assert.equal(status, 200);
  assert.equal(data.demo, true);
  assert.match(data.text, /Итого: 151\s000 сом/);
  assert.equal(fetch.mock.callCount(), 0);
});

test("rejects invalid contacts, duplicate products, unknown IDs and invalid quantities", async () => {
  delete process.env.SHOP_MODE;
  for (const patch of [
    { phone: "-------" }, { name: "A\nB" }, { items: [] },
    { items: [{ id: "wrong", qty: 1 }] }, { items: [...sample.items, ...sample.items] },
    ...[0, 1.2, -1, 11, "2"].map(qty => ({ items: [{ id: "setup", qty }] })),
  ]) assert.equal((await request({ ...sample, ...patch })).status, 400);
});

test("live mode requires explicit consent from a live form and confirms API success", async t => {
  process.env.SHOP_MODE = "telegram";
  delete process.env.TELEGRAM_BOT_TOKEN;
  delete process.env.TELEGRAM_CHAT_ID;
  const live = { ...sample, demo: false };
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({ ok: true }));
  assert.equal((await request(live)).status, 503);
  process.env.TELEGRAM_BOT_TOKEN = "mock-only";
  process.env.TELEGRAM_CHAT_ID = "mock-only";
  assert.equal((await request(sample)).status, 409);
  assert.equal(fetch.mock.callCount(), 0);
  assert.deepEqual(await request(live), { status: 200, data: { demo: false } });
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, "https://api.telegram.org/botmock-only/sendMessage");
  const message = JSON.parse(options.body);
  assert.equal(message.chat_id, "mock-only");
  assert.match(message.text, /Apple MacBook Air M2 × 2/);
  fetch.mock.mockImplementation(async () => Response.json({ ok: false }));
  assert.equal((await request(live)).status, 502);
  fetch.mock.mockImplementation(async () => { throw Error("offline"); });
  assert.equal((await request(live)).status, 502);
});

test("delivery requires an address and does not add an unconfirmed fee", async () => {
  delete process.env.SHOP_MODE;
  const delivery = { ...sample, fulfillment: "delivery", total: 151000 };
  for (const address of [null, "    ", "12345", "Дом\nДругой адрес", "Я".repeat(181)]) {
    assert.equal((await request({ ...delivery, address })).status, 400);
  }
  const { status, data } = await request({ ...delivery, address: "Бишкек, Тестовая 10" });
  assert.equal(status, 200);
  assert.match(data.text, /Доставка по запросу: Бишкек, Тестовая 10/);
  assert.match(data.text, /Итого: 151\s000 сом\nСтоимость доставки не включена/);
});

test("pickup ignores old delivery addresses and rejects stale totals or methods", async () => {
  delete process.env.SHOP_MODE;
  const pickup = { ...sample, fulfillment: "pickup", address: "Старый адрес" };
  const { data } = await request(pickup);
  assert.match(data.text, /Самовывоз/);
  assert.doesNotMatch(data.text, /Старый адрес/);
  for (const patch of [{ total: 10 }, { fulfillment: "unknown" }, { name: ".." }]) {
    assert.equal((await request({ ...sample, ...patch })).status, 400);
  }
});
