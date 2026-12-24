import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { createDataAttribute, stegaClean } from "next-sanity";
import { availabilityLabel, type Availability } from "@/data/products";
import Gallery, { type GalleryImageItem } from "@/components/Gallery";
import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { dataset, projectId } from "@/sanity/env";
import {
  buildWaLink,
  getCollectionPage,
  getContactPage,
  getProductBySlug,
  getProductSlugs,
  getSiteSettings,
} from "@/sanity/lib/data";
import { resolveImageUrl } from "@/sanity/lib/image";

export async function generateStaticParams() {
  const slugs = await getProductSlugs();
  return slugs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const product = await getProductBySlug(params.slug, { stega: false });
  if (!product) {
    return { title: "Product" };
  }

  const ogImage =
    resolveImageUrl(product.seo?.image, { width: 1200, height: 630 }) ??
    resolveImageUrl(product.images[0], { width: 1200, height: 630 });

  return {
    title: product.seo?.title || product.name,
    description: product.seo?.description || product.shortDescription,
    ...(ogImage ? { openGraph: { images: [ogImage] } } : {}),
  };
}

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const [product, settings, collectionPage, contactPage] = await Promise.all([
    getProductBySlug(params.slug),
    getSiteSettings(),
    getCollectionPage(),
    getContactPage(),
  ]);

  if (!product) notFound();

  const galleryImages: GalleryImageItem[] = product.images
    .map((img) => {
      const url = resolveImageUrl(img, { width: 1200 });
      if (!url) return null;
      if (typeof img === "string") return { url };
      return { url, alt: img.alt, caption: img.caption };
    })
    .filter((item): item is GalleryImageItem => Boolean(item));

  const template = stegaClean(
    contactPage.productInquiryTemplate ||
      "Hello Vimana Collective, I am interested in {{product}}. Could you please share more information about this product?"
  );
  const message = stegaClean(
    product.whatsappMessage || template.replace("{{product}}", stegaClean(product.name))
  );
  const cleanAvailability = stegaClean(product.availability);
  const cleanId = stegaClean(product.id);
  const isSanityDoc = Boolean(cleanId) && !cleanId.startsWith("fallback");

  return (
    <section className="vimana-stage relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-deep pt-28 pb-24 text-cream md:pt-36">
      <div className="pointer-events-none absolute right-[8%] top-[14%] h-28 w-28 rounded-full border border-gold/25 md:h-40 md:w-40" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-5 md:grid-cols-2 md:px-10">
        <Reveal>
          <div
            data-sanity={
              isSanityDoc
                ? createDataAttribute({
                    projectId,
                    dataset,
                    id: cleanId,
                    type: "product",
                    path: "images",
                  }).toString()
                : undefined
            }
          >
            <Gallery images={galleryImages} name={stegaClean(product.name)} />
          </div>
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
              {availabilityLabel[cleanAvailability as Availability] ?? cleanAvailability}
            </span>
            <span className="ml-3 text-base text-cream">
              {product.price || collectionPage.contactForPriceLabel}
            </span>
          </p>

          <div className="my-7 h-px w-20 bg-gold/50" />

          <RichText
            value={product.fullDescription}
            className="text-base leading-7 text-cream/75"
          />

          {(product.materials?.length || product.dimensions) && (
            <div className="mt-6 space-y-2 border-t border-cream/15 pt-5 text-sm text-cream/80">
              {product.materials && product.materials.length > 0 && (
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

          <a
            href={buildWaLink(settings.whatsappNumber, message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-light group mt-9"
          >
            Enquire About This Product
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
