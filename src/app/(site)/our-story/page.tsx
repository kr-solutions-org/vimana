import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { createDataAttribute, stegaClean } from "next-sanity";
import Lotus from "@/components/Lotus";
import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { dataset, projectId } from "@/sanity/env";
import { getOurStoryPage } from "@/sanity/lib/data";
import { resolveImageUrl } from "@/sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getOurStoryPage({ stega: false });
  const ogImage = resolveImageUrl(data.seo?.image, { width: 1200, height: 630 });
  return {
    title: data.seo?.title || "Our Story",
    ...(data.seo?.description ? { description: data.seo.description } : {}),
    ...(ogImage ? { openGraph: { images: [ogImage] } } : {}),
  };
}

export default async function Story() {
  const data = await getOurStoryPage();
  const featureUrl = resolveImageUrl(data.featureImage, { width: 1400 });

  return (
    <section className="vimana-stage relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-deep pt-28 pb-24 text-cream md:pt-36">
      <div className="pointer-events-none absolute right-[10%] top-[18%] hidden h-44 w-44 rounded-full border border-gold/25 md:block" />

      <Lotus size={540} className="pointer-events-none absolute -right-36 top-20 h-auto w-[24rem] opacity-[0.12] md:-right-24 md:w-[32rem]" />

      <div className="relative mx-auto max-w-4xl px-5 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[.24em] text-gold">{data.eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl font-light leading-[.98] text-cream md:text-7xl">
            {data.title}
          </h1>
          <div className="mt-8 h-px w-20 bg-gold/50" />
        </Reveal>

        {featureUrl && (
          <Reveal delay={0.08}>
            <figure className="mt-8 overflow-hidden rounded-[2px] border border-cream/20 bg-earth p-2 shadow-2xl">
              <div
                className="relative aspect-[16/9] w-full overflow-hidden bg-deep/80"
                data-sanity={createDataAttribute({
                  projectId,
                  dataset,
                  id: "ourStoryPage",
                  type: "ourStoryPage",
                  path: "featureImage",
                }).toString()}
              >
                <Image
                  src={featureUrl}
                  alt={stegaClean(data.featureImage?.alt || data.title)}
                  fill
                  sizes="(min-width: 768px) 896px, 100vw"
                  className="object-cover"
                />
              </div>
              {data.featureImage?.caption && (
                <figcaption className="px-2 pt-2.5 text-xs tracking-wide text-cream/65">
                  {data.featureImage.caption}
                </figcaption>
              )}
            </figure>
          </Reveal>
        )}

        <Reveal delay={0.12}>
          <div className="mt-8 rounded-[2px] border border-cream/15 bg-earth/20 p-6 backdrop-blur-sm sm:p-10">
            <RichText
              value={data.body}
              className="text-base leading-7 text-cream/80 sm:text-lg sm:leading-8"
            />
          </div>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href={stegaClean(data.primaryCtaHref) || "/collection"} className="btn btn-light group">
              {data.primaryCtaLabel}
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link href={stegaClean(data.secondaryCtaHref) || "/heritage"} className="btn btn-line">
              {data.secondaryCtaLabel}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
