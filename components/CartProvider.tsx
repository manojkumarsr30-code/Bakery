"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
export type Line = { slug: string; qty: number; variant?: string };
type Ctx = { lines: Line[]; count: number; bump: number; add: (s: string, q?: number, v?: string) => void; setQty: (s: string, v: string | undefined, q: number) => void; remove: (s: string, v?: string) => void };
const C = createContext<Ctx>(null as never);
export const useCart = () => useContext(C);
export default function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]); const [ready, setReady] = useState(false); const [bump, setBump] = useState(0);
  useEffect(() => { try { setLines(JSON.parse(localStorage.getItem("rb-cart") || "[]")); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem("rb-cart", JSON.stringify(lines)); }, [lines, ready]);
  const add: Ctx["add"] = (slug, qty = 1, variant) => { setBump(b => b + 1);
    setLines(l => l.some(x => x.slug === slug && x.variant === variant) ? l.map(x => x.slug === slug && x.variant === variant ? { ...x, qty: x.qty + qty } : x) : [...l, { slug, qty, variant }]); };
  const setQty: Ctx["setQty"] = (s, v, q) => setLines(l => q < 1 ? l.filter(x => !(x.slug === s && x.variant === v)) : l.map(x => x.slug === s && x.variant === v ? { ...x, qty: q } : x));
  const remove: Ctx["remove"] = (s, v) => setLines(l => l.filter(x => !(x.slug === s && x.variant === v)));
  return <C.Provider value={{ lines, count: lines.reduce((a, b) => a + b.qty, 0), bump, add, setQty, remove }}>{children}</C.Provider>;
}
