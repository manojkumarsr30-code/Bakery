"use client";
import Link from "next/link";
import { Product, inr } from "@/lib/products";
import { useCart } from "./CartProvider";
import Img from "./Img";
import Reveal from "./Reveal";
export default function ProductCard({
  p,
  i = 0,
  compactActions = false,
}: {
  p: Product;
  i?: number;
  compactActions?: boolean;
}) {
  const { add } = useCart();
  const actionClass = compactActions
    ? "whitespace-nowrap !px-2 !text-xs"
    : "whitespace-nowrap !px-4 text-sm";
  return <Reveal className={compactActions ? "h-full" : ""} delay={(i % 4) * 0.08}><article className="group h-full flex flex-col">
    <Link href={`/product/${p.slug}`} className="block overflow-hidden rounded-t-[999px] rounded-b-2xl aspect-[4/5] bg-butter">
      <Img src={p.img} alt={p.name} className="w-full h-full transition-transform duration-[900ms] group-hover:scale-110" /></Link>
    <div className="pt-4 flex-1 flex flex-col"><div><h3 className="font-display text-xl">{p.name}</h3>{p.price !== undefined && <p className="mt-1 font-semibold text-caramel">{inr(p.price)}</p>}</div>
      <p className="text-sm opacity-75 mt-1 flex-1">{p.desc}</p>
      <div className="flex gap-2 mt-4"><button onClick={() => add(p.slug, 1, p.variants?.[0])} className={`btn btn-dark !py-2 ${actionClass} active:scale-95`}>Add to Cart</button>
        <Link href={`/product/${p.slug}`} className={`btn btn-line !py-2 ${actionClass}`}>View Details</Link></div></div></article></Reveal>;
}
