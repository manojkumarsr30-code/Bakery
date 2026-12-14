"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
export default function Loader() {
  const [on, setOn] = useState(true);
  useEffect(() => { const t = setTimeout(() => setOn(false), 1600); return () => clearTimeout(t); }, []);
  return <AnimatePresence>{on && <motion.div className="fixed inset-0 z-[100] bg-choc text-cream flex flex-col items-center justify-center" exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
    <motion.p initial={{ opacity: 0, letterSpacing: ".6em" }} animate={{ opacity: 1, letterSpacing: ".2em" }} transition={{ duration: 1.2 }} className="font-display text-3xl md:text-5xl">RELAX BAKERY</motion.p>
    <div className="mt-6 h-px w-40 bg-cream/20 overflow-hidden"><motion.div className="h-full bg-caramel" initial={{ x: "-100%" }} animate={{ x: 0 }} transition={{ duration: 1.3 }} /></div></motion.div>}</AnimatePresence>;
}
