import { cookies } from "next/headers";
import { sessionAdmin } from "@/server/auth";
import { challengeCookie, sessionCookie } from "@/server/cookies";
import { db } from "@/server/db";
import { inventory, isDemo } from "@/server/catalog";
import logo from "@/shop/assets/logo.webp";
import { ArrowUpRight, Boxes, ClipboardList, RotateCw } from "lucide-react";
import { Login, Logout, OrderStatusSelect, ProductEditor } from "./controls";
import { money } from "@/shop/catalog";
import "./admin.css";

export const metadata = {
  title: "Управление магазином · Okurmen Shop",
  robots: { index: false, follow: false },
};

export default async function Admin({ searchParams }: { searchParams: Promise<{ tab?: string; page?: string }> }) {
  const jar = await cookies();
  const admin = await sessionAdmin(jar.get(sessionCookie)?.value);
  const params = await searchParams;
  const catalog = params.tab === "catalog";
  const page = Math.max(1, Math.min(100000, Number(params.page) | 0));
  const header = <header className="admin-header">
    <a className="admin-logo" href="/"><img width="42" height="42" src={logo.src} alt="" />Okurmen <span>Shop</span></a>
    <a className="store-link" href="/">В магазин <ArrowUpRight /></a>
    {admin && <Logout />}
  </header>;

  if (!admin) return <main className="admin login-page">
    {header}
    <Login verify={jar.has(challengeCookie)} />
  </main>;

  const [products, total, unread, orders] = await Promise.all([
    inventory(), db().customerOrder.count(), db().customerOrder.count({ where: { status: "NEW" } }),
    catalog ? [] : db().customerOrder.findMany({ orderBy: [{ createdAt: "desc" }, { id: "desc" }], take: 15, skip: (page - 1) * 15 }),
  ]);
  const visible = products.filter(item => item.available).length;
  return <main className="admin dashboard">
    {header}
    <section className="workspace">
      <div className="admin-title">
        <div><h1>Управление магазином</h1>
          <p>{admin.email}{admin.telegramUsername && " · @" + admin.telegramUsername}</p>
        </div>
        <span className="mode">{isDemo() ? "Демо-режим" : "Приём заказов"}</span>
      </div>
      <nav aria-label="Разделы панели">
        <a href="/admin" aria-current={!catalog ? "page" : undefined}><ClipboardList />Заказы <b>{total}</b></a>
        <a href="/admin?tab=catalog" aria-current={catalog ? "page" : undefined}><Boxes />Каталог <b>{products.length}</b></a>
      </nav>
      <section className="admin-panel">
        {catalog ? <>
          <h2>Ноутбуки и услуги</h2>
          <p>На витрине {visible} из {products.length}. После сохранения обновите страницу магазина, чтобы увидеть изменения.</p>
          <div className="product-list">
            {products.map(product => <ProductEditor key={product.id} product={product} />)}
          </div>
        </> : <>
          <div className="list-header"><h2>Заказы <span>Новых · {unread}</span></h2>
            <a href="/admin"><RotateCw /> Обновить</a>
          </div>
          {isDemo() && <p>Пробные заказы не сохраняются и не отправляются в Telegram.</p>}
          {!orders.length && <div className="no-orders"><ClipboardList /><h3>Заказов пока нет</h3>
            <p>Здесь появятся заявки покупателей из магазина.</p></div>}
          {orders.map(order => <article key={order.id} className="order-entry">
            <div className="order-details">
              <small>№ {order.id.slice(0, 8)} · {order.createdAt.toLocaleString("ru-RU", { timeZone: "Asia/Bishkek" })} · Бишкек</small>
              <h3>{order.name} · <a href={"tel:" + order.phone.replace(/[^+0-9]/g, "")}>{order.phone}</a></h3>
              <p>{order.fulfillment === "delivery" ? "Доставка · " + order.address : "Самовывоз"}</p>
              {(order.items as {id: string; name: string; qty: number; price: number}[]).map(row =>
                <div key={row.id}>{row.name} × {row.qty} · {money(row.price * row.qty)}</div>)}
              {!order.notified && <strong className="warning">Нет подтверждения отправки в Telegram</strong>}
            </div>
            <div className="order-summary"><b>{money(order.total)}</b>
              <OrderStatusSelect id={order.id} initial={order.status} />
            </div>
          </article>)}
          <div className="pager">
            {page > 1 && <a href={"/admin?page=" + (page - 1)}>← Назад</a>}
            {page * 15 < total && <a href={"/admin?page=" + (page + 1)}>Далее →</a>}
          </div>
        </>}
      </section>
    </section>
  </main>;
}
