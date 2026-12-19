import type { Metadata } from "next";
import logo from "@/shop/assets/logo.webp";
import "./base.css";
import "@/shop/shop.css";

export const metadata: Metadata = {
  title: "Okurmen Shop — ноутбуки и услуги в Бишкеке",
  description: "Ноутбуки для учёбы, работы и игр. Настройка техники в образовательном центре Okurmen IT.",
  icons: { icon: logo.src },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
