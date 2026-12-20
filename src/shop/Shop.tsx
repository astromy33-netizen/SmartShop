"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";
import { ChevronRight, Heart, MapPin, Menu, Phone, ShoppingCart } from "lucide-react";
import { useStored } from "./storage";
import type { Actions, Cart, Item, Labels, Language, Laptop, Panel, Service } from "./types";
import { maxQuantity, money } from "./catalog";
import { labels } from "./labels";
import Basket from "./Basket";
import { Buy, Favorite, Modal, Photo } from "./Controls";
import { Brand, InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { brand } from "./brand";

type Store = {
  t: Labels;
  language: Language;
  actions: Actions;
  laptops: Laptop[];
  services: Service[];
  demo: boolean;
};
const StoreContext = createContext<Store | null>(null);

export function useShop() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("Missing shop layout");
  return store;
}

export function Breadcrumbs({ title, catalogHref }: { title: string; catalogHref?: string }) {
  const { t } = useShop();
  return <div className="breadcrumbs">
    <Link href="/">{t.nav.home}</Link><ChevronRight />
    {catalogHref && <><Link href={catalogHref}>{t.nav.catalog}</Link><ChevronRight /></>}
    <span aria-current="page">{title}</span>
  </div>;
}

const parseLanguage = (raw: unknown): Language => raw === "kg" ? "kg" : "ru";
const parseFavorites = (raw: unknown): string[] => Array.isArray(raw) ? raw.filter(id => typeof id === "string") : [];
const parseCart = (raw: unknown): Cart => {
  if (!raw || typeof raw !== "object") return {};
  return Object.fromEntries(Object.entries(raw).filter(([, qty]) =>
    Number.isInteger(qty) && qty > 0 && qty <= maxQuantity));
};

function Navigation({ t, close }: { t: Labels; close?: () => void }) {
  const path = usePathname();
  return <nav>{Object.entries(t.nav).map(([id, label]) => {
    const href = id === "home" ? "/" : "/" + id;
    const active = path === href || path.startsWith(href + "/");
    return <Link key={id} href={href} onClick={close} aria-current={active ? "page" : undefined}>{label}</Link>;
  })}</nav>;
}

export default function Shop({ catalog, demo, children }: {
  catalog: Item[]; demo: boolean; children: React.ReactNode;
}) {
  const path = usePathname();
  const laptops = catalog.filter((item): item is Laptop => item.image !== undefined);
  const services = catalog.filter((item): item is Service => item.image === undefined);
  const [language, setLanguage] = useStored<Language>("language", "ru", parseLanguage);
  const [favorites, setFavorites] = useStored<string[]>("favorites", [], parseFavorites);
  const [cart, setCart] = useStored<Cart>("cart", {}, parseCart);
  const [panel, setPanel] = useState<Panel>(null);
  const t = labels[language];
  const close = () => setPanel(null);
  const count = catalog.reduce((n, item) => n + (cart[item.id] || 0), 0);
  const saved = laptops.filter(product => favorites.includes(product.id));
  useEffect(() => {
    document.documentElement.lang = language === "kg" ? "ky" : "ru";
  }, [language]);
  useEffect(() => { setPanel(null); }, [path]);
  function update(id: string, qty: number) {
    setCart(current => ({ ...current, [id]: Math.min(maxQuantity, Math.max(qty, 0)) }));
  }
  const actions: Actions = {
    t, cart, favorites,
    toggleFavorite(id) {
      setFavorites(ids => ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id]);
    },
    onBuy(product) {
      if (!cart[product.id]) update(product.id, 1);
      setPanel("cart");
    },
  };
  return (
    <div className="shop">
      <header className="shop-top">
        <div className="shop-bar shop-width row">
          <Link href="/" className="shop-logo"><Brand /></Link>
          <Navigation t={t} />
          <div className="shop-buttons">
            <div className="languages">
              {(["ru", "kg"] as const).map(lang => <button key={lang} aria-pressed={language === lang}
                onClick={() => setLanguage(lang)}>{lang.toUpperCase()}</button>)}
            </div>
            <button className="icon saved" aria-label={t.favorites} onClick={() => setPanel("favorites")}>
              <Heart />{saved.length > 0 && <small>{saved.length}</small>}
            </button>
            <button className="action top-cart" aria-label={t.cart} onClick={() => setPanel("cart")}>
              <ShoppingCart /><span>{t.cart}</span>{count > 0 && <small>{count}</small>}
            </button>
            <button className="icon shop-menu" aria-label={t.menu} onClick={() => setPanel("menu")}><Menu /></button>
          </div>
        </div>
      </header>
      <StoreContext.Provider value={{ t, language, actions, laptops, services, demo }}>
        <main>{children}</main>
      </StoreContext.Provider>
      <footer>
        <div className="shop-width">
          <div className="contact-row">
            <Link href="/contacts"><strong>{brand.name}</strong></Link>
            <span><MapPin />{t.city}</span>
            <a href={brand.tel}><Phone />{brand.phone}</a>
            <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon />@{brand.name}</a>
          </div>
          {demo && <p>{t.demo} · {t.disclaimer}</p>}
        </div>
      </footer>
      {panel === "menu" && <Modal t={t} title={t.menu} close={close}><Navigation t={t} close={close} /></Modal>}
      {panel === "favorites" && <Modal t={t} title={t.favorites} close={close}>
        {!saved.length && <p>{t.noFavorites}</p>}
        {saved.map(product => <div className="row order-line" key={product.id}>
          <Photo product={product} />
          <Link className="line-name" href={"/catalog/" + product.id} onClick={close}>
            <strong>{product.name}</strong><p>{money(product.price)}</p>
          </Link>
          <Favorite {...actions} product={product} />
          <Buy {...actions} product={product} />
        </div>)}
      </Modal>}
      {panel === "cart" && <Basket catalog={catalog} t={t} language={language} demo={demo} cart={cart}
        close={close} update={update} clear={() => setCart({})} />}
    </div>
  );
}
