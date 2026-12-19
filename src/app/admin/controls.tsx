"use client";

import { useState } from "react";
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, LogOut, Mail, Send, ShieldCheck, Wrench } from "lucide-react";
import type { Item } from "@/shop/types";
import type { OrderStatus } from "@/generated/prisma/enums";
import { Photo } from "@/shop/Controls";

const errors: Record<string, string> = {
  credentials: "Проверьте почту и пароль.",
  limited: "Слишком много запросов. Повторите попытку через несколько минут.",
  unavailable: "Сервис временно недоступен. Проверьте настройки базы данных и бота.",
  code: "Код неверный или истёк. После пяти ошибок войдите заново.",
  invalid: "Проверьте введённые данные.",
  expired: "Сеанс завершён. Войдите снова.",
};

async function post(action: string, data: object = {}) {
  try {
    const response = await fetch("/api/admin/" + action, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data), signal: AbortSignal.timeout(25000),
    });
    const result = await response.json();
    if (result.error === "expired") window.location.replace("/admin");
    if (response.ok && (result.ok || result.step === "verify")) return "";
    return errors[result.error] || "Не удалось выполнить действие.";
  } catch {
    return "Нет ответа от сервера. Попробуйте ещё раз.";
  }
}

export function Login({ verify }: { verify: boolean }) {
  const [second, setSecond] = useState(verify);
  const [show, setShow] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    setError("");
    const input = Object.fromEntries(new FormData(event.currentTarget));
    const message = await post(second ? "verify" : "login", input);
    if (message) setError(message);
    else if (second) { window.location.replace("/admin"); return; }
    else { setSecond(true); setShow(false); }
    setPending(false);
  }
  async function back() {
    setPending(true);
    setError(await post("logout"));
    setSecond(false);
    setPending(false);
  }
  return <section className="login-wrap">
    <div className="login-card">
      <div className="step-top"><span className="step-icon">{second ? <Send /> : <ShieldCheck />}</span>
        <div className="step-count">Шаг {second ? 2 : 1} из 2<div><i /><i className={second ? "active" : ""} /></div></div>
      </div>
      <h1>{second ? "Код из Telegram" : "Вход в панель"}</h1>
      <p>{second ? "Введите шестизначный код из личного чата с ботом. Код действует 5 минут." :
        "Введите почту и пароль администратора. Затем подтвердите вход в Telegram."}</p>
      <form key={String(second)} onSubmit={submit} method="post">
        {second ? <label>Одноразовый код
          <input className="code" name="code" type="text" inputMode="numeric" pattern="[0-9]{6}"
            placeholder="000000" autoComplete="one-time-code" maxLength={6} autoFocus required />
        </label> : <>
          <label>Электронная почта
            <span className="field"><Mail /><input name="email" type="email" autoComplete="username"
              placeholder="admin@example.com" required maxLength={254} /></span>
          </label>
          <label>Пароль
            <span className="field"><LockKeyhole /><input name="password" type={show ? "text" : "password"}
              placeholder="Введите пароль" autoComplete="current-password" required maxLength={128} />
              <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Скрыть пароль" : "Показать пароль"}>
                {show ? <EyeOff /> : <Eye />}</button>
            </span>
          </label>
        </>}
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={pending}>
          {pending ? "Проверяем…" : second ? "Войти в панель" : "Получить код"}<ArrowRight />
        </button>
        {second && <button type="button" className="back" onClick={back} disabled={pending}>Вернуться к вводу пароля</button>}
      </form>
    </div>
  </section>;
}

export function Logout() {
  const [error, setError] = useState("");
  return <div><button className="logout" onClick={async () => {
    const result = await post("logout");
    if (result) setError(result); else window.location.replace("/admin");
  }}><LogOut /> Выйти</button>{error && <p role="alert">{error}</p>}</div>;
}

export function ProductEditor({ product }: { product: Item & { available: boolean } }) {
  const [price, setPrice] = useState(String(product.price));
  const [available, setAvailable] = useState(product.available);
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  return <form className="editor" onChange={() => { setSaved(false); setError(""); }} onSubmit={async event => {
    event.preventDefault();
    if (pending) return;
    setPending(true);
    const message = await post("product", { id: product.id, price: Number(price), available });
    setError(message);
    setSaved(!message);
    setPending(false);
  }}>
    <strong>{product.image !== undefined ? <Photo product={product} /> : <Wrench />}{product.name}</strong>
    <label className="price"><input type="number" min="1" max="9999999" required disabled={pending} value={price}
      aria-label={"Цена в сомах · " + product.name} onChange={e => setPrice(e.target.value)} />сом</label>
    <label className="available"><input type="checkbox" checked={available} disabled={pending}
      onChange={e => setAvailable(e.target.checked)} />На витрине</label>
    <button className="save" disabled={pending || saved}>{saved ? <><Check />Сохранено</> : pending ? "Сохраняем…" : "Сохранить"}</button>
    {error && <p role="alert">{error}</p>}
  </form>;
}

const statuses: Record<OrderStatus, string> = {
  NEW: "Новый", PROCESSING: "В работе", DONE: "Выполнен", CANCELLED: "Отменён",
};

export function OrderStatusSelect({ id, initial }: { id: string; initial: OrderStatus }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  return <>
    <select aria-label="Статус заказа" disabled={pending} value={initial} onChange={async event => {
      setPending(true);
      const result = await post("order", { id, status: event.target.value });
      if (!result) { window.location.reload(); return; }
      setError(result);
      setPending(false);
    }}>
      {Object.entries(statuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
    </select>
    {error && <p role="alert">{error}</p>}
  </>;
}
