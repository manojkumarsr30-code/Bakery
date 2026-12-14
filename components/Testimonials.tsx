"use client";

import { createRef, useEffect, useMemo, useState, type RefObject } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const testimonials = [
  {
    quote: "The truffle cake was the star of my son’s birthday.",
    author: "Priya S.",
    alignment: "text-left",
    quoteAlignment: "self-start",
    cardStyle:
      "rounded-tl-[3rem] rounded-tr-2xl rounded-br-2xl rounded-bl-2xl bg-cream text-choc",
  },
  {
    quote: "Best croissants in Velacherry, hands down.",
    author: "Arun K.",
    alignment: "text-right",
    quoteAlignment: "self-end",
    cardStyle:
      "rounded-tl-2xl rounded-tr-[3rem] rounded-br-2xl rounded-bl-2xl bg-choc text-cream",
  },
  {
    quote: "Beautiful tier cake for our anniversary.",
    author: "Meera & Raj",
    alignment: "text-center",
    quoteAlignment: "self-center",
    cardStyle:
      "rounded-tl-2xl rounded-tr-2xl rounded-br-[3rem] rounded-bl-2xl border-2 border-caramel/40 bg-butter text-choc",
  },
];

const contentVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.06 },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

const quoteMarkVariants = {
  hidden: { opacity: 0, scale: 0.7, rotate: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const reducedContentVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0 } },
};

const reducedTextVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0, transition: { duration: 0 } },
};

const reducedQuoteMarkVariants = {
  hidden: { opacity: 1, scale: 1, rotate: 0 },
  visible: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0 } },
};

type CardRef = RefObject<HTMLDivElement>;

function TestimonialCard({
  testimonial,
  index,
  cardRef,
  nextCardRef,
  desktop,
  reduceMotion,
}: {
  testimonial: (typeof testimonials)[number];
  index: number;
  cardRef: CardRef;
  nextCardRef?: CardRef;
  desktop: boolean;
  reduceMotion: boolean;
}) {
  const { scrollYProgress } = useScroll({
    target: nextCardRef ?? cardRef,
    offset: ["start end", "start 112px"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 38,
    restDelta: 0.001,
  });
  const scale = useTransform(progress, [0, 1], [1, 0.95]);
  const y = useTransform(progress, [0, 1], [0, -20]);
  const opacity = useTransform(progress, [0, 1], [1, 0.5]);
  const scrollStyle =
    desktop && nextCardRef && !reduceMotion ? { scale, y, opacity } : undefined;
  const cardVariants = reduceMotion ? reducedContentVariants : contentVariants;
  const copyVariants = reduceMotion ? reducedTextVariants : textVariants;
  const markVariants = reduceMotion ? reducedQuoteMarkVariants : quoteMarkVariants;

  return (
    <div
      ref={cardRef}
      className="relative mb-7 md:sticky md:top-28 md:mb-8"
      style={{ zIndex: (index + 1) * 10 }}
    >
      <motion.blockquote
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={cardVariants}
        style={scrollStyle}
        className={`flex min-h-[22rem] flex-col justify-center p-7 shadow-lg sm:p-10 md:min-h-[24rem] md:p-12 ${testimonial.cardStyle}`}
      >
        <motion.span
          aria-hidden="true"
          variants={markVariants}
          className={`font-display text-[7rem] leading-[.32] text-caramel sm:text-[8rem] ${testimonial.quoteAlignment}`}
        >
          “
        </motion.span>
        <motion.p
          variants={copyVariants}
          className={`mt-6 max-w-4xl font-display text-[2rem] leading-snug sm:text-4xl md:text-5xl ${testimonial.alignment}`}
        >
          {testimonial.quote}
        </motion.p>
        <motion.footer
          variants={copyVariants}
          className={`mt-7 text-base font-semibold tracking-[.12em] text-caramel sm:text-lg ${testimonial.alignment}`}
        >
          — {testimonial.author}
        </motion.footer>
      </motion.blockquote>
    </div>
  );
}

export default function Testimonials() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [desktop, setDesktop] = useState(false);
  const cardRefs = useMemo(
    () => testimonials.map(() => createRef<HTMLDivElement>()),
    [],
  );

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const headingVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: "easeOut",
        staggerChildren: shouldReduceMotion ? 0 : 0.1,
      },
    },
  };
  const headingItemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.45, ease: "easeOut" },
    },
  };

  return (
    <section
      className="mt-28 bg-blush py-20 md:py-24"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }}
          variants={headingVariants}
          className="mx-auto mb-10 flex min-h-[28svh] max-w-3xl flex-col justify-center text-center md:mb-14"
        >
          <motion.h2
            id="testimonials-heading"
            variants={headingItemVariants}
            className="font-display text-4xl text-choc sm:text-5xl md:text-6xl"
          >
            Customer Testimonials
          </motion.h2>
          <motion.p
            variants={headingItemVariants}
            className="mt-4 text-base text-choc/70 sm:text-lg"
          >
            Sweet words from our happy customers.
          </motion.p>
        </motion.header>

        <div className="relative">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.author}
              testimonial={testimonial}
              index={index}
              cardRef={cardRefs[index]}
              nextCardRef={cardRefs[index + 1]}
              desktop={desktop}
              reduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
