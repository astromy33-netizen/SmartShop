import { test } from "node:test";
import assert from "node:assert/strict";
import { GET, POST } from "../src/app/api/order/route";
delete process.env.DATABASE_URL;

const sample = {
  demo: true,
  name: "Тест Демо",
  phone: "+996 000 000 000",
  items: [{ id: "air-m2", qty: 2, price: 1 }, { id: "setup", qty: 1 }],
};

async function request(body: unknown, method = "POST") {
  const response = method === "GET" ? GET() : await POST(new Request("http://localhost/api/order", {
    method, headers: { "content-type": "application/json" }, body: JSON.stringify(body),
  }));
  return { status: response.status, data: await response.json() };
}

test("demo totals come from the catalog and never reach Telegram", async t => {
  delete process.env.SHOP_MODE;
  const fetch = t.mock.method(globalThis, "fetch", () => { throw Error("unexpected"); });
  assert.deepEqual((await request(null, "GET")).data, { demo: true });
  const { status, data } = await request(sample);
  assert.equal(status, 200);
  assert.equal(data.demo, true);
  assert.equal(data.text.split("\n")[0], "🛒 techno.bulak");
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

test("live orders require PostgreSQL and never deliver a demo submission", async t => {
  process.env.SHOP_MODE = "telegram";
  const fetch = t.mock.method(globalThis, "fetch", () => { throw Error("unexpected"); });
  assert.equal((await request(sample)).status, 409);
  assert.equal((await request({ ...sample, demo: false })).status, 503);
  assert.equal(fetch.mock.callCount(), 0);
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
