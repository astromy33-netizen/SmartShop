"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="shop" style={{ padding: "12vh 7vw" }}>
    <h2>Страница временно недоступна</h2>
    <p style={{ margin: "18px 0" }}>Не удалось загрузить данные. Попробуйте ещё раз через минуту.</p>
    <button className="action" onClick={reset}>Повторить</button>
  </main>;
}
