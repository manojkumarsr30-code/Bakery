"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";
export default function Reveal({ children, delay = 0, className = "", x = 0 }: { children: ReactNode; delay?: number; className?: string; x?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 40, x }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
export function Words({ text, className = "" }: { text: string; className?: string }) {
  return <span className={className} aria-label={text}>{text.split(" ").map((w, i) => <span key={i} className="inline-block overflow-hidden align-bottom"><motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.9 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>{w}&nbsp;</motion.span></span>)}</span>;
}
