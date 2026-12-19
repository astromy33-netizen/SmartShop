import type { labels } from "./labels";
export type Language = keyof typeof labels;
export type Labels = typeof labels.ru;
export type Category = keyof Labels["categories"];
export type Product = { id: string; name: string; price: number; oldPrice?: number; kg?: string; image?: number };
export type Laptop = Product & {
  image: number; tags: Category[]; badge?: "hit" | "new";
  screen: number; cpu: string; ram: number; ssd: number; gpu: string;
};
export type Service = Product & { kg: string; serviceIndex: number; image?: undefined };
export type Item = Laptop | Service;
export type Cart = Record<string, number>;
export type Panel = "cart" | "favorites" | "menu" | Laptop | null;
export type Actions = {
  t: Labels; cart: Cart; favorites: string[];
  toggleFavorite(id: string): void; onBuy(product: Product): void;
};
export type Fields = { name: string; phone: string; fulfillment: "pickup" | "delivery"; address: string };
export type Errors = Partial<Record<"name" | "phone" | "address", "invalidName" | "invalidPhone" | "invalidAddress">>;
