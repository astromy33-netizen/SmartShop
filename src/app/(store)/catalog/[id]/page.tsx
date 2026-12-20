import { notFound } from "next/navigation";
import { brand } from "@/shop/brand";
import { laptops } from "@/shop/catalog";
import { ProductDetails } from "@/shop/Products";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const laptop = laptops.find(item => item.id === id);
  if (!laptop) notFound();
  return { title: laptop.name + " · " + brand.name };
}

export default async function LaptopPage({ params }: Props) {
  const { id } = await params;
  if (!laptops.some(item => item.id === id)) notFound();
  return <ProductDetails id={id} />;
}
