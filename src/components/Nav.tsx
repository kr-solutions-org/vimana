"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/config/site";

export default function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setSolid(window.scrollY > 40);
    handleScroll();
    addEventListener("scroll", handleScroll, { passive: true });
    return () => removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const active = (href: string) => href === "/" ? path === "/" : path.startsWith(href);

  return <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-5">
    <motion.div animate={{ backgroundColor: solid || open ? "rgba(243,234,223,.88)" : "rgba(250,246,239,.58)", boxShadow: solid || open ? "0 12px 35px rgba(56,40,32,.08)" : "0 8px 28px rgba(56,40,32,.025)" }} transition={{ duration: .45 }} className="mx-auto max-w-7xl rounded-full border border-earth/10 backdrop-blur-xl">
      <div className="flex h-14 items-center justify-between px-3 md:h-16 md:px-5">
        <Link href="/" aria-label="VIMĀNA Collective home" className="group relative flex items-center gap-2">
          <span className="absolute -inset-2 rounded-full bg-gold/10 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
          <Image src="/images/brand/lotus.jpg" alt="VIMĀNA Collective" width={1414} height={2000} className="relative h-10 w-auto mix-blend-multiply transition-transform duration-500 group-hover:scale-105 md:h-11" priority />
          <span className="hidden font-serif text-lg tracking-[.12em] text-deep sm:block">VIMĀNA</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main" onMouseLeave={() => setHovered(null)}>
          {nav.map(([label, href]) => <Link key={href} href={href} onMouseEnter={() => setHovered(href)} className="relative rounded-full px-4 py-2.5 text-[11px] uppercase tracking-[.18em] text-earth transition-colors duration-300 hover:text-deep">
            {(active(href) || hovered === href) && <motion.span layoutId="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} className={`absolute inset-0 -z-10 rounded-full ${active(href) ? "bg-earth/10" : "bg-gold/10"}`} />}<span className="relative">{label}</span>
          </Link>)}
        </nav>
        <button className="relative z-10 rounded-full p-2 text-earth transition-colors hover:bg-earth/10 md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      <AnimatePresence initial={!reduceMotion}>{open && <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .35, ease: [.22, 1, .36, 1] }} className="overflow-hidden md:hidden" aria-label="Mobile">
        <motion.ul initial="closed" animate="open" exit="closed" variants={{ open: { transition: { staggerChildren: reduceMotion ? 0 : .06, delayChildren: reduceMotion ? 0 : .05 } }, closed: {} }} className="px-4 pb-5 pt-2">
          {nav.map(([label, href], index) => <motion.li key={href} variants={{ open: { opacity: 1, x: 0 }, closed: { opacity: 0, x: -12 } }} transition={{ duration: reduceMotion ? 0 : .3 }}><Link href={href} className={`flex items-center justify-between border-t border-earth/10 py-3.5 font-serif text-2xl ${active(href) ? "text-gold" : "text-earth"}`}>{label}<span className="text-xs font-sans tracking-[.2em] opacity-40">{String(index + 1).padStart(2, "0")}</span></Link></motion.li>)}
        </motion.ul>
      </motion.nav>}</AnimatePresence>
    </motion.div>
  </header>;
}
