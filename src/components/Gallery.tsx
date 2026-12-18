"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface GalleryImageItem {
  url: string;
  alt?: string;
  caption?: string;
}

export default function Gallery({
  images,
  name,
}: {
  images: Array<GalleryImageItem | string>;
  name: string;
}) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const normalized = images.map((item) =>
    typeof item === "string" ? { url: item } : item
  );
  const count = normalized.length;

  const previous = () => setIndex((current) => (current - 1 + count) % count);
  const next = () => setIndex((current) => (current + 1) % count);

  const currentItem = normalized[index];

  return (
    <div className="rounded-[2px] border border-cream/20 bg-earth p-2 shadow-2xl">
      <div className="relative aspect-square overflow-hidden bg-deep/85">
        {!count || !currentItem ? (
          <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(181,154,112,0.18),transparent_65%)]">
            <Image
              src="/images/brand/LogoNew.png"
              alt=""
              aria-hidden
              width={260}
              height={260}
              className="h-auto w-44 opacity-25"
            />
          </div>
        ) : (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.url}
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.45 }}
                className="relative h-full w-full"
              >
                <Image
                  src={currentItem.url}
                  alt={currentItem.alt || `${name} photo ${index + 1}`}
                  fill
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-deep/70 via-deep/10 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={previous}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-cream/30 bg-deep/40 p-2.5 text-cream backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={next}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-cream/30 bg-deep/40 p-2.5 text-cream backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
                >
                  <ChevronRight size={18} />
                </button>

                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {normalized.map((item, i) => (
                      <button
                        key={`${item.url}-${i}`}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`View image ${i + 1}`}
                        className={`h-1 transition-all duration-500 ${
                          i === index ? "w-8 bg-gold" : "w-3 bg-cream/30 hover:bg-cream/60"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-serif text-sm text-cream/80">
                    <span className="text-cream">{String(index + 1).padStart(2, "0")}</span> /{" "}
                    {String(count).padStart(2, "0")}
                  </span>
                </div>
              </>
            )}
          </>
        )}
      </div>
      {currentItem?.caption && (
        <p className="px-2 pt-2.5 text-xs tracking-wide text-cream/65">
          {currentItem.caption}
        </p>
      )}
    </div>
  );
}
