"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { stegaClean } from "next-sanity";
import { resolveImageUrl } from "@/sanity/lib/image";
import type { SiteSettingsData } from "@/sanity/lib/types";

export default function Nav({ settings }: { settings: SiteSettingsData }) {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const logoSrc =
    resolveImageUrl(settings.logo, { width: 200, height: 200 }) ??
    "/images/brand/LogoNew.png";
  const navItems = settings.navItems;

  useEffect(() => {
    const handleScroll = () => setSolid(window.scrollY > 40);
    handleScroll();
    addEventListener("scroll", handleScroll, { passive: true });
    return () => removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setOpen(false), [path]);

  const cleanActive = (href: string) => {
    const clean = stegaClean(href);
    return clean === "/" ? path === "/" : path.startsWith(clean);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-5">
      <motion.div
        animate={{
          backgroundColor: open
            ? "rgba(43, 32, 27, 0.94)"
            : solid
              ? "rgba(43, 32, 27, 0.88)"
              : "rgba(56, 40, 32, 0.58)",
          boxShadow:
            solid || open
              ? "0 14px 40px rgba(15, 10, 8, 0.42)"
              : "0 8px 28px rgba(15, 10, 8, 0.22)",
          borderRadius: open ? 20 : 36,
        }}
        transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-7xl overflow-hidden border border-cream/20 backdrop-blur-xl"
      >
        <div className="flex h-14 items-center justify-between px-3 md:h-16 md:px-5">
          <Link href="/" aria-label={`${stegaClean(settings.name)} home`} className="group relative flex items-center gap-2.5">
            <span className="absolute -inset-2 rounded-full bg-gold/15 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
            <Image
              src={logoSrc}
              alt={stegaClean(settings.name)}
              width={996}
              height={1002}
              className="relative h-9 w-9 object-contain opacity-95 transition-transform duration-500 group-hover:scale-105 md:h-10 md:w-10"
              priority
            />
            <span className="hidden font-serif text-lg font-light tracking-[.16em] text-cream sm:block">
              {settings.navTitle}
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main" onMouseLeave={() => setHovered(null)}>
            {navItems.map(({ label, href }) => {
              const cleanHref = stegaClean(href);
              const isCurrent = cleanActive(cleanHref);
              const isHighlighted = isCurrent || hovered === cleanHref;
              return (
                <Link
                  key={cleanHref}
                  href={cleanHref}
                  onMouseEnter={() => setHovered(cleanHref)}
                  className={`relative rounded-full px-4 py-2.5 text-[11px] uppercase tracking-[.18em] transition-colors duration-300 ${
                    isCurrent ? "text-cream" : "text-cream/70 hover:text-cream"
                  }`}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : "nav-pill"}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className={`absolute inset-0 -z-10 rounded-full ${
                        isCurrent ? "border border-gold/40 bg-gold/20" : "bg-cream/10"
                      }`}
                    />
                  )}
                  <span className="relative">{label}</span>
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="relative z-10 rounded-full border border-cream/25 bg-deep/40 p-2 text-cream transition-colors hover:border-gold hover:text-gold md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence initial={!reduceMotion}>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden md:hidden"
              aria-label="Mobile"
            >
              <motion.ul
                initial="closed"
                animate="open"
                exit="closed"
                variants={{
                  open: {
                    transition: {
                      staggerChildren: reduceMotion ? 0 : 0.05,
                      delayChildren: reduceMotion ? 0 : 0.04,
                    },
                  },
                  closed: {},
                }}
                className="px-4 pb-5 pt-2"
              >
                {navItems.map(({ label, href }, index) => {
                  const cleanHref = stegaClean(href);
                  const isCurrent = cleanActive(cleanHref);
                  return (
                    <motion.li
                      key={cleanHref}
                      variants={{ open: { opacity: 1, x: 0 }, closed: { opacity: 0, x: -12 } }}
                      transition={{ duration: reduceMotion ? 0 : 0.28 }}
                    >
                      <Link
                        href={cleanHref}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between border-t border-cream/15 py-3.5 font-serif text-2xl font-light transition-colors ${
                          isCurrent ? "text-gold" : "text-cream/85 hover:text-cream"
                        }`}
                      >
                        <span>{label}</span>
                        <span className="font-sans text-xs tracking-[.2em] text-gold/60">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}
