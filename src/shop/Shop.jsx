import { useEffect, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Clock3, Heart, MapPin, Menu, MonitorCog, Phone,
  Settings2, ShoppingCart, Wind, Wrench,
} from "lucide-react";
import { loadFromStorage, saveToStorage } from "../utils/storage";
import { catalog, laptops, maxQuantity, money, services } from "./catalog";
import { labels } from "./labels";
import Basket from "./Basket";
import Catalog, { Details } from "./Catalog";
import { Buy, Favorite, Modal, Photo } from "./Controls";
import hero from "./assets/hero.webp";
import logo from "./assets/logo.webp";
import mouse from "./assets/mouse.webp";
import "./shop.css";

const serviceIcons = [Settings2, MonitorCog, Wind];

function useStored(key, fallback) {
  const [value, setValue] = useState(() => loadFromStorage("okurmen_" + key, fallback));
  useEffect(() => { saveToStorage("okurmen_" + key, value); }, [value, key]);
  return [value, setValue];
}

function Navigation({ t, close }) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    function track() {
      const section = Object.keys(t.nav).filter(id => document.getElementById(id).getBoundingClientRect().top <= 125).pop();
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const target = window.location.hash.slice(1);
      const atTarget = ["about", "services"].includes(target) &&
        document.getElementById(target).getBoundingClientRect().top >= 0;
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

export default function Shop() {
  const [language, setLanguage] = useStored("language", "ru");
  const [favorites, setFavorites] = useStored("favorites", []);
  const [cart, setCart] = useStored("cart", {});
  const [panel, setPanel] = useState(null);
  const [demo, setDemo] = useState(true);
  const t = labels[language];
  const close = () => setPanel(null);
  const count = catalog.reduce((n, item) => n + (cart[item.id] || 0), 0);
  const saved = laptops.filter(product => favorites.includes(product.id));
  useEffect(() => {
    document.documentElement.lang = language === "kg" ? "ky" : "ru";
  }, [language]);
  useEffect(() => {
    fetch("/api/order").then(res => res.json()).then(data => setDemo(data.demo !== false)).catch(() => setDemo(true));
  }, []);

  function update(id, qty) {
    setCart(current => ({ ...current, [id]: Math.min(maxQuantity, Math.max(qty, 0)) }));
  }
  const actions = {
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
        <div className="shop-bar row">
          <a href="#home" className="shop-logo"><img src={logo} alt="" /><span>Okurmen <em>Shop</em></span></a>
          <Navigation t={t} />
          <div className="shop-buttons">
            <div className="languages">
              {["ru", "kg"].map(lang => <button key={lang} aria-pressed={language === lang}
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
            <h1>{t.title}<br /><em>{t.accent}</em></h1>
            <p>{t.intro}</p>
            <div className="hero-actions">
              <a className="action" href="#catalog">{t.browse}<ArrowRight /></a>
              <a className="action dark" href="#services"><Wrench />{t.serviceLink}</a>
            </div>
          </div>
          <img src={hero} alt="MacBook Pro" width="1536" height="1024" fetchpriority="high" />
        </section>
        <Catalog demo={demo} actions={actions} open={setPanel} />
        <section className="shop-width shop-section" id="services">
          <h2>{t.services}</h2>
          <div className="service-grid">
            {services.map((service, i) => {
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
          <img alt="" src={mouse} loading="lazy" />
          <div>
            <h2>{t.about}</h2><p>{t.info}</p>
            <a href="https://www.okurmen.com/" target="_blank" rel="noreferrer">{t.site}<ArrowUpRight /></a>
          </div>
        </section>
      </main>
      <footer id="contacts">
        <div className="shop-width">
          <h2>{t.nav.contacts} · Okurmen IT</h2>
          <div className="contact-row">
            <a href="https://2gis.kg/bishkek/geo/70000001037584102"><MapPin />{t.address}</a>
            <a href="tel:+996221015684"><Phone />+996 221 015 684</a>
            <span><Clock3 />{t.hours}</span>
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
      {panel?.id && <Details product={panel} actions={actions} close={close} />}
      {panel === "cart" && <Basket t={t} language={language} demo={demo} cart={cart}
        close={close} update={update} clear={() => setCart({})} />}
    </div>
  );
}
