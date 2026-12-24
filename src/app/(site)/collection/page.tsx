import type { Metadata } from "next";
import CollectionClient from "@/components/CollectionClient";
import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { getCategories, getCollectionPage, getProducts } from "@/sanity/lib/data";
import { resolveImageUrl } from "@/sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getCollectionPage({ stega: false });
  const ogImage = resolveImageUrl(data.seo?.image, { width: 1200, height: 630 });
  return {
    title: data.seo?.title || "Collection",
    ...(data.seo?.description ? { description: data.seo.description } : {}),
    ...(ogImage ? { openGraph: { images: [ogImage] } } : {}),
  };
}

export default async function Collection() {
  const [pageData, products, categories] = await Promise.all([
    getCollectionPage(),
    getProducts(),
    getCategories(),
  ]);

  return (
    <section className="vimana-stage relative isolate min-h-screen overflow-hidden bg-deep pt-28 pb-24 text-cream md:pt-36">
      <div className="pointer-events-none absolute right-[8%] top-[12%] hidden h-40 w-40 rounded-full border border-gold/25 md:block" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[.24em] text-gold">{pageData.eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl font-light leading-[.98] text-cream md:text-7xl">
            {pageData.title}
          </h1>
          <div className="mt-4 max-w-xl text-base leading-7 text-cream/70">
            <RichText value={pageData.intro} />
          </div>
          <div className="mb-12 mt-8 h-px w-20 bg-gold/50" />
        </Reveal>

        <CollectionClient
          items={products}
          categories={categories}
          allLabel={pageData.allCategoriesLabel}
          searchPlaceholder={pageData.searchPlaceholder}
          emptyMessage={pageData.emptyMessage}
          contactForPriceLabel={pageData.contactForPriceLabel}
        />
      </div>
    </section>
  );
}
