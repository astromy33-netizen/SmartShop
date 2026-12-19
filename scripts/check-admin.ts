import { config } from "dotenv";
import { adminProfile } from "./admin-profile";
import { checkPrivateChat } from "../src/server/telegram";

config({ path: [".env.local", ".env"], quiet: true });

const profile = adminProfile(process.env);
const bot = process.env.ADMIN_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
if (!profile.data) {
  console.error(profile.errors.join("\n"));
  process.exitCode = 1;
} else if (!bot) {
  console.error("Добавьте секрет ADMIN_BOT_TOKEN.");
  process.exitCode = 1;
} else {
  const error = await checkPrivateChat(bot, profile.data.telegramId);
  if (error) {
    console.error(error);
    process.exitCode = 1;
  } else {
    console.log("Telegram подтвердил бота и личный чат. Сообщения не отправлялись.");
  }
}
