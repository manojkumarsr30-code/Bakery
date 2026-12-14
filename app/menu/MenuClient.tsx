"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { products, categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
export default function MenuClient() {
  const sp = useSearchParams(), router = useRouter(); const q = (sp.get("q") || "").toLowerCase(); const cat = sp.get("cat") || "";
  const list = products.filter(p => (!cat || p.category === cat) && (!q || (p.name + p.desc + p.category).toLowerCase().includes(q)));
  const chip = (c: string, on: boolean) => <button key={c || "all"} onClick={() => router.push(c ? `?cat=${encodeURIComponent(c)}` : "?")} className={`px-4 py-2 rounded-full text-sm border transition ${on ? "bg-choc text-cream border-choc" : "border-choc/30 hover:border-choc"}`}>{c || "All"}</button>;
  return <div className="max-w-7xl mx-auto px-4 md:px-8 py-14"><h1 className="font-display text-5xl">Our Menu</h1>
    {q && <p className="mt-2 opacity-70">Results for “{sp.get("q")}”</p>}
    <div className="flex gap-2 flex-wrap mt-6">{chip("", !cat)}{categories.map(c => chip(c, cat === c))}</div>
    {list.length ? <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">{list.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}</div> : <p className="mt-16 text-center opacity-70">No products found. Try another search.</p>}</div>;
}
