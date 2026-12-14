"use client";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { getProduct, inr } from "@/lib/products";
import Img from "@/components/Img";
export default function CartPage() {
  const { lines, setQty, remove } = useCart();
  const rows = lines.map(l => ({ l, p: getProduct(l.slug)! })).filter(r => r.p);
  const hasUnpricedItems = rows.some(({ p }) => p.price === undefined);
  const sub = rows.reduce((a, r) => a + (r.p.price ?? 0) * r.l.qty, 0);
  return <div className="max-w-4xl mx-auto px-4 md:px-8 py-14"><h1 className="font-display text-5xl">Your Cart</h1>
    {!rows.length ? <div className="text-center py-20"><p className="text-xl opacity-75">Your cart is empty.</p><Link href="/menu" className="btn btn-dark mt-6">Browse the menu</Link></div> : <>
      <ul className="mt-8 divide-y divide-choc/15">{rows.map(({ l, p }) => <li key={p.slug + l.variant} className="py-5 flex gap-4 items-center"><div className="w-24 h-24 rounded-xl overflow-hidden shrink-0"><Img src={p.img} alt={p.name} className="w-full h-full" /></div>
        <div className="flex-1"><Link href={`/product/${p.slug}`} className="font-display text-xl">{p.name}</Link>{l.variant && <p className="text-sm opacity-70">{l.variant}</p>}{p.price !== undefined && <p className="text-caramel">{inr(p.price)}</p>}
          <div className="flex items-center gap-3 mt-2"><div className="flex items-center border border-choc/30 rounded-full"><button aria-label="Decrease" className="w-9 h-9" onClick={() => setQty(p.slug, l.variant, l.qty - 1)}>−</button><span className="w-7 text-center">{l.qty}</span><button aria-label="Increase" className="w-9 h-9" onClick={() => setQty(p.slug, l.variant, l.qty + 1)}>+</button></div><button className="text-sm underline" onClick={() => remove(p.slug, l.variant)}>Remove</button></div></div>
        {p.price !== undefined && <p className="font-semibold">{inr(p.price * l.qty)}</p>}</li>)}</ul>
        {hasUnpricedItems
          ? <p role="status" className="mt-8 rounded-xl bg-butter px-4 py-3 text-sm">Prices will be confirmed by the bakery before your order is finalized. No payment is collected at this step.</p>
          : <div className="mt-8 flex justify-between text-xl font-display"><span>Subtotal</span><span>{inr(sub)}</span></div>}
        <Link href="/place-order" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-bl-md rounded-br-3xl rounded-tl-3xl rounded-tr-3xl bg-choc px-8 py-3 text-sm font-semibold tracking-[.14em] text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-caramel hover:shadow-lg active:scale-[.98] sm:w-auto">
          PLACE YOUR ORDER <span aria-hidden="true">→</span>
        </Link></>}</div>;
}
