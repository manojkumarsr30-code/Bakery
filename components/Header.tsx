"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "./CartProvider";

const nav = [
  ["Home", "/"],
  ["Our Story", "/our-story"],
  ["Menu", "/menu"],
  ["Quick Bites", "/quick-bites"],
  ["Contact Us", "/contact"],
];

const navLinkClass =
  "relative inline-block whitespace-nowrap py-1 transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#D6A15F] after:transition-transform after:duration-300 hover:text-[#D6A15F] hover:after:scale-x-100 focus-visible:text-[#D6A15F] focus-visible:after:scale-x-100";

const icons = {
  search: "M21 21l-4.3-4.3M11 18a7 7 0 100-14 7 7 0 000 14z",
  cart: "M6 7h12l-1 13H7L6 7zm3 0a3 3 0 016 0",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  location:
    "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1116 0zM12 10a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  clock:
    "M12 22a10 10 0 110-20 10 10 0 010 20zM12 6v6l4 2",
};

function Icon({ path, size = 22 }: { path: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export default function Header() {
  const { count, bump } = useCart();
  const path = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const updateStickyState = () => setStuck(window.scrollY > 40);
    updateStickyState();
    window.addEventListener("scroll", updateStickyState, { passive: true });
    return () => window.removeEventListener("scroll", updateStickyState);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [path]);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(`/menu?q=${encodeURIComponent(query)}`);
  };

  const iconButton =
    "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/10 hover:text-[#D6A15F]";
  const cartLink =
    "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/10 hover:text-[#D6A15F]";

  return (
    <>
      <div className="border-b border-[#C89B5C]/30 bg-[#FFF8ED] px-5 py-3 sm:px-6 lg:px-[26px]">
        <div className="grid w-full grid-cols-1 items-center gap-y-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-x-5 lg:gap-y-0">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 whitespace-nowrap font-display text-lg tracking-[.14em] text-[#42251A] lg:justify-self-start lg:gap-3 sm:text-2xl lg:text-3xl"
            aria-label="RELAX BAKERY home"
          >
            <Image
              src="/images/relax-bakery-logo.png"
              alt=""
              width={96}
              height={64}
              priority
              className="h-12 w-[72px] shrink-0 object-contain sm:h-14 sm:w-[84px] lg:h-16 lg:w-24"
            />
            <span>
              RELAX <span className="text-[#B68A52]">BAKERY</span>
            </span>
          </Link>

          <div className="text-center font-display text-[#B68A52] lg:justify-self-center">
            <p className="text-xs font-bold tracking-[.16em] sm:text-sm lg:text-base">
              THE ART OF FRESH BAKING
            </p>
            <p className="mt-1 flex items-center justify-center gap-2 text-xs font-semibold tracking-[.18em] sm:text-[13px]">
              <span className="h-px w-7 bg-[#B68A52]/70 sm:w-9" aria-hidden="true" />
              SINCE 2024
              <span className="h-px w-7 bg-[#B68A52]/70 sm:w-9" aria-hidden="true" />
            </p>
          </div>

          <div className="flex flex-col items-center gap-1 text-[10px] text-[#42251A] sm:text-[11px] lg:items-end lg:justify-self-end lg:text-xs">
            <p className="flex items-center justify-center gap-1.5 whitespace-nowrap lg:justify-end">
              <span className="text-[#B68A52]">
                <Icon path={icons.location} size={17} />
              </span>
              Velacherry, Chennai
            </p>
            <p className="flex items-center justify-center gap-1.5 whitespace-nowrap lg:justify-end">
              <span className="text-[#B68A52]">
                <Icon path={icons.clock} size={17} />
              </span>
              09:00 AM - 09:00 PM
            </p>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 ${
          menuOpen ? "z-[60]" : "z-40"
        } border-b border-[#C89B5C]/25 bg-[#3B2118] transition-shadow duration-300 ${
          stuck ? "shadow-md" : "shadow-none"
        }`}
      >
        <div className="hidden h-[68px] w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-5 lg:grid sm:px-6 lg:px-[26px]">
          <div aria-hidden="true" />
          <nav
            aria-label="Primary"
            className="flex items-center justify-self-center gap-5 text-sm font-medium xl:gap-8"
          >
            {nav.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={`${navLinkClass} ${
                  path === href ? "text-[#D6A15F]" : "text-white"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex min-w-0 items-center justify-self-end gap-3 xl:gap-5">
            <div className="flex w-full min-w-[44px] max-w-[360px] justify-end">
              <AnimatePresence initial={false} mode="wait">
                {searchOpen ? (
                  <motion.form
                    key="desktop-search-form"
                    onSubmit={submitSearch}
                    initial={{ width: 44, opacity: 0 }}
                    animate={{ width: "100%", opacity: 1 }}
                    exit={{ width: 44, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="flex h-11 min-w-0 items-center overflow-hidden rounded-full border border-[#3B2419]/35 bg-[#FFF8EE] px-3"
                  >
                    <input
                      value={query}
                      onChange={(event) => setQuery(event.target.value)}
                      placeholder="Search cakes, pastries & more..."
                      aria-label="Search products"
                      className="min-w-0 flex-1 bg-transparent text-sm text-[#3B2419] outline-none placeholder:text-[#3B2419]/55"
                    />
                    <button
                      type="button"
                      aria-label="Close search"
                      onClick={() => setSearchOpen(false)}
                      className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#3B2419]/70 transition hover:bg-[#3B2419]/10"
                    >
                      <Icon path={icons.close} />
                    </button>
                  </motion.form>
                ) : (
                  <motion.button
                    key="desktop-search-button"
                    type="button"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    aria-label="Open search"
                    onClick={() => setSearchOpen(true)}
                    className={iconButton}
                  >
                    <Icon path={icons.search} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/cart"
              className={cartLink}
              aria-label={`Cart, ${count} items`}
            >
              <Icon path={icons.cart} />
              <motion.span
                key={bump}
                initial={{ scale: 1.8 }}
                animate={{ scale: 1 }}
                className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#C58B4D] px-1 text-[11px] text-white"
              >
                {count}
              </motion.span>
            </Link>
          </div>
        </div>

        <div className="flex h-14 items-center justify-between px-4 lg:hidden">
          <button
            type="button"
            className={iconButton}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Icon path={icons.menu} />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className={iconButton}
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((current) => !current)}
            >
              <Icon path={searchOpen ? icons.close : icons.search} />
            </button>
            <Link
              href="/cart"
              className={cartLink}
              aria-label={`Cart, ${count} items`}
            >
              <Icon path={icons.cart} />
              <motion.span
                key={bump}
                initial={{ scale: 1.8 }}
                animate={{ scale: 1 }}
                className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#C58B4D] px-1 text-[11px] text-white"
              >
                {count}
              </motion.span>
            </Link>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {searchOpen && (
            <motion.form
              onSubmit={submitSearch}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden px-4 pb-3 lg:hidden"
            >
              <div className="flex h-11 items-center rounded-full border border-[#3B2419]/35 bg-[#FFF8EE] px-4">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search cakes, pastries & more..."
                  aria-label="Search products"
                  className="min-w-0 flex-1 bg-transparent text-sm text-[#3B2419] outline-none placeholder:text-[#3B2419]/55"
                />
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                className="fixed inset-0 z-50 bg-[#3B2419]/50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMenuOpen(false)}
              />
              <motion.aside
                role="dialog"
                aria-label="Menu"
                aria-modal="true"
                className="fixed bottom-0 left-0 top-0 z-50 flex w-[85%] max-w-sm flex-col bg-[#3B2419] p-6 text-white"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "tween", duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  className={`${iconButton} self-end`}
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon path={icons.close} />
                </button>
                <nav aria-label="Mobile" className="mt-6 flex flex-col gap-5">
                  {nav.map(([label, href], index) => (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + index * 0.07 }}
                    >
                      <Link
                        href={href}
                        className={`${navLinkClass} font-display text-3xl ${
                          path === href ? "text-[#D6A15F]" : "text-white"
                        }`}
                      >
                        {label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
                <p className="mt-auto text-sm text-white/70">
                  No. 41, Ashok Nagar, Velacherry, Chennai – 600 042.
                  <br />
                  81223 39694
                </p>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
