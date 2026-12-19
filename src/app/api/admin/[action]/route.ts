import { NextRequest } from "next/server";
import { z } from "zod";
import { login, verify, logout, sessionAdmin, challengeLifetime, sessionLifetime } from "@/server/auth";
import { sessionCookie, challengeCookie, cookieOptions } from "@/server/cookies";
import { db } from "@/server/db";
import { readJson, reply } from "@/server/http";
import { catalog } from "@/shop/catalog";
import { OrderStatus } from "@/generated/prisma/enums";

const credentials = z.object({ email: z.string().trim().toLowerCase().max(254).pipe(z.email()), password: z.string().min(1).max(128) });
const otp = z.object({ code: z.string().regex(/^\d{6}$/) });
const product = z.object({
  id: z.string().refine(id => catalog.some(item => item.id === id)),
  price: z.number().int().min(1).max(9999999), available: z.boolean(),
});
const status = z.object({ id: z.uuid(), status: z.enum(OrderStatus) });

function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;
  return origin === "https://" + host ||
    (origin === "http://" + host && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host));
}

export async function POST(request: NextRequest, context: { params: Promise<{ action: string }> }) {
  if (!sameOrigin(request)) return reply({ error: "origin" }, 403);
  const { action } = await context.params;
  const input = await readJson(request);
  if (!input) return reply({ error: "invalid" }, 400);
  const challenge = request.cookies.get(challengeCookie)?.value;
  const session = request.cookies.get(sessionCookie)?.value;
  try {
    if (action === "login") {
      const parsed = credentials.safeParse(input);
      if (!parsed.success) return reply({ error: "credentials" }, 401);
      const result = await login(parsed.data.email, parsed.data.password);
      if (result.error) {
        return reply({ error: result.error }, { credentials: 401, limited: 429, unavailable: 503 }[result.error]);
      }
      const response = reply({ step: "verify" });
      response.cookies.set(challengeCookie, result.token, cookieOptions(challengeLifetime));
      return response;
    }
    if (action === "verify") {
      const parsed = otp.safeParse(input);
      const token = parsed.success && await verify(challenge, parsed.data.code);
      if (!token) return reply({ error: "code" }, 401);
      const response = reply({ ok: true });
      response.cookies.set(challengeCookie, "", cookieOptions(0));
      response.cookies.set(sessionCookie, token, cookieOptions(sessionLifetime));
      return response;
    }
    if (action === "logout") {
      await logout(session, challenge);
      const response = reply({ ok: true });
      for (const name of [sessionCookie, challengeCookie]) response.cookies.set(name, "", cookieOptions(0));
      return response;
    }
    if (!await sessionAdmin(session)) return reply({ error: "expired" }, 401);
    if (action === "product") {
      const parsed = product.safeParse(input);
      if (!parsed.success) return reply({ error: "invalid" }, 400);
      const { id, ...data } = parsed.data;
      await db().productSetting.upsert({ where: { id }, create: parsed.data, update: data });
      return reply({ ok: true });
    }
    if (action === "order") {
      const parsed = status.safeParse(input);
      if (!parsed.success) return reply({ error: "invalid" }, 400);
      const { id, status: next } = parsed.data;
      const result = await db().customerOrder.updateMany({ where: { id }, data: { status: next } });
      return result.count ? reply({ ok: true }) : reply({ error: "missing" }, 404);
    }
    return reply({ error: "missing" }, 404);
  } catch {
    return reply({ error: "unavailable" }, 503);
  }
}
