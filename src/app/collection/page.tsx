import CollectionClient from "@/components/CollectionClient";
import Reveal from "@/components/Reveal";
import { products } from "@/data/products";

export const metadata = { title: "Collection" };

export default function Collection() {
  return (
    <section className="vimana-stage relative isolate min-h-screen overflow-hidden bg-deep pt-28 pb-24 text-cream md:pt-36">
      <div className="pointer-events-none absolute right-[8%] top-[12%] hidden h-40 w-40 rounded-full border border-gold/25 md:block" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[.24em] text-gold">VIMĀNA / COLLECTION</p>
          <h1 className="mt-4 font-serif text-5xl font-light leading-[.98] text-cream md:text-7xl">
            Discover the Collection
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-cream/70">
            Thoughtfully presented pieces inspired by the beauty and heritage of Sri Lanka.
          </p>
          <div className="mb-12 mt-8 h-px w-20 bg-gold/50" />
        </Reveal>

        <CollectionClient items={products} />
      </div>
    </section>
  );
}
