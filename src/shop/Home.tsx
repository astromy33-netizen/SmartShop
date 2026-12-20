"use client";
import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { useShop } from "./Shop";
import { ProductGrid } from "./Products";
import hero from "./assets/hero.webp";
import { WhatsAppIcon } from "./BrandIcons";
import { brand } from "./brand";

export default function Home() {
  const { t, laptops } = useShop();
  return <>
    <section className="shop-width shop-hero">
      <div>
        <div className="hero-info">
          <span><MapPin />{t.city}</span><span><ShieldCheck />{t.support}</span>
        </div>
        <h1>{t.title}<br /><em>{t.accent}</em></h1>
        <p>{t.intro}</p>
        <div className="hero-actions">
          <Link className="action" href="/catalog">{t.browse}<ArrowRight /></Link>
          <a className="action whatsapp" href={brand.whatsapp} target="_blank" rel="noopener noreferrer" title={brand.phone}>
            <WhatsAppIcon />WhatsApp
          </a>
        </div>
      </div>
      <img src={hero.src} alt={t.bundle} width="1536" height="1024" fetchPriority="high" />
    </section>
    <section className="featured">
      <div className="shop-width">
        <div className="row">
          <h2>{t.featured}</h2>
          <Link className="text-link" href="/catalog">{t.fullCatalog}<ArrowRight /></Link>
        </div>
        <ProductGrid products={laptops.slice(0, 4)} />
      </div>
    </section>
    <div className="shop-width home-service row">
      <div><h2>{t.services}</h2><p>{t.serviceIntro}</p></div>
      <Link className="action" href="/services">{t.nav.services}<ArrowRight /></Link>
    </div>
  </>;
}
