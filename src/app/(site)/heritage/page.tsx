import type { Metadata } from "next";
import Image from "next/image";
import { createDataAttribute, stegaClean } from "next-sanity";
import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { dataset, projectId } from "@/sanity/env";
import { getHeritagePage } from "@/sanity/lib/data";
import { resolveImageUrl } from "@/sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHeritagePage({ stega: false });
  const ogImage = resolveImageUrl(data.seo?.image, { width: 1200, height: 630 });
  return {
    title: data.seo?.title || "Heritage",
    ...(data.seo?.description ? { description: data.seo.description } : {}),
    ...(ogImage ? { openGraph: { images: [ogImage] } } : {}),
  };
}

export default async function Heritage() {
  const data = await getHeritagePage();

  return (
    <section className="vimana-stage relative isolate min-h-screen overflow-hidden bg-deep pt-28 pb-24 text-cream md:pt-36">
      <div className="pointer-events-none absolute right-[8%] top-[14%] hidden h-40 w-40 rounded-full border border-gold/25 md:block" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[.24em] text-gold">{data.eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl font-light leading-[.98] text-cream md:text-7xl">
            {data.title}
          </h1>
          <div className="mt-5 max-w-xl text-base leading-7 text-cream/70">
            <RichText value={data.intro} />
          </div>
          <div className="mt-8 h-px w-20 bg-gold/50" />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {data.themes.map((theme, index) => {
            const imgUrl = resolveImageUrl(theme.image, { width: 800, height: 1060 });
            const motifLabel =
              theme.label || `Motif / ${String(index + 1).padStart(2, "0")}`;

            return (
              <Reveal key={theme._key || `${theme.title}-${index}`} delay={(index % 4) * 0.08}>
                <article className="group rounded-[2px] border border-cream/20 bg-earth p-2 shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:border-gold/60">
                  <div
                    className="relative flex aspect-[3/4] flex-col justify-between overflow-hidden bg-deep/85 p-5"
                    data-sanity={
                      theme._key
                        ? createDataAttribute({
                            projectId,
                            dataset,
                            id: "heritagePage",
                            type: "heritagePage",
                            path: `themes[_key=="${stegaClean(theme._key)}"].image`,
                          }).toString()
                        : undefined
                    }
                  >
                    {imgUrl ? (
                      <>
                        <Image
                          src={imgUrl}
                          alt={stegaClean(theme.image?.alt || theme.title)}
                          fill
                          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-deep/25" />
                      </>
                    ) : (
                      <>
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(181,154,112,0.18),transparent_62%)]" />
                        <Image
                          src="/images/brand/LogoNew.png"
                          alt=""
                          aria-hidden
                          width={240}
                          height={240}
                          className="pointer-events-none absolute left-1/2 top-1/2 w-40 -translate-x-1/2 -translate-y-1/2 opacity-[0.09] transition-all duration-700 group-hover:scale-105 group-hover:opacity-[0.16]"
                        />
                      </>
                    )}

                    <span className="relative text-[10px] uppercase tracking-[.24em] text-gold/90">
                      {motifLabel}
                    </span>
                    <div className="relative pt-12">
                      <div className="mb-3 h-px w-8 bg-gold/50 transition-all duration-500 group-hover:w-14" />
                      <h2 className="font-serif text-2xl font-light leading-tight text-cream sm:text-3xl">
                        {theme.title}
                      </h2>
                      {theme.description && (
                        <RichText
                          value={theme.description}
                          className="mt-2.5 text-xs leading-relaxed text-cream/75"
                        />
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
