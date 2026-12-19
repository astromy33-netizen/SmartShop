import { useState } from "react";
import {
  ArrowUpDown, BriefcaseBusiness, ChevronDown, Flame, Gamepad2, GraduationCap,
  LayoutGrid, Palette, Search, SlidersHorizontal, X,
} from "lucide-react";
import type { Actions, Category, Labels, Laptop, Panel } from "./types";
import { money } from "./catalog";
import { Buy, Favorite, Modal, Photo } from "./Controls";

const icons = { all: LayoutGrid, study: GraduationCap, work: BriefcaseBusiness, gaming: Gamepad2, design: Palette };
const defaults = { brand: "", ram: "", price: "" };
const getBrands = (laptops: Laptop[]) => [...new Set(laptops.map(item => item.name.split(" ")[0]))].sort();
const getMemory = (laptops: Laptop[]) => [...new Set(laptops.map(item => item.ram))].sort((a, b) => a - b);
const drive = (size: number) => size === 1024 ? "1 ТБ" : size + " ГБ";

function Filters({ t, filters, apply, close, laptops }: {
  t: Labels; filters: typeof defaults; apply: (values: typeof defaults) => void; close: () => void; laptops: Laptop[];
}) {
  const brands = getBrands(laptops);
  const memory = getMemory(laptops);
  return (
    <Modal t={t} title={t.filters} close={close}>
      <form className="shop-fields" onSubmit={event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        apply({ brand: String(form.get("brand")), ram: String(form.get("ram")), price: String(form.get("price")) });
      }}>
        <label>{t.brand}
          <select name="brand" defaultValue={filters.brand}>
            <option value="">{t.any}</option>
            {brands.map(b => <option key={b}>{b}</option>)}
          </select>
        </label>
        <label>{t.ram}
          <select name="ram" defaultValue={filters.ram}>
            <option value="">{t.any}</option>
            {memory.map(n => <option value={n} key={n}>{n} ГБ</option>)}
          </select>
        </label>
        <label>{t.price}
          <input name="price" type="number" min="1" defaultValue={filters.price} placeholder="100 000" />
        </label>
        <button className="action">{t.apply}</button>
        <button type="button" onClick={() => apply(defaults)}>{t.reset}</button>
      </form>
    </Modal>
  );
}

function ProductCard({ product, open, actions }: { product: Laptop; open: () => void; actions: Actions }) {
  const { name, price, oldPrice, badge, cpu, ram, ssd } = product;
  const { t } = actions;
  return (
    <article className="product-card">
      <div className="row card-top">
        {badge && <span className={"tag " + badge}>{badge === "hit" && <Flame />}{t[badge]}</span>}
        {oldPrice && <span className="tag discount">−{Math.round((1 - price / oldPrice) * 100)}%</span>}
        <Favorite product={product} {...actions} />
      </div>
      <button className="product-main" onClick={open} aria-label={name}>
        <Photo product={product} />
        <strong>{name}</strong>
      </button>
      <p>{product.screen}″ · {cpu}</p>
      <p>{ram} ГБ RAM · {drive(ssd)} SSD</p>
      <div className="row card-bottom">
        <div>{oldPrice && <s>{money(oldPrice)}</s>}<b>{money(price)}</b></div>
        <Buy product={product} {...actions} />
      </div>
    </article>
  );
}

export function Details({ product, close, actions }: { product: Laptop; close: () => void; actions: Actions }) {
  const { t } = actions;
  const specs = [product.screen + "″", product.cpu, product.ram + " ГБ", drive(product.ssd) + " SSD", product.gpu];
  return (
    <Modal t={t} title={product.name} close={close}>
      <Photo product={product} />
      <dl>{specs.map((value, i) => <div className="row" key={i}><dt>{t.specs[i]}</dt><dd>{value}</dd></div>)}</dl>
      <div className="row product-actions">
        <b>{money(product.price)}</b>
        <Favorite product={product} {...actions} />
        <Buy product={product} {...actions} />
      </div>
    </Modal>
  );
}

export default function Catalog({ actions, open, demo, laptops }: { actions: Actions; open: (panel: Panel) => void; demo: boolean; laptops: Laptop[] }) {
  const { t } = actions;
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState(0);
  const [category, setCategory] = useState<Category>("all");
  const [filtering, setFiltering] = useState(false);
  const [filters, setFilters] = useState(defaults);
  const count = Object.values(filters).filter(Boolean).length;
  const results = laptops.filter(item =>
    (category === "all" || item.tags.includes(category)) &&
    (!filters.brand || item.name.startsWith(filters.brand + " ")) &&
    (!filters.price || item.price <= Number(filters.price)) &&
    (!filters.ram || item.ram === Number(filters.ram)) &&
    [item.name, item.cpu, item.gpu].join(" ").toLowerCase().includes(search.trim().toLowerCase())
  );
  if (sort) results.sort((a, b) => (sort === 1 ? 1 : -1) * (a.price - b.price));

  return (
    <section id="catalog">
      <div className="shop-width">
        <div className="row catalog-head">
          <h2>{t.catalog}{demo && <small title={t.disclaimer}>Демо</small>}</h2>
          <label className="shop-search">
            <Search /><input aria-label={t.search} placeholder={t.search} value={search} onChange={e => setSearch(e.target.value)} />
            {search && <button aria-label={t.remove} onClick={() => setSearch("")}><X /></button>}
          </label>
          <button className="filter-open" onClick={() => setFiltering(true)}>
            <SlidersHorizontal />{t.filters}{count > 0 && " (" + count + ")"}
          </button>
        </div>
        <div className="row catalog-tools">
          <div className="categories">
            {(Object.entries(t.categories) as [Category, string][]).map(([key, label]) => {
              const Icon = icons[key];
              return <button key={key} aria-pressed={key === category} onClick={() => setCategory(key)}>
                <Icon />{label}
              </button>;
            })}
          </div>
          <label className="shop-sort">
            <ArrowUpDown />{t.sort[sort]}<ChevronDown />
            <select aria-label={t.sort[sort]} value={sort} onChange={e => setSort(Number(e.target.value))}>
              {t.sort.map((label, i) => <option key={i} value={i}>{label}</option>)}
            </select>
          </label>
        </div>
        <div className="product-grid">
          {results.map(product => <ProductCard key={product.id} product={product} actions={actions} open={() => open(product)} />)}
        </div>
        {!results.length && <div className="shop-empty">
          <p>{t.noResults}</p>
          <button className="action" onClick={() => { setSearch(""); setFilters(defaults); setCategory("all"); }}>{t.reset}</button>
        </div>}
        {filtering && <Filters laptops={laptops} t={t} filters={filters} close={() => setFiltering(false)}
          apply={values => { setFilters(values); setFiltering(false); }} />}
      </div>
    </section>
  );
}
