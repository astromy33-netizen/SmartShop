import { catalog } from "@/shop/catalog";
import { db } from "./db";

export const isDemo = () => process.env.SHOP_MODE !== "telegram";

export async function inventory() {
  if (!process.env.DATABASE_URL && !isDemo()) throw new Error("Live orders require a database");
  const settings = process.env.DATABASE_URL ? await db().productSetting.findMany() : [];
  return catalog.map(product => {
    const row = settings.find(row => product.id === row.id);
    const price = row?.price ?? product.price;
    return { ...product, price, available: row?.available ?? true,
      oldPrice: product.oldPrice && product.oldPrice > price ? product.oldPrice : undefined };
  });
}
