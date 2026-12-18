import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Product, availabilityLabel } from "@/data/products";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/products/${p.slug}`} className="group block">
      <div className="rounded-[2px] border border-cream/20 bg-earth p-2 shadow-2xl transition-all duration-500 group-hover:-translate-y-1 group-hover:border-gold/60">
        <div className="relative aspect-[4/5] overflow-hidden bg-deep/85">
          {p.images[0] ? (
            <>
              <Image
                src={p.images[0]}
                alt={p.name}
                fill
                sizes="(min-width:1280px) 25vw, (min-width:1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-deep/80 via-deep/15 to-transparent" />
            </>
          ) : (
            <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(181,154,112,0.16),transparent_65%)]">
              <Image
                src="/images/brand/LogoNew.png"
                alt=""
                aria-hidden
                width={220}
                height={220}
                className="h-auto w-32 opacity-25 transition-all duration-700 group-hover:scale-105 group-hover:opacity-40"
              />
            </div>
          )}

          <span className="absolute left-3 top-3 border border-cream/20 bg-deep/75 px-2.5 py-1 text-[10px] uppercase tracking-[.2em] text-cream/90 backdrop-blur-sm">
            {availabilityLabel[p.availability]}
          </span>
        </div>
      </div>

      <p className="mt-4 text-[10px] uppercase tracking-[.22em] text-gold">{p.category}</p>
      <h3 className="mt-1.5 font-serif text-2xl font-light text-cream transition-colors duration-300 group-hover:text-gold">
        {p.name}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-cream/70">{p.shortDescription}</p>
      <p className="mt-2 text-sm text-cream/90">{p.price ?? "Contact for Price"}</p>
      <span className="mt-3 inline-flex items-center gap-1.5 border-b border-gold/60 pb-0.5 text-[11px] uppercase tracking-[.2em] text-cream/85 transition-colors group-hover:border-gold group-hover:text-gold">
        View Details
        <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
