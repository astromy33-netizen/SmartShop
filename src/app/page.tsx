import Shop from "@/shop/Shop";
import { inventory, isDemo } from "@/server/catalog";

export const dynamic = "force-dynamic";
export default async function Home() {
  const catalog = (await inventory()).filter(product => product.available);
  return <Shop catalog={catalog} demo={isDemo()} />;
}
