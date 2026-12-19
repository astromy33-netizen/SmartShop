import { useState } from "react";
import { ArrowLeft, ArrowRight, CircleCheck, Minus, Plus, Send, Store, Trash2, Truck, Wrench } from "lucide-react";
import { catalog, maxQuantity, money } from "./catalog";
import { contactErrors } from "./checkout";
import { Modal, Photo } from "./Controls";

function OrderLines({ products, cart, update, t, language, total }) {
  return <>
    {products.map(item => {
      const qty = cart[item.id];
      const name = language === "kg" && item.kg ? item.kg : item.name;
      return <div key={item.id} className="row order-line basket-line">
        {item.image !== undefined ? <Photo product={item} /> : <Wrench />}
        <div className="line-name">
          <strong>{name}</strong>
          <p>{money(item.price * qty)}</p>
        </div>
        {update ? <>
          <div className="qty">
            <button disabled={qty === 1} aria-label={"− " + name} onClick={() => update(item.id, qty - 1)}><Minus /></button>
            {qty}
            <button disabled={qty >= maxQuantity} aria-label={"+ " + name} onClick={() => update(item.id, qty + 1)}><Plus /></button>
          </div>
          <button className="icon remove-item" aria-label={t.remove + " " + name} onClick={() => update(item.id, 0)}><Trash2 /></button>
        </> : <span>× {qty}</span>}
      </div>;
    })}
    <div className="row" aria-live="polite"><strong>{t.total}</strong><b>{money(total)}</b></div>
  </>;
}

function ContactForm({ t, fields, setFields, demo, back, review }) {
  const [errors, setErrors] = useState({});
  function change(key, value) {
    setFields(current => ({ ...current, [key]: value }));
    setErrors(current => ({ ...current, [key]: null }));
  }
  function input(key, label, maxLength, placeholder, autoComplete) {
    const error = errors[key];
    return <label>{label}
      <input value={fields[key]} onChange={e => change(key, e.target.value)}
        name={key} type={key === "phone" ? "tel" : "text"} required maxLength={maxLength}
        autoComplete={demo ? "off" : autoComplete} placeholder={placeholder}
        aria-invalid={!!error} aria-describedby={error ? key + "-error" : undefined} />
      {error && <small role="alert" id={key + "-error"}>{t[error]}</small>}
    </label>;
  }
  function validate(event) {
    event.preventDefault();
    const invalid = contactErrors(fields);
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) event.currentTarget.elements.namedItem(first).focus();
    else review();
  }
  return <form className="shop-fields" noValidate onSubmit={validate}>
    {demo && <p className="demo-note"><strong>{t.demo}.</strong> {t.demoNote}</p>}
    {input("name", t.name, 60, "", "name")}
    {input("phone", t.phone, 24, "+996 000 000 000", "tel")}
    <fieldset>
      <legend>{t.receive}</legend>
      <div className="fulfillment">
        {["pickup", "delivery"].map(method => <label key={method}>
          <input type="radio" name="fulfillment" value={method} checked={fields.fulfillment === method}
            onChange={() => change("fulfillment", method)} />
          {method === "pickup" ? <Store /> : <Truck />}{t[method]}
        </label>)}
      </div>
    </fieldset>
    {fields.fulfillment === "delivery" ? <>
      {input("address", t.addressLabel, 180, t.addressHint, "street-address")}
      <p className="checkout-hint">{t.deliveryNote}</p>
    </> : <p className="checkout-hint">{t.address} · {t.hours}</p>}
    <button className="action">{t.review}<ArrowRight /></button>
    <button type="button" className="checkout-back" onClick={back}><ArrowLeft />{t.cart}</button>
  </form>;
}

export default function Basket({ t, cart, update, close, demo: initialDemo, language, clear }) {
  // A late mode check must never switch an open demo form to live Telegram delivery.
  const [demo] = useState(initialDemo);
  const [step, setStep] = useState("cart");
  const [fields, setFields] = useState({ name: "", phone: "", fulfillment: "pickup", address: "" });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState(null);
  const products = catalog.filter(item => cart[item.id]);
  const total = products.reduce((sum, item) => sum + item.price * cart[item.id], 0);
  const delivery = fields.fulfillment === "delivery";
  const summary = { products, cart, language, t, total };

  async function submit() {
    if (pending) return;
    const items = products.map(({ id }) => ({ id, qty: cart[id] }));
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/order", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, address: delivery ? fields.address : undefined, items, demo, total }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 409) return setError(t.modeChanged);
      const result = await response.json();
      if (!response.ok || result.demo !== demo || (demo && !result.text)) throw new Error();
      setReceipt({ ...result, total });
      clear();
    } catch {
      setError(t.failed);
    } finally {
      setPending(false);
    }
  }

  if (receipt) return (
    <Modal t={t} title={receipt.demo ? t.completed : t.sent} close={close}>
      <div className="receipt" role="status">
        <CircleCheck className="result-icon" />
        <b>{money(receipt.total)}</b>
        <p>{receipt.demo ? t.noCharge : t.sentNote}</p>
      </div>
      {receipt.demo && <details className="message-preview" open>
        <summary>{t.preview}</summary><pre>{receipt.text}</pre>
      </details>}
      <button className="action wide" onClick={close}>{t.continueShopping}</button>
    </Modal>
  );

  const titles = { cart: t.cart, details: t.details, review: t.reviewTitle };
  return (
    <Modal t={t} title={titles[step]} close={close} busy={pending}>
      {!products.length ? <>
        <p>{t.empty}</p>
        <button className="action wide" onClick={close}>{t.continueShopping}</button>
      </> : step === "details" ? (
        <ContactForm t={t} demo={demo} fields={fields} setFields={setFields}
          back={() => setStep("cart")} review={() => setStep("review")} />
      ) : <>
        <OrderLines {...summary} update={step === "cart" ? update : null} />
        {step === "cart" ? <button className="action wide" onClick={() => setStep("details")}>
          {t.checkout}<ArrowRight />
        </button> : <>
          <div className="review-info">
            <strong>{fields.name} · {fields.phone}</strong>
            <p>{t[fields.fulfillment]} · {delivery ? fields.address : t.address}</p>
            <p>{t.payment}</p>
            {delivery && <p className="checkout-hint">{t.deliveryNote}</p>}
          </div>
          {demo && <p className="demo-note">{t.demoNote}</p>}
          {error && <p role="alert">{error}</p>}
          <button className="action wide" disabled={pending} onClick={submit}>
            <Send />{pending ? t.sending : demo ? t.confirmDemo : t.send}
          </button>
          <button className="checkout-back" disabled={pending} onClick={() => { setError(""); setStep("details"); }}>
            <ArrowLeft />{t.edit}
          </button>
        </>}
      </>}
    </Modal>
  );
}
