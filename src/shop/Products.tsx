"use client";
import Link from "next/link";
import { notFound, useSearchParams } from "next/navigation";
import { ArrowRight, Flame, Gift, ShieldCheck } from "lucide-react";
import { Buy, Favorite, Photo } from "./Controls";
import { Breadcrumbs, useShop } from "./Shop";
import { money } from "./catalog";
import type { Laptop } from "./types";

export function drive(size: number) {
  return size === 1024 ? "1 ТБ" : size + " ГБ";
}

export function ProductGrid({ products, query = "" }: { products: Laptop[]; query?: string }) {
  const { t, actions } = useShop();
  return <div className="product-grid">
    {products.map(product => {
      const { id, name, price, oldPrice, badge, cpu, ram, ssd } = product;
      return <article className="product-card" key={id}>
        <div className="row card-top">
          {badge && <span className={"tag " + badge}>{badge === "hit" && <Flame />}{t[badge]}</span>}
          {oldPrice && <span className="tag discount">−{Math.round((1 - price / oldPrice) * 100)}%</span>}
          <Favorite product={product} {...actions} />
        </div>
        <Link className="product-main" href={"/catalog/" + id + query} aria-label={name}>
          <Photo product={product} />
          <strong>{name}</strong>
        </Link>
        <p>{product.screen}″ · {cpu}</p>
        <p>{ram} ГБ RAM · {drive(ssd)} SSD</p>
        <div className="row card-bottom">
          <div>{oldPrice && <s>{money(oldPrice)}</s>}<b>{money(price)}</b></div>
          <Buy product={product} {...actions} />
        </div>
      </article>;
    })}
  </div>;
}

export function ProductDetails({ id }: { id: string }) {
  const { t, actions, laptops, demo } = useShop();
  const params = useSearchParams().toString();
  const catalogHref = "/catalog" + (params ? "?" + params : "");
  const product = laptops.find(item => item.id === id);
  if (!product) notFound();
  const specs = [product.screen + "″", product.cpu, product.ram + " ГБ", drive(product.ssd) + " SSD", product.gpu];
  const related = laptops.filter(item => item.id !== id && item.tags.some(tag => product.tags.includes(tag)));
  return <div className="shop-width store-page">
    <Breadcrumbs title={product.name} catalogHref={catalogHref} />
    <section className="product-detail">
      <div className="product-visual"><Photo product={product} /></div>
      <div className="product-info">
        <div className="row">
          <h1 className="page-heading">{product.name}</h1>
          <Favorite {...actions} product={product} />
        </div>
        <dl>{specs.map((value, i) => <div className="row" key={i}>
          <dt>{t.specs[i]}</dt><dd>{value}</dd>
        </div>)}</dl>
        <div className="row product-actions">
          <div>{product.oldPrice && <s>{money(product.oldPrice)}</s>}<b>{money(product.price)}</b></div>
          <Buy product={product} {...actions} />
        </div>
        {demo && <small>{t.demo} · {t.disclaimer}</small>}
      </div>
    </section>
    <div className="product-benefits">
      <p><Gift />{t.intro}</p><p><ShieldCheck />{t.support}</p>
    </div>
    {related.length > 0 && <>
      <div className="row related-head">
        <h2>{t.related}</h2><Link href={catalogHref} className="text-link">{t.nav.catalog}<ArrowRight /></Link>
      </div>
      <ProductGrid products={related.slice(0, 4)} />
    </>}
  </div>;
}
