"use client";
import { useEffect, useState } from "react";
import {
  ArrowRight, ArrowUpRight, ShieldCheck, Heart, MapPin, Menu, MonitorCog, Phone,
  Settings2, ShoppingCart, Wind, Wrench,
} from "lucide-react";
import { useStored } from "./storage";
import type { Actions, Cart, Item, Labels, Language, Laptop, Panel, Service } from "./types";
import { maxQuantity, money } from "./catalog";
import { labels } from "./labels";
import Basket from "./Basket";
import Catalog, { Details } from "./Catalog";
import { Buy, Favorite, Modal, Photo } from "./Controls";
import hero from "./assets/hero.webp";
import { Brand, InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { brand } from "./brand";

const serviceIcons = [Settings2, MonitorCog, Wind];

const parseLanguage = (raw: unknown): Language => raw === "kg" ? "kg" : "ru";
const parseFavorites = (raw: unknown): string[] => Array.isArray(raw) ? raw.filter(id => typeof id === "string") : [];
const parseCart = (raw: unknown): Cart => {
  if (!raw || typeof raw !== "object") return {};
  return Object.fromEntries(Object.entries(raw).filter(([, qty]) =>
    Number.isInteger(qty) && qty > 0 && qty <= maxQuantity));
};

function Navigation({ t, close }: { t: Labels; close?: () => void }) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    function track() {
      const section = Object.keys(t.nav).filter(id => document.getElementById(id)!.getBoundingClientRect().top <= 125).pop();
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const target = window.location.hash.slice(1);
      const atTarget = ["about", "services"].includes(target) &&
        document.getElementById(target)!.getBoundingClientRect().top >= 0;
      setActive(end ? (atTarget ? target : "contacts") : section || "home");
    }
    track();
    window.addEventListener("scroll", track);
    window.addEventListener("hashchange", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("hashchange", track);
    };
  }, [t]);
  return <nav>{Object.entries(t.nav).map(([id, label]) =>
    <a key={id} href={"#" + id} onClick={close} aria-current={active === id ? "location" : undefined}>{label}</a>
  )}</nav>;
}

export default function Shop({ catalog, demo }: { catalog: Item[]; demo: boolean }) {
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
    <div className="shop" id="home">
      <header className="shop-top">
        <div className="shop-bar shop-width row">
          <a href="#home" className="shop-logo"><Brand /></a>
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
      <main>
        <section className="shop-width shop-hero">
          <div>
            <div className="hero-info">
              <span><MapPin />{t.city}</span><span><ShieldCheck />{t.support}</span>
            </div>
            <h1>{t.title}<br /><em>{t.accent}</em></h1>
            <p>{t.intro}</p>
            <div className="hero-actions">
              <a className="action" href="#catalog">{t.browse}<ArrowRight /></a>
              <a className="action whatsapp" href={brand.whatsapp} target="_blank" rel="noopener noreferrer" title={brand.phone}>
                <WhatsAppIcon />WhatsApp
              </a>
            </div>
          </div>
          <img src={hero.src} alt={t.bundle} width="1536" height="1024" fetchPriority="high" />
        </section>
        <Catalog laptops={laptops} demo={demo} actions={actions} open={setPanel} />
        <section className="shop-width shop-section" id="services">
          <h2>{t.services}</h2>
          <div className="service-grid">
            {services.map(service => {
              const i = service.serviceIndex;
              const Icon = serviceIcons[i];
              return <article key={service.id}>
                <Icon />
                <h3>{language === "kg" ? service.kg : service.name}</h3>
                <p>{t.descriptions[i]}</p>
                <div className="row"><b>{money(service.price)}</b><Buy product={service} {...actions} /></div>
              </article>;
            })}
          </div>
        </section>
        <section id="about" className="shop-width">
          <Brand />
          <div>
            <h2>{t.about}</h2><p>{t.info}</p>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon />@{brand.name}<ArrowUpRight /></a>
          </div>
        </section>
      </main>
      <footer id="contacts">
        <div className="shop-width">
          <h2>{t.nav.contacts} · {brand.name}</h2>
          <div className="contact-row">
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
          <button className="line-name" onClick={() => setPanel(product)}><strong>{product.name}</strong><p>{money(product.price)}</p></button>
          <Favorite {...actions} product={product} />
          <Buy {...actions} product={product} />
        </div>)}
      </Modal>}
      {panel && typeof panel === "object" && <Details product={panel} actions={actions} close={close} />}
      {panel === "cart" && <Basket catalog={catalog} t={t} language={language} demo={demo} cart={cart}
        close={close} update={update} clear={() => setCart({})} />}
    </div>
  );
}
