"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product, inr } from "@/lib/products";
import { useCart } from "@/components/CartProvider";
import Img from "@/components/Img";
export default function ProductDetail({ p }: { p: Product }) {
  const { add } = useCart(); const [qty, setQty] = useState(1); const [v, setV] = useState(p.variants?.[0]); const [done, setDone] = useState(false);
  return <div className="grid md:grid-cols-2 gap-10"><motion.div initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }} className="aspect-square rounded-3xl overflow-hidden bg-butter"><Img src={p.img} alt={p.name} className="w-full h-full" /></motion.div>
    <div><p className="text-xs uppercase tracking-[.3em] text-caramel">{p.category}</p><h1 className="font-display text-4xl md:text-5xl mt-2">{p.name}</h1>{p.price !== undefined && <p className="text-2xl mt-3 text-caramel">{inr(p.price)}</p>}<p className="mt-5 opacity-80">{p.long}</p>
      {p.variants && <div className="mt-6"><p className="text-sm font-medium mb-2">Options</p><div className="flex gap-2 flex-wrap">{p.variants.map(x => <button key={x} onClick={() => setV(x)} aria-pressed={v === x} className={`px-4 py-2 rounded-full border text-sm ${v === x ? "bg-choc text-cream border-choc" : "border-choc/30"}`}>{x}</button>)}</div></div>}
      <div className="mt-6 flex items-center gap-4"><div className="flex items-center border border-choc/30 rounded-full"><button aria-label="Decrease" className="w-10 h-10" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button><span className="w-8 text-center">{qty}</span><button aria-label="Increase" className="w-10 h-10" onClick={() => setQty(q => q + 1)}>+</button></div>
        <button className="btn btn-dark active:scale-95" onClick={() => { add(p.slug, qty, v); setDone(true); setTimeout(() => setDone(false), 1500); }}>{done ? "Added ✓" : "Add to Cart"}</button></div>
      <Link href="/cart" className="inline-block mt-6 link-u text-sm">View cart →</Link></div></div>;
}
