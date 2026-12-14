"use client";

import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";

function WheatSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 180"
      fill="none"
      className={className}
    >
      <path d="M50 170C50 125 48 77 50 18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M50 141 31 121M50 124l20-22M49 105 30 86M50 87l19-20M50 69 34 52M50 51l15-18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M32 121c-11 0-17-7-17-17 10 0 17 6 17 17ZM69 102c11 0 17-7 17-17-10 0-17 6-17 17ZM31 86c-10 0-15-6-15-15 9 0 15 5 15 15ZM68 67c10 0 15-6 15-15-9 0-15 5-15 15ZM34 52c-9 0-13-5-13-13 8 0 13 4 13 13ZM65 33c8 0 13-5 13-13-8 0-13 4-13 13ZM50 19c-8-5-9-12-5-19 7 4 9 10 5 19Z" fill="currentColor" fillOpacity=".14" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  );
}

export default function BrandExperience() {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(pointerY, { stiffness: 90, damping: 22, mass: 0.6 });
  const rotateY = useSpring(pointerX, { stiffness: 90, damping: 22, mass: 0.6 });

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 7);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -7);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.section
      aria-label="The RELAX BAKERY way"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-20 overflow-hidden bg-[#F7EFE3] py-14 sm:py-16 md:mt-24 md:py-20"
    >
      <div className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#D6A15F]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#8C4B2D]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[.3em] text-caramel">
            A little more than a bakery
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-choc sm:text-5xl">
            Made with care.
            <br />
            Shared with joy.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-choc/70">
            From our oven to your table, every bake carries a little warmth,
            patience and love.
          </p>
          <div className="mt-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.2em] text-choc/60">
            <span className="h-px w-10 bg-caramel/70" />
            Freshly made in Velacherry
          </div>
        </div>

        <div
          className="relative mx-auto flex aspect-square w-full max-w-[560px] items-center justify-center"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          style={{ perspective: 1000 }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-[8%] rounded-full border border-[#C58B4D]/30"
            animate={reduceMotion ? undefined : { rotate: 360 }}
            transition={reduceMotion ? undefined : { duration: 80, ease: "linear", repeat: Infinity }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-[14%] rounded-full border border-dashed border-[#C58B4D]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[20%] rounded-full bg-[radial-gradient(circle,_rgba(214,161,95,0.2)_0%,_rgba(214,161,95,0.06)_45%,_transparent_72%)] blur-md"
          />

          <WheatSprig className="pointer-events-none absolute left-[3%] top-[19%] h-[32%] w-[20%] -rotate-[24deg] text-[#B88142]/70" />
          <WheatSprig className="pointer-events-none absolute bottom-[17%] right-[4%] h-[31%] w-[19%] rotate-[28deg] text-[#B88142]/65" />

          <span aria-hidden="true" className="absolute left-[22%] top-[20%] h-1.5 w-1.5 rounded-full bg-caramel/70 shadow-[0_0_16px_4px_rgba(197,139,77,0.35)]" />
          <span aria-hidden="true" className="absolute right-[20%] top-[34%] h-1 w-1 rounded-full bg-[#8C4B2D]/60" />
          <span aria-hidden="true" className="absolute bottom-[22%] left-[28%] h-1 w-1 rounded-full bg-caramel/70" />
          <span aria-hidden="true" className="absolute bottom-[31%] right-[24%] h-1.5 w-1.5 rounded-full bg-caramel/60 shadow-[0_0_14px_4px_rgba(197,139,77,0.3)]" />

          <motion.div
            className="relative z-10 w-[78%] overflow-hidden rounded-[2rem] border border-white/60 bg-choc shadow-[0_35px_80px_-32px_rgba(59,36,25,0.65)] sm:w-[74%]"
            style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
          >
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={reduceMotion ? undefined : { duration: 5.5, ease: "easeInOut", repeat: Infinity }}
              className="relative aspect-[3/2]"
            >
              <Image
                src="/images/relax-bakery-logo.png"
                alt="RELAX BAKERY — Baked with Love"
                fill
                sizes="(max-width: 640px) 78vw, (max-width: 1024px) 52vw, 430px"
                className="object-contain"
              />
            </motion.div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/20" />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
