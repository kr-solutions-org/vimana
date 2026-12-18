import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { products, getProduct, availabilityLabel } from "@/data/products";
import Gallery from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import { waLink } from "@/config/site";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  return { title: product?.name ?? "Product", description: product?.shortDescription };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const message = `Hello Vimana Collective, I am interested in ${product.name}. Could you please share more information about this product?`;

  return (
    <section className="vimana-stage relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-deep pt-28 pb-24 text-cream md:pt-36">
      <div className="pointer-events-none absolute right-[8%] top-[14%] h-28 w-28 rounded-full border border-gold/25 md:h-40 md:w-40" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-5 md:grid-cols-2 md:px-10">
        <Reveal>
          <Gallery images={product.images} name={product.name} />
        </Reveal>

        <Reveal delay={0.1} className="md:pt-2">
          <Link
            href="/collection"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[.22em] text-gold transition-colors hover:text-cream"
          >
            <ArrowLeft size={14} /> Collection
          </Link>

          <p className="mt-7 text-[11px] uppercase tracking-[.24em] text-gold">{product.category}</p>
          <h1 className="mt-2 font-serif text-4xl font-light leading-[1.02] text-cream sm:text-5xl md:text-6xl">
            {product.name}
          </h1>

          <p className="mt-4 text-sm tracking-wide text-cream/80">
            <span className="border border-cream/20 bg-deep/60 px-2.5 py-1 text-[10px] uppercase tracking-[.2em] text-cream/90">
              {availabilityLabel[product.availability]}
            </span>
            <span className="ml-3 text-base text-cream">{product.price ?? "Contact for Price"}</span>
          </p>

          <div className="my-7 h-px w-20 bg-gold/50" />

          <p className="text-base leading-7 text-cream/75">{product.fullDescription}</p>

          {(product.materials || product.dimensions) && (
            <div className="mt-6 space-y-2 border-t border-cream/15 pt-5 text-sm text-cream/80">
              {product.materials && (
                <p>
                  <span className="mr-2 text-[11px] uppercase tracking-[.2em] text-gold">Materials</span>
                  {product.materials.join(", ")}
                </p>
              )}
              {product.dimensions && (
                <p>
                  <span className="mr-2 text-[11px] uppercase tracking-[.2em] text-gold">Dimensions</span>
                  {product.dimensions}
                </p>
              )}
            </div>
          )}

          <a href={waLink(message)} target="_blank" rel="noopener" className="btn btn-light group mt-9">
            Enquire About This Product
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
