"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, categoryId } from "@/lib/products";

const mapUrl = "https://www.google.com/maps/search/?api=1&query=No.+41+Ashok+Nagar+Velacherry+Chennai+600042";
const quickLinks = [["Home", "/"], ["Our Story", "/our-story"], ["Menu / Products", "/menu"], ["Contact Us", "/contact"]];
const desktopQuickLinks = [["Home", "/"], ["Our Story", "/our-story"], ["Menu", "/menu"], ["Quick Bites", "/quick-bites"], ["Contact Us", "/contact"], ["Cart", "/cart"]];
const socials = [["Instagram", "https://instagram.com"], ["Facebook", "https://facebook.com"], ["WhatsApp", "https://wa.me/918122339694"]];

type AccordionSection = "quick-links" | "categories" | "visit-us" | "contact-us";

export default function Footer() {
  const [expanded, setExpanded] = useState<Record<AccordionSection, boolean>>({
    "quick-links": false,
    categories: false,
    "visit-us": false,
    "contact-us": false,
  });

  const toggle = (section: AccordionSection) => {
    setExpanded((current) => ({ ...current, [section]: !current[section] }));
  };

  const accordion = (section: AccordionSection, title: string, children: React.ReactNode) => {
    const panelId = `footer-${section}`;
    return <section key={section} className="border-b border-cream/20">
      <button
        type="button"
        className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold tracking-[.12em] hover:text-caramel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
        aria-expanded={expanded[section]}
        aria-controls={panelId}
        onClick={() => toggle(section)}
      >
        <span>{title}</span>
        <motion.svg
          aria-hidden="true"
          className="h-4 w-4 shrink-0"
          viewBox="0 0 20 20"
          fill="none"
          animate={{ rotate: expanded[section] ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </motion.svg>
      </button>
      <AnimatePresence initial={false}>
        {expanded[section] && <motion.div
          id={panelId}
          key="content"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="space-y-3 pb-5 text-sm text-cream/80">{children}</div>
        </motion.div>}
      </AnimatePresence>
    </section>;
  };

  return <footer className="mt-24 bg-choc text-cream">
    <div className="mx-auto hidden max-w-7xl grid-cols-4 gap-10 px-6 py-16 md:grid md:px-8">
      <div>
        <div className="flex items-center gap-2">
          <Image
            src="/images/relax-bakery-logo.png"
            alt=""
            width={96}
            height={64}
            className="h-16 w-24 shrink-0 rounded-xl bg-[#FFF8EE] p-1 object-contain sm:h-[72px] sm:w-[108px]"
          />
          <p className="font-display text-2xl tracking-[.15em]">RELAX <span className="text-caramel">BAKERY</span></p>
        </div>
        <p className="mt-4 text-sm opacity-75">Handcrafted cakes, pastries and breads, baked fresh every day in Velacherry.</p>
        <div className="mt-5 flex gap-3">{socials.map(([name, href]) => <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/40 text-xs transition hover:bg-caramel">{name[0]}</a>)}</div>
      </div>
      <div>
        <h4 className="mb-4 font-display text-xl">Quick Links</h4>
        <ul className="space-y-2 text-sm">{desktopQuickLinks.map(([name, href]) => <li key={href}><Link href={href} className="link-u">{name}</Link></li>)}</ul>
      </div>
      <div>
        <h4 className="mb-4 font-display text-xl">Categories</h4>
        <ul className="space-y-2 text-sm">{categories.map((category) => <li key={category}><Link href={`/quick-bites#${categoryId(category)}`} className="link-u">{category}</Link></li>)}</ul>
      </div>
      <div>
        <h4 className="mb-4 font-display text-xl">Visit Us</h4>
        <address className="space-y-2 text-sm not-italic">
          <p>No. 41, Ashok Nagar, Velacherry, Chennai – 600 042.</p>
          <p><a href={mapUrl} target="_blank" rel="noreferrer" className="link-u">Get Directions</a></p>
          <p>Phone: <a href="tel:+918122339694" className="link-u">81223 39694</a></p>
        </address>
      </div>
    </div>

    <div className="mx-auto max-w-7xl px-6 py-8 md:hidden">
      <div className="mb-8 flex items-center gap-3">
        <Image
          src="/images/relax-bakery-logo.png"
          alt=""
          width={96}
          height={64}
          className="h-16 w-24 shrink-0 rounded-xl bg-[#FFF8EE] p-1 object-contain sm:h-[72px] sm:w-[108px]"
        />
        <p className="font-display text-2xl tracking-[.15em]">RELAX <span className="text-caramel">BAKERY</span></p>
      </div>
      {accordion("quick-links", "QUICK LINKS", quickLinks.map(([name, href]) => <Link key={href} href={href} className="block py-1 hover:text-caramel">{name}</Link>))}
      {accordion("categories", "CATEGORIES", categories.map((category) => <Link key={category} href={`/quick-bites#${categoryId(category)}`} className="block py-1 hover:text-caramel">{category}</Link>))}
      {accordion("visit-us", "VISIT US", <>
        <p>No. 41, Ashok Nagar,<br />Velacherry, Chennai – 600 042.</p>
        <a href={mapUrl} target="_blank" rel="noreferrer" className="inline-block py-1 text-caramel underline underline-offset-4">Get Directions</a>
      </>)}
      {accordion("contact-us", "CONTACT US", <p>Phone: <a href="tel:+918122339694" className="py-1 text-caramel underline underline-offset-4">81223 39694</a></p>)}
    </div>

    <p className="border-t border-cream/15 px-6 py-6 text-center text-sm font-semibold tracking-wide md:text-base">© 2026 RELAX BAKERY. All rights reserved.</p>
  </footer>;
}
