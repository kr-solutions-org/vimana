import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { stegaClean } from "next-sanity";
import Reveal from "@/components/Reveal";
import { resolveImageUrl } from "@/sanity/lib/image";
import type { SiteSettingsData } from "@/sanity/lib/types";

export default function Footer({ settings }: { settings: SiteSettingsData }) {
  const watermarkSrc =
    resolveImageUrl(settings.watermark, { width: 1400 }) ??
    "/images/brand/watermark.png";

  return (
    <footer className="vimana-stage relative overflow-hidden border-t border-gold/25 bg-deep text-cream">
      <Image
        src={watermarkSrc}
        alt=""
        aria-hidden
        width={1414}
        height={2000}
        className="pointer-events-none absolute -right-20 top-1/2 h-[140%] w-auto -translate-y-1/2 opacity-[.06]"
      />

      <Reveal className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-3 md:px-10 lg:px-16">
        <div>
          <p className="font-sinhala text-4xl text-gold">{settings.sinhala}</p>
          <p className="mt-1 font-serif text-2xl font-light tracking-[.3em] text-cream">
            {settings.navTitle}
          </p>
          <div className="mt-4 h-px w-12 bg-gold/50" />
          <p className="mt-4 max-w-xs text-sm leading-6 text-cream/70">
            {settings.footerTagline}
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[.24em] text-gold">
            {settings.footerExploreHeading}
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {settings.navItems.map(({ label, href }) => {
              const cleanHref = stegaClean(href);
              return (
                <li key={cleanHref}>
                  <Link
                    href={cleanHref}
                    className="text-cream/75 transition-colors duration-300 hover:text-gold"
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[.24em] text-gold">
            {settings.footerConnectHeading}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {settings.instagram && (
              <a
                href={stegaClean(settings.instagram)}
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-cream/25 bg-deep/40 p-2.5 text-cream/85 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
              >
                <Instagram size={18} />
              </a>
            )}
            {settings.facebook && (
              <a
                href={stegaClean(settings.facebook)}
                aria-label="Facebook"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-cream/25 bg-deep/40 p-2.5 text-cream/85 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
              >
                <Facebook size={18} />
              </a>
            )}
            {settings.extraSocialLinks?.map((item) => {
              const cleanHref = stegaClean(item.href);
              const cleanLabel = stegaClean(item.label);
              return (
                <a
                  key={`${cleanLabel}-${cleanHref}`}
                  href={cleanHref}
                  aria-label={cleanLabel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-cream/25 bg-deep/40 px-3 py-2 text-xs uppercase tracking-[.16em] text-cream/85 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
                >
                  {item.label}
                  <ArrowUpRight size={13} />
                </a>
              );
            })}
          </div>
          {settings.email && <p className="mt-5 text-sm text-cream/70">{settings.email}</p>}
          {settings.location && <p className="mt-1 text-sm text-cream/70">{settings.location}</p>}
        </div>
      </Reveal>

      <div className="relative border-t border-cream/10 py-5 text-center text-xs tracking-wider text-cream/50">
        © {new Date().getFullYear()} {settings.name}. {settings.copyrightText}
      </div>
    </footer>
  );
}
