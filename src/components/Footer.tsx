import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook } from "lucide-react";
import Reveal from "@/components/Reveal";
import { site, nav } from "@/config/site";

export default function Footer() {
  return (
    <footer className="vimana-stage relative overflow-hidden border-t border-gold/25 bg-deep text-cream">
      <Image
        src="/images/brand/watermark.png"
        alt=""
        aria-hidden
        width={1414}
        height={2000}
        className="pointer-events-none absolute -right-20 top-1/2 h-[140%] w-auto -translate-y-1/2 opacity-[.06]"
      />

      <Reveal className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-3 md:px-10 lg:px-16">
        <div>
          <p className="font-sinhala text-4xl text-gold">{site.sinhala}</p>
          <p className="mt-1 font-serif text-2xl font-light tracking-[.3em] text-cream">VIMĀNA</p>
          <div className="mt-4 h-px w-12 bg-gold/50" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-cream/70">
            Sri Lankan heritage, craftsmanship and thoughtful living.
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[.24em] text-gold">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-cream/75 transition-colors duration-300 hover:text-gold"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[.24em] text-gold">Connect</p>
          <div className="mt-4 flex gap-3">
            <a
              href={site.instagram}
              aria-label="Instagram"
              target="_blank"
              rel="noopener"
              className="rounded-full border border-cream/25 bg-deep/40 p-2.5 text-cream/85 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram size={18} />
            </a>
            <a
              href={site.facebook}
              aria-label="Facebook"
              target="_blank"
              rel="noopener"
              className="rounded-full border border-cream/25 bg-deep/40 p-2.5 text-cream/85 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
            >
              <Facebook size={18} />
            </a>
          </div>
          {site.email && <p className="mt-5 text-sm text-cream/70">{site.email}</p>}
          {site.location && <p className="mt-1 text-sm text-cream/70">{site.location}</p>}
        </div>
      </Reveal>

      <div className="relative border-t border-cream/10 py-5 text-center text-xs tracking-wider text-cream/50">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
