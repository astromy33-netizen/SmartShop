import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { orderText } from "@/shop/checkout";
import { inventory, isDemo } from "@/server/catalog";
import { readJson, reply } from "@/server/http";
import { sendTelegram } from "@/server/telegram";
import { db } from "@/server/db";

const input = z.object({
  id: z.uuid().optional(), demo: z.boolean(), name: z.string().trim(), phone: z.string().trim(),
  fulfillment: z.enum(["pickup", "delivery"]).default("pickup"), address: z.string().trim().optional(),
  items: z.array(z.object({ id: z.string(), qty: z.number().int() })), total: z.number().int().optional(),
});

export function GET() {
  return reply({ demo: isDemo() });
}

export async function POST(request: Request) {
  const parsed = input.safeParse(await readJson(request));
  if (!parsed.success) return reply({ error: "invalid" }, 400);
  const data = parsed.data;
  const demo = isDemo();
  if (demo !== data.demo) return reply({ error: "mode" }, 409);
  const bot = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  try {
    const products = (await inventory()).filter(product => product.available);
    const text = orderText(data, products);
    if (!text) return reply({ error: "invalid" }, 400);
    if (demo) return reply({ demo, text });
    if (!bot || !chat) return reply({ error: "configuration" }, 503);
    if (!data.id || !data.total) return reply({ error: "invalid" }, 400);
    const { id, name, phone, fulfillment, total } = data;
    const address = fulfillment === "delivery" ? data.address! : null;
    const items = data.items.map(row => {
      const product = products.find(item => item.id === row.id)!;
      return { ...row, name: product.name, price: product.price };
    });
    // Store once before sending. A timed-out retry must not duplicate a sale or a message.
    const order = { id, name, phone, fulfillment, total, address, items };
    const saved = await db().customerOrder.createMany({ data: [order], skipDuplicates: true });
    if (saved.count) {
      const delivered = await sendTelegram(bot, chat, text + "\n№ " + id);
      if (delivered) await db().customerOrder.update({ where: { id }, data: { notified: true } });
    } else {
      const existing = await db().customerOrder.findUnique({
        where: { id },
        select: { id: true, name: true, phone: true, fulfillment: true, total: true, address: true, items: true },
      });
      if (!isDeepStrictEqual(order, existing)) return reply({ error: "invalid" }, 400);
    }
    // PostgreSQL is the order inbox. Failed notifications are flagged to the administrator.
    return reply({ demo: false, id });
  } catch {
    return reply({ error: "unavailable" }, 503);
  }
}
