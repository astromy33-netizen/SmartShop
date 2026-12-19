import { config } from "dotenv";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { z } from "zod";
import { db } from "../src/server/db";
import { adminProfile } from "./admin-profile";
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
  const profile = adminProfile(process.env);
  if (!profile.data) {
    console.error(profile.errors.join("\n"));
    process.exitCode = 1;
    return;
  }
  if (!process.env.DATABASE_URL) {
    console.error("Для создания администратора укажите DATABASE_URL.");
    process.exitCode = 1;
    return;
  }
  const { email, telegramId, telegramUsername } = profile.data;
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
