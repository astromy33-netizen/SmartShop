import type { Metadata } from "next";
import { brand } from "@/shop/brand";
import "./base.css";
import "@/shop/shop.css";

export const metadata: Metadata = {
  title: brand.name + " — ноутбуки с обучением в Бишкеке",
  description: "Ноутбуки в Бишкеке с гарантией и поддержкой. При покупке — бесплатный курс «Компьютер с нуля», мышка и сумка в подарок.",
  icons: { icon: brand.icon },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
