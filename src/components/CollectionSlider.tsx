"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createDataAttribute, stegaClean } from "next-sanity";
import RichText from "@/components/RichText";
import { dataset, projectId } from "@/sanity/env";
import { resolveImageUrl } from "@/sanity/lib/image";
import type { HomePageData } from "@/sanity/lib/types";

const wrap = (value: number, length: number) => (value + length) % length;

export default function CollectionSlider({ data }: { data: HomePageData }) {
  const slides = useMemo(
    () =>
      data.slides
        .map((slide, idx) => ({
          key: slide._key || `${stegaClean(slide.label)}-${idx}`,
          dataKey: slide._key,
          src: resolveImageUrl(slide.image, { width: 1200 }) ?? "/images/collection/KJ-2.jpg",
          label: slide.label,
          title: slide.title,
          alt: stegaClean(slide.alt || slide.title),
          href: slide.href ? stegaClean(slide.href) : undefined,
        }))
        .filter((s) => Boolean(s.src)),
    [data.slides]
  );

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const count = slides.length;
  const currentActive = count ? active % count : 0;

  const next = useCallback(() => {
    if (count) setActive((current) => wrap(current + 1, count));
  }, [count]);

  const previous = useCallback(() => {
    if (count) setActive((current) => wrap(current - 1, count));
  }, [count]);

  useEffect(() => {
    if (paused || reduceMotion || count <= 1) return;
    const timer = window.setInterval(next, 5200);
    return () => window.clearInterval(timer);
  }, [next, paused, reduceMotion, count]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, previous]);

  if (!count) return null;

  return (
    <section
      className="collection-stage snap-section relative isolate min-h-[100svh] overflow-hidden text-cream"
      aria-label="Featured collection"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setPaused(false);
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentActive}
          className="collection-ambient-mask pointer-events-none absolute inset-0 -z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 1.2 }}
        >
          <Image src={slides[currentActive].src} alt="" fill sizes="100vw" className="object-cover opacity-[.16] blur-2xl" />
        </motion.div>
      </AnimatePresence>

      <div className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-[.8fr_1.2fr] md:gap-4 md:px-10 lg:px-16">
        <div className="relative z-20 max-w-md self-end pb-2 md:self-center md:pb-0">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-sinhala text-2xl text-gold"
          >
            {data.sliderEyebrow}
          </motion.p>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-serif text-5xl font-light leading-[.98] sm:text-7xl"
          >
            {data.sliderHeading}
          </motion.h2>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-sm text-base leading-7 text-cream/70"
          >
            <RichText value={data.sliderDescription} />
          </motion.div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <Link href={stegaClean(data.sliderCtaHref) || "/collection"} className="btn btn-light group">
              {data.sliderCtaLabel}{" "}
              <ArrowUpRight size={15} className="ml-2 inline-block transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <span className="text-xs uppercase tracking-[.2em] text-cream/50">{data.sliderHint}</span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: reduceMotion ? 0 : 0.85, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex min-h-[52svh] items-center justify-center md:min-h-[76svh]"
          aria-live="polite"
        >
          <div className="absolute bottom-[6%] left-[9%] h-px w-28 bg-gold/50 md:w-48" />
          <button onClick={previous} className="absolute left-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-cream/30 bg-deep/40 p-3 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:left-[4%]" aria-label="Previous collection image">
            <ChevronLeft size={18} />
          </button>
          <div className="relative h-[min(68vw,520px)] w-[min(48vw,370px)] min-h-[320px] min-w-[235px] sm:min-h-[390px]">
            {slides.map((slide, index) => {
              const distance = wrap(index - currentActive, count);
              const normalized = distance > count / 2 ? distance - count : distance;
              const isActive = index === currentActive;
              const absDistance = Math.abs(normalized);
              return (
                <motion.div
                  key={slide.key}
                  className={`absolute inset-0 overflow-hidden rounded-[2px] border border-cream/20 bg-earth p-2 shadow-2xl ${isActive ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"}`}
                  initial={false}
                  animate={{
                    x: normalized * 34,
                    y: normalized * 18,
                    rotate: normalized * 4.5,
                    scale: 1 - Math.min(absDistance * 0.055, 0.22),
                    opacity: absDistance > 2 ? 0 : 1 - absDistance * 0.12,
                    zIndex: count - absDistance,
                  }}
                  transition={{ type: "spring", stiffness: 90, damping: 18, mass: 0.8 }}
                  drag={isActive ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.72}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60 || info.velocity.x < -500) next();
                    if (info.offset.x > 60 || info.velocity.x > 500) previous();
                  }}
                  onClick={() => !isActive && setActive(index)}
                  role="group"
                  aria-label={`${slide.label}: ${slide.title}`}
                >
                  <div
                    className="relative h-full w-full overflow-hidden"
                    data-sanity={
                      slide.dataKey
                        ? createDataAttribute({
                            projectId,
                            dataset,
                            id: "homePage",
                            type: "homePage",
                            path: `slides[_key=="${stegaClean(slide.dataKey)}"].image`,
                          }).toString()
                        : undefined
                    }
                  >
                    <Image src={slide.src} alt={slide.alt} fill sizes="(max-width: 768px) 72vw, 38vw" className="object-cover" priority={index < 2} />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep/80 via-deep/10 to-transparent p-5 pt-24 sm:p-7 sm:pt-28">
                      <p className="text-[10px] uppercase tracking-[.24em] text-cream/70">{slide.label}</p>
                      {slide.href ? (
                        <Link href={slide.href} className="mt-2 inline-flex items-center gap-1.5 font-serif text-2xl leading-none text-cream transition-colors hover:text-gold sm:text-3xl">
                          {slide.title}
                          <ArrowUpRight size={16} />
                        </Link>
                      ) : (
                        <p className="mt-2 font-serif text-2xl leading-none text-cream sm:text-3xl">{slide.title}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <button onClick={next} className="absolute right-0 top-1/2 z-30 -translate-y-1/2 rounded-full border border-cream/30 bg-deep/40 p-3 backdrop-blur-sm transition-colors hover:border-gold hover:text-gold sm:right-[4%]" aria-label="Next collection image">
            <ChevronRight size={18} />
          </button>
        </motion.div>
      </div>

      <div className="absolute bottom-7 left-5 right-5 z-30 flex items-center justify-between md:bottom-10 md:left-10 md:right-10 lg:left-16 lg:right-16">
        <div className="flex items-center gap-3" aria-label="Choose collection image">
          {slides.map((slide, index) => (
            <button
              key={slide.key}
              onClick={() => setActive(index)}
              aria-label={`Show ${slide.title}`}
              aria-current={currentActive === index}
              className={`h-1 transition-all duration-500 ${currentActive === index ? "w-10 bg-gold" : "w-4 bg-cream/30 hover:bg-cream/60"}`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="mr-3 font-serif text-lg text-cream/70">
            <span className="text-cream">{String(currentActive + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
