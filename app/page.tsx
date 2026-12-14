import Link from "next/link";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Img from "@/components/Img";
import ProductCard from "@/components/ProductCard";
import Testimonials from "@/components/Testimonials";
import BrandExperience from "@/components/BrandExperience";
import { getProduct, products, inr } from "@/lib/products";
const categoryProducts = [products[0], products[2], products[3], products[5], products[7]];
const why = [["Baked fresh daily", "Nothing sits overnight. Every batch is made the same day."], ["Real ingredients", "Butter, cocoa and fruit — no shortcuts."], ["Made to order cakes", "Custom designs for every celebration."], ["Neighbourhood warmth", "Proudly serving Velacherry and beyond."]];
const signatureProductSlugs = ["birthday-cake", "black-forest", "chocolate-cake", "pastry", "veg-puff", "butter-cookies"];
const signatureProducts = signatureProductSlugs.map((slug) => {
  const product = getProduct(slug);
  if (!product) throw new Error(`Missing Signature Collection product: ${slug}`);
  return product;
});
export default function Home() {
  return <div className="overflow-x-clip">
    <Hero />
    <section id="signature-collection" className="max-w-7xl mx-auto px-4 md:px-8 mt-28"><Reveal><h2 className="font-display text-4xl md:text-5xl">Signature Collection</h2></Reveal>
      <div className="grid grid-cols-1 gap-5 mt-10 sm:grid-cols-2 lg:grid-cols-3">
        {signatureProducts.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 0.1} className="h-full">
          <Link href={`/product/${p.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl bg-butter shadow-sm transition-shadow duration-500 hover:shadow-xl">
            <Img src={p.img} alt={p.name} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-choc/75 via-transparent to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <p className="font-display text-2xl">{p.name}</p>
              {p.price !== undefined && <p className="text-sm">{inr(p.price)}</p>}
            </div>
          </Link>
        </Reveal>)}
      </div>
    </section>
    <section id="bakery-menu" className="mt-28 bg-cream py-16 md:py-20"><div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <Reveal><p className="mb-3 text-xs font-semibold uppercase tracking-[.25em] text-caramel">Made for every moment</p><h2 className="font-display text-4xl text-[#5A1F2B] md:text-5xl">Explore Our Categories</h2><p className="mt-3 max-w-xl text-sm text-choc/70 sm:text-base">From celebration cakes to everyday coffee and bakes, find a favourite for every kind of day.</p></Reveal>
        <Link href="/menu" className="link-u mb-1 w-fit text-sm font-semibold">View Full Menu <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="mt-9 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible md:mt-12 md:grid-cols-3 xl:grid-cols-5">
        {categoryProducts.map((p, i) => <div key={p.slug} className="w-[78vw] max-w-[280px] shrink-0 snap-start sm:w-auto sm:max-w-none">
          <ProductCard p={p} i={i} compactActions />
        </div>)}
      </div>
    </div></section>
    <section className="max-w-7xl mx-auto px-4 md:px-8 mt-28"><Reveal><h2 className="font-display text-4xl md:text-5xl">Bestselling Products</h2></Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">{[products[0], products[3], products[5], products[6]].map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}</div></section>
    <section className="max-w-7xl mx-auto px-4 md:px-8 mt-28 grid md:grid-cols-2 gap-10"><div><Reveal><h2 className="font-display text-4xl md:text-5xl">Freshly Baked Favourites</h2><p className="mt-4 opacity-75">Straight from the oven this morning.</p></Reveal>
        <Reveal delay={0.15} className="mt-8">
          <div className="group aspect-[4/3] overflow-hidden rounded-[2rem] border border-caramel/20 bg-butter shadow-[0_24px_55px_-35px_rgba(59,36,25,0.5)]">
            <Img
              src="https://images.pexels.com/photos/5112575/pexels-photo-5112575.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Freshly baked croissants and assorted breads displayed in a warm bakery"
              className="h-full w-full transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
        </Reveal>
      </div>
      <ul>{[products[3], products[8], products[9], products[7]].map((p, i) => <Reveal key={p.slug} delay={i * 0.1} x={40}><li><Link href={`/product/${p.slug}`} className="flex items-center gap-4 py-4 border-b border-choc/15 group"><div className="w-20 h-20 rounded-xl overflow-hidden"><Img src={p.img} alt={p.name} className="w-full h-full group-hover:scale-110 transition-transform duration-700" /></div><div className="flex-1"><p className="font-display text-xl">{p.name}</p><p className="text-sm opacity-70">{p.desc}</p></div>{p.price !== undefined && <span className="text-caramel font-semibold">{inr(p.price)}</span>}</Link></li></Reveal>)}</ul></section>
    <BrandExperience />
    <section className="mt-28 bg-choc text-cream"><div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid md:grid-cols-2 gap-10 items-center"><Reveal className="aspect-square rounded-3xl overflow-hidden"><Img src={products[2].img} alt={products[2].name} className="w-full h-full" /></Reveal>
      <Reveal><p className="uppercase tracking-[.3em] text-xs text-caramel">Special Celebration Quick Bites</p><h2 className="font-display text-4xl md:text-5xl mt-3">Make every moment a celebration</h2><p className="mt-4 opacity-80">Weddings, anniversaries, milestones — designed with you, baked by hand.</p><Link href="/quick-bites" className="btn mt-8 border-cream hover:bg-cream hover:text-choc">View Quick Bites</Link></Reveal></div></section>
    <section className="max-w-4xl mx-auto px-4 mt-28 text-center"><Reveal><h2 className="font-display text-4xl md:text-5xl">Our Bakery Story</h2><p className="mt-6 text-lg opacity-80">RELAX BAKERY began with a simple idea: a warm, unhurried place where good butter, patient dough and careful hands make everyday moments feel special.</p><Link href="/our-story" className="btn btn-line mt-8">Read our story</Link></Reveal></section>
    <section className="max-w-7xl mx-auto px-4 md:px-8 mt-28"><Reveal><h2 className="font-display text-4xl md:text-5xl">Why Choose Relax Bakery</h2></Reveal>
      <div className="grid md:grid-cols-4 gap-8 mt-10">{why.map(([t, d], i) => <Reveal key={t} delay={i * 0.1}><p className="font-display text-6xl text-caramel/50">0{i + 1}</p><h3 className="font-display text-xl mt-2">{t}</h3><p className="text-sm opacity-75 mt-2">{d}</p></Reveal>)}</div></section>
    <Testimonials />
    <section className="max-w-7xl mx-auto px-4 md:px-8 mt-28 grid md:grid-cols-2 gap-10"><Reveal><h2 className="font-display text-4xl md:text-5xl">Visit Our Bakery</h2><address className="not-italic mt-4 text-lg">No. 41, Ashok Nagar, Velacherry, Chennai – 600 042.</address><a className="btn btn-dark mt-6" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=No.+41+Ashok+Nagar+Velacherry+Chennai+600042">Get Directions</a></Reveal>
      <Reveal delay={0.15} className="bg-butter rounded-3xl p-8"><h3 className="font-display text-3xl">Say hello</h3><p className="mt-2 opacity-75">Order a custom cake or ask us anything.</p><div className="flex gap-3 mt-6 flex-wrap"><a href="tel:+918122339694" className="btn btn-dark">Call 81223 39694</a><Link href="/contact" className="btn btn-line">Contact Us</Link></div></Reveal></section></div>;
}
