"use client";
import Link from "next/link";
import { useShop } from "@/shop/Shop";

export default function MissingLaptop() {
  const { t } = useShop();
  return <div className="shop-width shop-empty">
    <h1 className="page-heading">{t.missing}</h1>
    <Link className="action" href="/catalog">{t.browse}</Link>
  </div>;
}
