import { brand } from "./brand";
import { maxQuantity, money } from "./catalog";
import type { Errors, Fields, Product } from "./types";

export type OrderInput = Omit<Fields, "address"> & {
  address?: string; items: { id: string; qty: number }[]; total?: number;
};

export function contactErrors({ name, phone, fulfillment = "pickup", address }: Omit<Fields, "address"> & { address?: string }) {
  const errors: Errors = {};
  if (typeof name !== "string" || !/^[\p{L} .’'-]{2,60}$/u.test(name.trim()) ||
      !/\p{L}.*\p{L}/u.test(name)) errors.name = "invalidName";
  if (typeof phone !== "string" || !/^\+?[\d ()-]{7,24}$/.test(phone.trim()) ||
      !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) errors.phone = "invalidPhone";
  if (fulfillment === "delivery" && (typeof address !== "string" ||
      !/^[^\p{Cc}]{5,180}$/u.test(address.trim()) || !/\p{L}/u.test(address))) {
    errors.address = "invalidAddress";
  }
  return errors;
}

export function orderText(data: OrderInput, catalog: Product[]) {
  if (!data || Object.keys(contactErrors(data)).length) return null;
  const { name, phone, items, fulfillment = "pickup", address } = data;
  if (!["pickup", "delivery"].includes(fulfillment) ||
      !Array.isArray(items) || !items.length || items.length > catalog.length) return null;

  const seen = new Set();
  const lines = ["🛒 " + brand.name, name.trim(), phone.trim(),
    fulfillment === "delivery" ? "Доставка по запросу: " + address!.trim() : "Самовывоз",
    "Оплата при получении", ""];
  let total = 0;
  for (const row of items) {
    const product = catalog.find(item => item.id === row?.id);
    if (!product || seen.has(row.id) || !Number.isInteger(row.qty) ||
        row.qty < 1 || row.qty > maxQuantity) return null;
    seen.add(row.id);
    const amount = product.price * row.qty;
    total += amount;
    lines.push(product.name + " × " + row.qty + " — " + money(amount));
  }
  if (data.total !== undefined && data.total !== total) return null;
  lines.push("", "Итого: " + money(total));
  if (fulfillment === "delivery") lines.push("Стоимость доставки не включена");
  return lines.join("\n");
}
