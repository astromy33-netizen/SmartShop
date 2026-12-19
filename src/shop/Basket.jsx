import { useState } from "react";
import { ClipboardCheck, Minus, Plus, Send, Trash2, Wrench } from "lucide-react";
import { catalog, maxQuantity, money } from "./catalog";
import { Modal, Photo } from "./Controls";

export default function Basket({ t, cart, update, close, demo, language, clear }) {
  const [checkout, setCheckout] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const products = catalog.filter(item => cart[item.id]);
  const total = products.reduce((sum, item) => sum + item.price * cart[item.id], 0);

  async function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const items = products.map(({ id }) => ({ id, qty: cart[id] }));
    setPending(true);
    setFailed(false);
    try {
      const response = await fetch("/api/order", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, items, demo }),
      });
      const result = await response.json();
      if (!response.ok || result.demo !== demo) throw new Error();
      setReceipt(result);
      clear();
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  if (receipt) return (
    <Modal t={t} title={demo ? t.demo : t.sent} close={close}>
      <ClipboardCheck className="result-icon" />
      <p>{demo ? t.preview : t.sentNote}</p>
      {demo && <pre>{receipt.text}</pre>}
      <button className="action wide" onClick={close}>{t.close}</button>
    </Modal>
  );

  return (
    <Modal t={t} title={t.cart} close={() => { if (!pending) close(); }}>
      {!products.length ? <p>{t.empty}</p> : <>
        {products.map(item => {
          const qty = cart[item.id];
          return <div key={item.id} className="row order-line">
            {item.image !== undefined ? <Photo product={item} /> : <Wrench />}
            <div className="line-name">
              <strong>{language === "kg" && item.kg ? item.kg : item.name}</strong>
              <p>{money(qty * item.price)}</p>
            </div>
            {checkout ? <span>× {qty}</span> : <>
              <div className="qty">
                <button disabled={qty === 1} aria-label={"− " + item.name} onClick={() => update(item.id, qty - 1)}><Minus /></button>
                {qty}
                <button disabled={qty >= maxQuantity} aria-label={"+ " + item.name} onClick={() => update(item.id, qty + 1)}><Plus /></button>
              </div>
              <button aria-label={t.remove + " " + item.name} onClick={() => update(item.id, 0)}><Trash2 /></button>
            </>}
          </div>;
        })}
        <div className="row"><strong>{t.total}</strong><b>{money(total)}</b></div>
        {checkout ? (
          <form className="shop-fields" onSubmit={submit}>
            {demo && <p className="demo-note"><strong>{t.demo}.</strong> {t.demoNote}</p>}
            <label>{t.name}<input name="name" minLength="2" maxLength="60" required autoComplete={demo ? "off" : "name"} /></label>
            <label>{t.phone}<input name="phone" type="tel" required pattern="[+]?[0-9 \(\)\-]{7,24}" placeholder="+996 000 000 000" autoComplete={demo ? "off" : "tel"} /></label>
            {failed && <p role="alert">{t.failed}</p>}
            <button className="action" disabled={pending}><Send />{pending ? "…" : demo ? t.preview : t.send}</button>
            <button type="button" disabled={pending} onClick={() => setCheckout(false)}>{t.back}</button>
          </form>
        ) : <button className="action wide" onClick={() => setCheckout(true)}>{t.checkout}</button>}
      </>}
    </Modal>
  );
}
