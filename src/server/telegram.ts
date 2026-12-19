// Neither Telegram's token-bearing URL nor its response belongs in logs or browser errors.
export async function sendTelegram(token: string, chatId: string, text: string, privateOnly = false) {
  if (privateOnly && !/^[1-9]\d{0,15}$/.test(chatId)) return false;
  try {
    const response = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "POST", cache: "no-store", redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, protect_content: privateOnly }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return false;
    const { ok, result } = await response.json();
    return ok === true && (!privateOnly ||
      (result?.chat?.type === "private" && String(result.chat.id) === chatId));
  } catch {
    return false;
  }
}
