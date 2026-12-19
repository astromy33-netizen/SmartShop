import type { Actions, Labels, Laptop, Product } from "./types";
import { useEffect, useRef } from "react";
import { Check, Heart, ShoppingCart, X } from "lucide-react";

export function Modal({ title, close, children, t, busy = false }: {
  title: string; close: () => void; children: React.ReactNode; t: Labels; busy?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  useEffect(() => {
    ref.current!.scrollTop = 0;
    ref.current!.querySelector("h2")!.focus({ preventScroll: true });
  }, [title]);
  return (
    <dialog ref={ref} className="shop-dialog" aria-labelledby="shop-dialog-title"
      onCancel={event => { event.preventDefault(); if (!busy) close(); }}
      onClick={event => { if (!busy && event.target === ref.current) close(); }}>
      <div className="dialog-body">
        <div className="row">
          <h2 id="shop-dialog-title" tabIndex={-1}>{title}</h2>
          <button className="icon dialog-close" disabled={busy} onClick={close} aria-label={t.close}><X /></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function Photo({ product }: { product: Laptop }) {
  const { image, name } = product;
  return <span role="img" aria-label={name} className="laptop-photo" style={{
    backgroundPosition: (image % 3) * 50 + "% " + Math.floor(image / 3) * 50 + "%",
  }} />;
}

export function Favorite({ product, favorites, toggleFavorite, t }: Actions & { product: Product }) {
  const liked = favorites.includes(product.id);
  return <button className="icon favorite" aria-label={t.favorites + " — " + product.name}
    aria-pressed={liked} onClick={() => toggleFavorite(product.id)}>
    <Heart fill={liked ? "currentColor" : "none"} />
  </button>;
}

export function Buy({ product, cart, onBuy, t }: Actions & { product: Product }) {
  const added = cart[product.id] > 0;
  return <button className={"buy action " + (added ? "dark" : "")} onClick={() => onBuy(product)}>
    {added ? <Check /> : <ShoppingCart />} {added ? t.inCart : t.add}
  </button>;
}
