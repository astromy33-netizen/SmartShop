import type { Category, Laptop } from "./types";

export type Facet = "brand" | "ram" | "ssd";
export type Filters = {
  min: string; max: string;
  brand: string[]; ram: string[]; ssd: string[];
};
export type Query = Filters & {
  q: string; category: Category; sort: "popular" | "asc" | "desc";
};

export const defaults: Query = {
  q: "", category: "all", sort: "popular", min: "", max: "", brand: [], ram: [], ssd: [],
};

export function filterOptions(laptops: Laptop[]) {
  const sizes = (field: "ram" | "ssd") =>
    [...new Set(laptops.map(item => item[field]))].sort((a, b) => a - b).map(String);
  return {
    brand: [...new Set(laptops.map(item => item.name.split(" ")[0]))].sort(),
    ram: sizes("ram"), ssd: sizes("ssd"),
  };
}

export function readQuery(params: Pick<URLSearchParams, "get" | "getAll">, laptops: Laptop[]): Query {
  const sort = params.get("sort");
  const category = params.get("category");
  const options = filterOptions(laptops);
  const selected = (key: Facet) => options[key].filter(value => params.getAll(key).includes(value));
  const price = (key: "min" | "max") => {
    const value = params.get(key) ?? "";
    return /^\d{1,9}$/.test(value) ? value : "";
  };
  return {
    q: (params.get("q") ?? "").slice(0, 100),
    category: category === "work" || category === "study" || category === "gaming" || category === "design" ? category : "all",
    sort: sort === "asc" || sort === "desc" ? sort : "popular",
    min: price("min"), max: price("max"),
    brand: selected("brand"), ram: selected("ram"), ssd: selected("ssd"),
  };
}

export function queryString(query: Query) {
  const params = new URLSearchParams();
  for (const key of ["q", "category", "sort", "min", "max"] as const) {
    if (query[key] !== defaults[key]) params.set(key, query[key]);
  }
  for (const key of ["brand", "ram", "ssd"] as const) {
    for (const value of query[key]) params.append(key, value);
  }
  return params.size ? "?" + params.toString() : "";
}

export function matches(laptops: Laptop[], query: Query) {
  const { category, min, max, brand, ram, ssd, q, sort } = query;
  const terms = q.toLowerCase().trim().split(/\s+/);
  const results = laptops.filter(item => {
    const text = [item.name, item.cpu, item.gpu].join(" ").toLowerCase();
    return (category === "all" || item.tags.includes(category)) &&
      (!min || item.price >= Number(min)) && (!max || item.price <= Number(max)) &&
      (!brand.length || brand.includes(item.name.split(" ")[0])) &&
      (!ram.length || ram.includes(String(item.ram))) && (!ssd.length || ssd.includes(String(item.ssd))) &&
      terms.every(term => text.includes(term));
  });
  if (sort !== "popular") results.sort((a, b) => sort === "asc" ? a.price - b.price : b.price - a.price);
  return results;
}
