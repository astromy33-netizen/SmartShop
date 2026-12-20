"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpDown, BriefcaseBusiness, ChevronDown, Gamepad2, GraduationCap, LayoutGrid,
  Palette, Search, SearchX, SlidersHorizontal, X,
} from "lucide-react";
import { Modal } from "./Controls";
import { drive, ProductGrid } from "./Products";
import { Breadcrumbs, useShop } from "./Shop";
import { defaults, filterOptions, matches, queryString, readQuery } from "./filters";
import type { Facet, Filters, Query } from "./filters";
import type { Category } from "./types";

const icons = { all: LayoutGrid, study: GraduationCap, work: BriefcaseBusiness, gaming: Gamepad2, design: Palette };
const sorts = ["popular", "asc", "desc"] as const;

function FilterFields({ filters, change }: { filters: Filters; change: (values: Partial<Filters>) => void }) {
  const { t, laptops } = useShop();
  const options = filterOptions(laptops);
  const groups: [Facet, string][] = [["brand", t.brand], ["ram", t.ram], ["ssd", t.storage]];
  return <div className="filter-fields">
    <fieldset>
      <legend>{t.price}</legend>
      <div className="price-range">
        {(["min", "max"] as const).map(key => <input key={key} name={key} inputMode="numeric" maxLength={9}
          aria-label={key === "min" ? t.from : t.to} placeholder={key === "min" ? t.from : t.to}
          value={filters[key]} onChange={e => change({ [key]: e.target.value.replace(/\D/g, "") })} />)}
      </div>
      {filters.max && Number(filters.min) > Number(filters.max) && <small role="alert">{t.invalidPrice}</small>}
    </fieldset>
    {groups.map(([key, label]) => <fieldset key={key}>
      <legend>{label}</legend>
      {options[key].map(value => <label key={value}>
        <input type="checkbox" name={key} value={value} checked={filters[key].includes(value)}
          onChange={e => change({ [key]: e.target.checked
            ? [...filters[key], value] : filters[key].filter(item => item !== value) })} />
        {key === "ram" ? value + " ГБ" : key === "ssd" ? drive(Number(value)) : value}
      </label>)}
    </fieldset>)}
  </div>;
}

function MobileFilters({ query, close, apply }: { query: Query; close: () => void; apply: (q: Query) => void }) {
  const { t, laptops } = useShop();
  const [draft, setDraft] = useState(query);
  return <Modal t={t} title={t.filters} close={close}>
    <FilterFields filters={draft} change={patch => setDraft({ ...draft, ...patch })} />
    <div className="filter-actions row">
      <button onClick={() => setDraft(defaults)}>{t.clear}</button>
      <button className="action" disabled={!!draft.max && Number(draft.min) > Number(draft.max)}
        onClick={() => apply(draft)}>{t.apply} · {matches(laptops, draft).length}</button>
    </div>
  </Modal>;
}

export default function Catalog() {
  const { t, laptops, demo } = useShop();
  const params = useSearchParams();
  // Next updates search params in a transition. Text inputs need an immediate state update.
  const [query, setQuery] = useState(() => readQuery(params, laptops));
  useEffect(() => {
    // Read the latest address even if a previous keystroke just finished rendering.
    setQuery(readQuery(new URLSearchParams(window.location.search), laptops));
  }, [params, laptops]);
  const [filtering, setFiltering] = useState(false);
  const count = Number(!!query.min || !!query.max) + query.brand.length + query.ram.length + query.ssd.length;
  const results = matches(laptops, query);
  const active = queryString(query);

  function update(patch: Partial<Query>, replace = false) {
    const next = { ...query, ...patch };
    setQuery(next);
    const address = "/catalog" + queryString(next);
    if (address === location.pathname + location.search) return;
    // Native history is integrated with Next's useSearchParams. Keep typing out of the Back stack.
    if (replace) window.history.replaceState(null, "", address);
    else window.history.pushState(null, "", address);
  }

  return <section id="catalog" className="shop-width store-page">
    <Breadcrumbs title={t.nav.catalog} />
    <div className="row catalog-head">
      <h1 className="page-heading">{t.catalog}{demo && <small title={t.disclaimer}>Демо</small>}</h1>
      <div className="shop-search">
        <Search /><input aria-label={t.search} placeholder={t.search} maxLength={100}
          value={query.q} onChange={e => update({ q: e.target.value }, true)} />
        {query.q && <button aria-label={t.remove} onClick={() => update({ q: "" })}><X /></button>}
      </div>
      <button className="filter-open" onClick={() => setFiltering(true)}>
        <SlidersHorizontal />{t.filters}{count > 0 && " (" + count + ")"}
      </button>
    </div>
    <div className="row catalog-tools">
      <div className="categories">
        {(Object.keys(icons) as Category[]).map(key => {
          const Icon = icons[key];
          return <button key={key} aria-pressed={key === query.category} onClick={() => update({ category: key })}>
            <Icon />{t.categories[key]}
          </button>;
        })}
      </div>
      <span className="result-count" role="status">{t.found} · {results.length}</span>
      <label className="shop-sort">
        <ArrowUpDown />{t.sort[sorts.indexOf(query.sort)]}<ChevronDown />
        <select aria-label={t.sortBy} value={query.sort} onChange={e => update({ sort: sorts[e.target.selectedIndex] })}>
          {sorts.map((sort, i) => <option key={sort} value={sort}>{t.sort[i]}</option>)}
        </select>
      </label>
    </div>
    <div className="listing">
      <aside className="filter-sidebar">
        <div className="row"><h2><SlidersHorizontal />{t.filters}</h2>
          <button disabled={!active} onClick={() => update(defaults)}>{t.clear}</button>
        </div>
        <FilterFields filters={query} change={patch => update(patch, "min" in patch || "max" in patch)} />
      </aside>
      <div className="catalog-results">
        {active && results.length > 0 && <button className="mobile-reset" onClick={() => update(defaults)}>{t.reset}<X /></button>}
        {results.length ? <ProductGrid products={results} query={active} /> : <div className="shop-empty">
          <SearchX /><p>{t.noResults}</p><button className="action" onClick={() => update(defaults)}>{t.reset}</button>
        </div>}
      </div>
    </div>
    {filtering && <MobileFilters query={query} close={() => setFiltering(false)}
      apply={values => { update(values); setFiltering(false); }} />}
  </section>;
}
