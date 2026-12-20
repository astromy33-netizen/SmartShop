import { brand } from "../shop/brand";
import { createHash, createHmac, randomBytes, randomInt } from "node:crypto";
import { db } from "./db";
import { passwordMatches } from "./password";
import { sendTelegram } from "./telegram";

export const challengeLifetime = 300;
export const sessionLifetime = 8 * 3600;
const randomToken = () => randomBytes(32).toString("hex");
const digest = (token: string) => createHash("sha256").update(token).digest("hex");
// The browser holds the random key in an HttpOnly cookie. A database dump alone
// cannot be used to enumerate six-digit codes.
const codeMac = (token: string, code: string) => createHmac("sha256", token).update(code).digest("hex");
const validToken = (value?: string): value is string => !!value && /^[0-9a-f]{64}$/.test(value);

async function allowed(key: string, limit: number, seconds: number) {
  // One atomic counter per time window, shared across all Vercel instances.
  const [row] = await db().$queryRaw<{count: number}[]>`
    INSERT INTO "LoginQuota" ("key","count","resetsAt")
    VALUES (${key}, 1, NOW() + ${seconds} * INTERVAL '1 second')
    ON CONFLICT ("key") DO UPDATE SET
      "count" = CASE WHEN "LoginQuota"."resetsAt" <= NOW() THEN 1 ELSE "LoginQuota"."count" + 1 END,
      "resetsAt" = CASE WHEN "LoginQuota"."resetsAt" <= NOW() THEN EXCLUDED."resetsAt" ELSE "LoginQuota"."resetsAt" END
    RETURNING "count"`;
  return row.count <= limit;
}

export async function login(email: string, password: string) {
  const bot = process.env.ADMIN_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
  if (!bot || !process.env.DATABASE_URL) return { error: "unavailable" } as const;
  if (!await allowed("login", 24, 60) || !await allowed("email:" + digest(email), 6, 300)) {
    return { error: "limited" } as const;
  }
  const admin = await db().admin.findUnique({ where: { email } });
  if (!await passwordMatches(password, admin?.passwordHash) || !admin) return { error: "credentials" } as const;

  const token = randomToken();
  const code = randomInt(0, 1_000_000).toString().padStart(6, "0");
  const now = new Date();
  const challenge = {
    digest: digest(token), codeMac: codeMac(token, code), remaining: 5,
    expiresAt: new Date(now.getTime() + challengeLifetime * 1000),
  };
  const issued = await db().$transaction(async tx => {
    const result = await tx.admin.updateMany({
      where: { id: admin.id, passwordHash: admin.passwordHash,
        OR: [{ lastSentAt: null }, { lastSentAt: { lt: new Date(now.getTime() - 60000) } }] },
      data: { lastSentAt: now },
    });
    if (!result.count) return false;
    await tx.challenge.upsert({
      where: { adminId: admin.id }, create: { ...challenge, adminId: admin.id }, update: challenge,
    });
    await tx.adminSession.deleteMany({ where: { expiresAt: { lte: now } } });
    await tx.loginQuota.deleteMany({ where: { resetsAt: { lte: now } } });
    return true;
  });
  if (!issued) return { error: "limited" } as const;
  const sent = await sendTelegram(bot, admin.telegramId,
    brand.name + " · Код входа в панель администратора: " + code +
    "\nДействует 5 минут. Никому не сообщайте код. Если вы не запрашивали вход, смените пароль.", true);
  if (!sent) {
    await db().challenge.deleteMany({ where: { digest: challenge.digest } });
    return { error: "unavailable" } as const;
  }
  return { token } as const;
}

export async function verify(token: string | undefined, code: string) {
  if (!validToken(token) || !/^\d{6}$/.test(code)) return null;
  const active = { digest: digest(token), expiresAt: { gt: new Date() }, remaining: { gt: 0 } };
  return db().$transaction(async tx => {
    const challenge = await tx.challenge.findFirst({ where: active, select: { adminId: true } });
    if (!challenge) return null;
    // Atomically consume the matching challenge. Concurrent requests cannot reuse a code.
    const consumed = await tx.challenge.deleteMany({ where: { ...active, codeMac: codeMac(token, code) } });
    if (!consumed.count) {
      await tx.challenge.updateMany({ where: active, data: { remaining: { decrement: 1 } } });
      return null;
    }
    const session = randomToken();
    await tx.adminSession.create({ data: {
      digest: digest(session), adminId: challenge.adminId, expiresAt: new Date(Date.now() + sessionLifetime * 1000),
    } });
    return session;
  });
}

export async function sessionAdmin(token?: string) {
  if (!validToken(token) || !process.env.DATABASE_URL) return null;
  const session = await db().adminSession.findFirst({
    where: { digest: digest(token), expiresAt: { gt: new Date() } },
    select: { admin: { select: { email: true, telegramUsername: true } } },
  });
  return session?.admin ?? null;
}

export async function logout(session?: string, challenge?: string) {
  if (validToken(session)) await db().adminSession.deleteMany({ where: { digest: digest(session) } });
  if (validToken(challenge)) await db().challenge.deleteMany({ where: { digest: digest(challenge) } });
}
