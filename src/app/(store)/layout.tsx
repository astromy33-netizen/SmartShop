import Shop from "@/shop/Shop";
import { inventory, isDemo } from "@/server/catalog";

export const dynamic = "force-dynamic";
export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const catalog = (await inventory()).filter(product => product.available);
  return <Shop catalog={catalog} demo={isDemo()}>{children}</Shop>;
}
