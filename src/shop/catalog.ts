import type { Laptop, Service } from "./types";
// Демонстрационный ассортимент. Цены в сомах. Номер изображения — ячейка сетки 3 × 3.
export const laptops: Laptop[] = [
  { id: "air-m2", name: "Apple MacBook Air M2", image: 0, tags: ["study", "work"], badge: "hit", screen: 13.6, cpu: "Apple M2", ram: 8, ssd: 256, gpu: "Apple GPU 8-core", price: 74900 },
  { id: "rog-g16", name: "ASUS ROG Strix G16", image: 1, tags: ["gaming", "design"], badge: "new", screen: 16, cpu: "Intel Core i7-13650HX", ram: 16, ssd: 1024, gpu: "GeForce RTX 4060", price: 129900 },
  { id: "ideapad-3", name: "Lenovo IdeaPad Slim 3", image: 2, tags: ["study", "work"], screen: 15.6, cpu: "AMD Ryzen 5 7530U", ram: 16, ssd: 512, gpu: "AMD Radeon", price: 40500, oldPrice: 45000 },
  { id: "zenbook-14", name: "ASUS Zenbook 14 OLED", image: 3, tags: ["work", "design"], screen: 14, cpu: "Intel Core Ultra 7 155H", ram: 16, ssd: 1024, gpu: "Intel Arc", price: 89900 },
  { id: "hp-15", name: "HP Laptop 15", image: 4, tags: ["study"], screen: 15.6, cpu: "Intel Core i3-1315U", ram: 8, ssd: 512, gpu: "Intel UHD", price: 34900 },
  { id: "legion-5", name: "Lenovo Legion 5", image: 5, tags: ["gaming", "design"], screen: 16, cpu: "AMD Ryzen 7 7840HS", ram: 32, ssd: 1024, gpu: "GeForce RTX 4070", price: 145000 },
  { id: "pro-m3", name: "Apple MacBook Pro M3 Pro", image: 6, tags: ["work", "design"], badge: "new", screen: 14.2, cpu: "Apple M3 Pro", ram: 18, ssd: 512, gpu: "Apple GPU 14-core", price: 165900 },
  { id: "aspire-5", name: "Acer Aspire 5", image: 7, tags: ["study", "work"], screen: 15.6, cpu: "Intel Core i5-1335U", ram: 16, ssd: 512, gpu: "Intel Iris Xe", price: 49000 },
  { id: "inspiron-14", name: "Dell Inspiron 14", image: 8, tags: ["study", "work"], screen: 14, cpu: "Intel Core i5-1335U", ram: 16, ssd: 512, gpu: "Intel Iris Xe", price: 56900 },
];

export const services: Service[] = [
  { serviceIndex: 0, id: "setup", name: "Настройка ноутбука", kg: "Ноутбукту жөндөө", price: 1200 },
  { serviceIndex: 1, id: "software", name: "Установка программ", kg: "Программаларды орнотуу", price: 800 },
  { serviceIndex: 2, id: "cleaning", name: "Чистка и профилактика", kg: "Тазалоо жана тейлөө", price: 1500 },
];

export const catalog = [...laptops, ...services];
export const money = (amount: number) => amount.toLocaleString("ru-RU") + " сом";
export const maxQuantity = 10;
