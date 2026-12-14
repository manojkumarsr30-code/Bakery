"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const heroImage =
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -22]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.035, 1.075]);
  const textInitial = reducedMotion ? false : { y: "115%" };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="homepage-hero-title"
      className="relative isolate h-screen overflow-hidden bg-choc"
    >
      <motion.div
        aria-hidden="true"
        initial={reducedMotion ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0 0 0)" }}
        transition={{ duration: 1.35, delay: 0.08, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-0 bg-cover bg-no-repeat bg-[position:45%_center] md:bg-center"
        style={{
          backgroundImage: `url("${heroImage}")`,
          ...(reducedMotion ? {} : { y: backgroundY, scale: backgroundScale }),
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#21130F]/90 via-[#21130F]/60 to-[#21130F]/10"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-choc/65 via-transparent to-choc/15"
      />

      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-5 pb-24 pt-12 sm:px-8 lg:px-12">
        <div className="w-full max-w-[680px]">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mb-5 text-xs font-semibold uppercase tracking-[.28em] text-[#E8B66F] sm:text-sm"
          >
            Velacherry · Chennai
          </motion.p>

          <h1
            id="homepage-hero-title"
            className="font-display text-4xl leading-[1.08] text-[#FFF8EE] sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="block overflow-hidden whitespace-nowrap pb-1">
              <motion.span
                initial={textInitial}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Freshly
              </motion.span>{" "}
              <motion.span
                initial={textInitial}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Baked.
              </motion.span>
            </span>
            <span className="block overflow-hidden whitespace-nowrap pb-1 text-[.82em] italic leading-[1.16] text-[#F0CC9C]">
              <motion.span
                initial={textInitial}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Beautifully
              </motion.span>{" "}
              <motion.span
                initial={textInitial}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Made.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.82 }}
            className="mt-5 max-w-xl text-base leading-7 text-[#FFF8EE]/90 sm:text-lg sm:leading-8"
          >
            Discover the joy of freshly baked goodness, handcrafted treats and
            unforgettable flavours.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.96 }}
            className="mt-7 flex w-full flex-col gap-3 sm:w-fit sm:flex-row sm:gap-4"
          >
            <Link
              href="/menu"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#FFF8EE] bg-[#FFF8EE] px-6 py-3 text-sm font-semibold text-choc shadow-lg transition duration-300 hover:-translate-y-0.5 hover:border-[#D9A15F] hover:bg-[#D9A15F] hover:text-white active:scale-[.98] sm:px-7"
            >
              Explore Our Menu
            </Link>
            <Link
              href="/our-story"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#FFF8EE]/80 bg-white/10 px-6 py-3 text-sm font-semibold text-[#FFF8EE] backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#FFF8EE] hover:text-choc active:scale-[.98] sm:px-7"
            >
              Discover Our Bakery
            </Link>
          </motion.div>
        </div>
      </div>

      <Link
        href="/#signature-collection"
        onClick={(event) => {
          const target = document.getElementById("signature-collection");
          if (window.location.pathname === "/" && target) {
            event.preventDefault();
            window.history.pushState(null, "", "/#signature-collection");
            target.scrollIntoView({
              behavior: reducedMotion ? "auto" : "smooth",
              block: "start",
            });
          }
        }}
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[.24em] text-[#FFF8EE]/90 transition-colors hover:text-white sm:bottom-9 sm:text-xs"
      >
        <span>Scroll to explore</span>
        <motion.span
          aria-hidden="true"
          animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-lg leading-none"
        >
          ↓
        </motion.span>
      </Link>
    </section>
  );
}
