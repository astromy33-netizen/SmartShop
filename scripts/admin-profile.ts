import { z } from "zod";

export function adminProfile(env: Record<string, string | undefined>) {
  const email = env.ADMIN_EMAIL?.trim().toLowerCase();
  const telegramId = env.ADMIN_TELEGRAM_ID?.trim();
  const telegramUsername = env.ADMIN_TELEGRAM_USERNAME?.trim().replace(/^@/, "") || null;
  const errors: string[] = [];
  if (/\d{6,}:[\w-]{20,}/.test(telegramId || "")) {
    errors.push("В ADMIN_TELEGRAM_ID обнаружен токен. Отзовите его через BotFather, новый сохраните только в ADMIN_BOT_TOKEN.");
  }
  if (!telegramId || !/^[1-9]\d{0,15}$/.test(telegramId)) {
    errors.push("ADMIN_TELEGRAM_ID должен содержать числовой ID личного чата.");
  }
  if (telegramUsername && (!/^\w{1,32}$/.test(telegramUsername) || /^\d+$/.test(telegramUsername))) {
    errors.push("В ADMIN_TELEGRAM_USERNAME укажите имя пользователя или оставьте поле пустым.");
  }
  if (!z.email().safeParse(email).success) errors.push("Проверьте адрес в ADMIN_EMAIL.");
  if (errors.length || !email || !telegramId) return { errors } as const;
  return { data: { email, telegramId, telegramUsername } } as const;
}
