import { config } from "dotenv";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { z } from "zod";
import { db } from "../src/server/db";
import { hashPassword } from "../src/server/password";

config({ path: [".env.local", ".env"], quiet: true });

async function readPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  if (!process.stdin.isTTY) throw new Error();
  const silent = new Writable({ write(_chunk, _encoding, done) { done(); } });
  const rl = createInterface({ input: process.stdin, output: silent, terminal: true });
  try {
    process.stdout.write("Пароль администратора (минимум 12 символов): ");
    const password = await rl.question("");
    process.stdout.write("\nПовторите пароль: ");
    if (await rl.question("") !== password) throw new Error();
    return password;
  } finally {
    rl.close();
    process.stdout.write("\n");
  }
}

async function setup() {
  const email = z.email().parse(process.env.ADMIN_EMAIL?.trim().toLowerCase());
  const telegramId = z.string().regex(/^[1-9]\d{0,15}$/).parse(process.env.ADMIN_TELEGRAM_ID);
  const username = process.env.ADMIN_TELEGRAM_USERNAME?.replace(/^@/, "") || null;
  const telegramUsername = z.string().regex(/^\w{1,32}$/).nullable().parse(username);
  const password = z.string().min(12).max(128).refine(s => s.trim().length >= 12).parse(await readPassword());
  const data = { passwordHash: await hashPassword(password), telegramId, telegramUsername, lastSentAt: null };
  await db().$transaction(async tx => {
    const admin = await tx.admin.upsert({ where: { email }, create: { email, ...data }, update: data });
    await tx.challenge.deleteMany({ where: { adminId: admin.id } });
    await tx.adminSession.deleteMany({ where: { adminId: admin.id } });
  });
  console.log("Администратор настроен. Старые сеансы и коды отозваны.");
}

setup().catch(() => {
  console.error("Проверьте почту, пароль, уникальность личного Telegram ID и подключение к базе с миграциями.");
  process.exitCode = 1;
}).finally(async () => { if (process.env.DATABASE_URL) await db().$disconnect(); });
