// Never print Telegram's token-bearing URL, response body or raw network errors.
async function callTelegram(token: string, action: "getMe" | "getChat" | "sendMessage", body: object) {
  try {
    const response = await fetch("https://api.telegram.org/bot" + token + "/" + action, {
      method: "POST", cache: "no-store", redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body), signal: AbortSignal.timeout(8000),
    });
    const data = await response.json();
    return { status: response.status, result: response.ok && data.ok === true ? data.result ?? true : null };
  } catch {
    return null;
  }
}

export async function checkPrivateChat(token: string, chatId: string) {
  const me = await callTelegram(token, "getMe", {});
  const offline = "Нет ответа от Telegram. Проверьте доступ к api.telegram.org.";
  if (!me) return offline;
  if (!me.result?.is_bot) return "Telegram не подтвердил бота. Проверьте секрет ADMIN_BOT_TOKEN.";
  const chat = await callTelegram(token, "getChat", { chat_id: chatId });
  if (!chat) return offline;
  if (chat.status === 400) return "Чат не найден. Нажмите «Старт» в личном чате с ботом и проверьте ADMIN_TELEGRAM_ID.";
  if (chat.result?.type !== "private" || String(chat.result.id) !== chatId) return "Telegram не подтвердил личный чат.";
  return null;
}

export async function sendTelegram(token: string, chatId: string, text: string, privateOnly = false) {
  if (privateOnly && !/^[1-9]\d{0,15}$/.test(chatId)) return false;
  const response = await callTelegram(token, "sendMessage", { chat_id: chatId, text, protect_content: privateOnly });
  const result = response?.result;
  return !!result && (!privateOnly || (result.chat?.type === "private" && String(result.chat.id) === chatId));
}
