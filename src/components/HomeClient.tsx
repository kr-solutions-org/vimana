"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { stegaClean } from "next-sanity";
import Lotus from "@/components/Lotus";
import CollectionSlider from "@/components/CollectionSlider";
import RichText from "@/components/RichText";
import type { HomePageData } from "@/sanity/lib/types";

export default function HomeClient({
  data,
  fallbackEyebrow,
}: {
  data: HomePageData;
  fallbackEyebrow: string;
}) {
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();
  const y = useTransform(scrollY, [0, 800], reduceMotion ? [0, 0] : [0, 120]);

  const eyebrow = data.heroEyebrow || fallbackEyebrow;
  const words = data.heroLines.length ? data.heroLines : ["Rooted in Tradition.", "Inspired by Tomorrow."];

  return (
    <>
      <section className="vimana-stage relative isolate flex min-h-[100svh] items-center overflow-hidden bg-deep pt-28 pb-20 text-cream md:pt-32">
        <div className="pointer-events-none absolute right-[12%] top-[16%] h-32 w-32 rounded-full border border-gold/25 md:h-52 md:w-52" />
        <div className="pointer-events-none absolute bottom-[12%] left-[8%] h-px w-24 bg-gold/45 md:w-44" />

        <motion.div
          style={{ y }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 0.16, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute -right-[22%] top-1/2 w-[110vw] max-w-[860px] -translate-y-1/2 md:right-[-8%]"
        >
          <Lotus size={860} className="h-auto w-full" />
        </motion.div>

        <div className="relative mx-auto w-full max-w-7xl px-5 md:px-10 lg:px-16">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.2 }}
            className="font-sinhala text-3xl text-gold"
          >
            {eyebrow}
          </motion.p>

          <h1 className="mt-4 font-serif text-5xl font-light leading-[1.02] text-cream sm:text-7xl lg:text-8xl">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduceMotion ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.95,
                    delay: reduceMotion ? 0 : 0.35 + index * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.75 }}
            className="mt-6 max-w-lg text-base leading-7 text-cream/70 sm:text-lg"
          >
            <RichText value={data.heroDescription} />
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.95 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link href={stegaClean(data.primaryCtaHref) || "/collection"} className="btn btn-light group">
              {data.primaryCtaLabel}
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link href={stegaClean(data.secondaryCtaHref) || "/our-story"} className="btn btn-line">
              {data.secondaryCtaLabel}
            </Link>
          </motion.div>
        </div>
      </section>

      <CollectionSlider data={data} />
    </>
  );
}
