import Reveal from "@/components/Reveal";
import Img from "@/components/Img";
export const metadata = { title: "Our Story" };
export default function Page() {
  return <div className="max-w-6xl mx-auto px-4 md:px-8 py-14"><Reveal><h1 className="font-display text-5xl md:text-7xl">Our Story</h1></Reveal>
    <div className="grid md:grid-cols-2 gap-10 mt-12 items-center"><Reveal className="aspect-[4/5] rounded-t-[999px] rounded-b-3xl overflow-hidden"><Img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=80" alt="Fresh bread" className="w-full h-full" /></Reveal>
      <Reveal delay={0.15}><p className="text-lg leading-relaxed opacity-85">RELAX BAKERY is a neighbourhood bakery in Ashok Nagar, Velacherry. We believe a good bake needs three things: honest ingredients, patient hands and a little time.</p><p className="text-lg leading-relaxed opacity-85 mt-5">From birthday cakes to morning puffs, everything is made fresh each day — so every visit feels like coming home.</p></Reveal></div></div>;
}
