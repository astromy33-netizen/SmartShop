import { orderText } from "../src/shop/checkout.js";

async function readBody(req) {
  if (req.body !== undefined) return req.body;
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 4096) throw new Error("Request too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString());
}

// Vercel function, also mounted by Vite for local development and preview.
export default async function order(req, res) {
  const { SHOP_MODE, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  const demo = SHOP_MODE !== "telegram";
  function reply(status, payload) {
    res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify(payload));
  }

  if (req.method === "GET") return reply(200, { demo });
  if (req.method !== "POST") return reply(405, { error: "method" });
  if (req.headers["content-type"]?.split(";")[0] !== "application/json") {
    return reply(415, { error: "json" });
  }

  let data;
  try {
    data = await readBody(req);
  } catch {
    return reply(400, { error: "json" });
  }
  // Never deliver a demo submission, even if the mode changed after page load.
  if (data?.demo !== demo) return reply(409, { error: "mode" });
  const text = orderText(data);
  if (!text) return reply(400, { error: "invalid" });
  if (demo) return reply(200, { demo, text });
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return reply(503, { error: "configuration" });
  try {
    const result = await fetch("https://api.telegram.org/bot" + TELEGRAM_BOT_TOKEN + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
      signal: AbortSignal.timeout(10000),
    });
    if (result.ok && (await result.json()).ok === true) return reply(200, { demo });
  } catch {
    // Telegram URLs include the secret token. Do not log or return upstream errors.
  }
  return reply(502, { error: "delivery" });
}
