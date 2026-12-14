import { notFound } from "next/navigation";
import { products, getProduct } from "@/lib/products";
import ProductDetail from "./ProductDetail";
import ProductCard from "@/components/ProductCard";
export function generateStaticParams() { return products.map(p => ({ slug: p.slug })); }
export function generateMetadata({ params }: { params: { slug: string } }) { const p = getProduct(params.slug); return { title: p?.name, description: p?.desc }; }
export default function Page({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug); if (!p) notFound();
  const rel = products.filter(x => x.slug !== p.slug).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 4);
  return <div className="max-w-7xl mx-auto px-4 md:px-8 py-14"><ProductDetail p={p} /><h2 className="font-display text-3xl mt-24">You may also like</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">{rel.map((r, i) => <ProductCard key={r.slug} p={r} i={i} />)}</div></div>;
}
