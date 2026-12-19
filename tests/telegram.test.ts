import { test } from "node:test";
import assert from "node:assert/strict";
import { adminProfile } from "../scripts/admin-profile";
import { checkPrivateChat } from "../src/server/telegram";

test("rejects swapped ID and token without echoing either value", () => {
  const token = "123456:" + "x".repeat(32);
  const env = { ADMIN_EMAIL: "example@example.test", ADMIN_TELEGRAM_ID: token, ADMIN_TELEGRAM_USERNAME: "678912" };
  const profile = adminProfile(env);
  assert.equal(profile.errors?.length, 3);
  assert.ok(!JSON.stringify(profile).includes(token));
  assert.ok(!JSON.stringify(profile).includes("678912"));
  const correct = adminProfile({ ...env, ADMIN_TELEGRAM_ID: "678912", ADMIN_TELEGRAM_USERNAME: "" });
  assert.equal(correct.data?.telegramId, "678912");
});

test("Telegram preflight only reads bot and chat metadata and checks private recipient", async t => {
  const mock = t.mock.method(globalThis, "fetch", async (url: RequestInfo | URL) =>
    Response.json({ ok: true, result: String(url).endsWith("/getMe") ? { is_bot: true } : { type: "private", id: 123 } }));
  assert.equal(await checkPrivateChat("mock", "123"), null);
  assert.deepEqual(mock.mock.calls.map(call => String(call.arguments[0]).split("/").pop()), ["getMe", "getChat"]);
  assert.match(await checkPrivateChat("mock", "124") || "", /личный чат/);
  mock.mock.mockImplementation(async () => { throw Error("hidden"); });
  assert.doesNotMatch(await checkPrivateChat("mock", "123") || "", /hidden/);
});
