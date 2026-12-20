"use client";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Gift, GraduationCap, MapPin, MonitorCog, Phone,
  Settings2, ShieldCheck, Truck, Wind,
} from "lucide-react";
import { brand } from "./brand";
import { Brand, InstagramIcon, WhatsAppIcon } from "./BrandIcons";
import { Buy } from "./Controls";
import { money } from "./catalog";
import { Breadcrumbs, useShop } from "./Shop";

const serviceIcons = [Settings2, MonitorCog, Wind];

function Help() {
  const { t } = useShop();
  return <div className="help-band row">
    <div><h2>{t.ask}</h2><p>{t.question}</p></div>
    <a className="action" href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon />{t.write}
    </a>
  </div>;
}

export function Services() {
  const { t, language, services, actions } = useShop();
  return <div className="shop-width store-page">
    <Breadcrumbs title={t.nav.services} />
    <h1 className="page-heading">{t.services}</h1>
    <p className="page-intro">{t.serviceIntro}</p>
    <div className="service-grid">
      {services.map(service => {
        const i = service.serviceIndex;
        const Icon = serviceIcons[i];
        return <article key={service.id}>
          <Icon />
          <h2>{language === "kg" ? service.kg : service.name}</h2>
          <p>{t.descriptions[i]}</p>
          <div className="row"><b>{money(service.price)}</b><Buy product={service} {...actions} /></div>
        </article>;
      })}
    </div>
    <Help />
  </div>;
}

export function About() {
  const { t } = useShop();
  return <div className="shop-width store-page">
    <Breadcrumbs title={t.nav.about} />
    <section id="about">
      <Brand />
      <div>
        <h1 className="page-heading">{t.about}</h1><p>{t.info}</p>
        <Link href="/catalog">{t.browse}<ArrowRight /></Link>
      </div>
    </section>
    <div className="service-grid">
      {[GraduationCap, Gift, ShieldCheck].map((Icon, i) => <article key={i}>
        <Icon /><h2>{[t.course, t.gift, t.support][i]}</h2><p>{t.benefits[i]}</p>
      </article>)}
    </div>
    <Link className="text-link info-link" href="/contacts">{t.nav.contacts}<ArrowRight /></Link>
  </div>;
}

export function Contacts() {
  const { t } = useShop();
  return <div className="shop-width store-page">
    <Breadcrumbs title={t.nav.contacts} />
    <h1 className="page-heading">{t.nav.contacts}</h1>
    <div className="contact-grid">
      <section>
        <h2>{brand.name} · {t.city}</h2>
        <a href={brand.tel}><Phone /><span>{t.call}<strong>{brand.phone}</strong></span><ArrowUpRight /></a>
        <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /><span>WhatsApp<strong>{brand.phone}</strong></span><ArrowUpRight />
        </a>
        <a href={brand.instagram} target="_blank" rel="noopener noreferrer">
          <InstagramIcon /><span>Instagram<strong>@{brand.name}</strong></span><ArrowUpRight />
        </a>
      </section>
      <section>
        <h2>{t.receive}</h2>
        <h3><MapPin />{t.pickup}</h3><p>{t.pickupNote}</p>
        <h3><Truck />{t.delivery}</h3><p>{t.deliveryNote}</p>
      </section>
    </div>
    <Help />
  </div>;
}
