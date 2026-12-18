import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Lotus from "@/components/Lotus";
import Reveal from "@/components/Reveal";

export const metadata = { title: "Our Story" };

export default function Story() {
  return (
    <section className="vimana-stage relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-deep pt-28 pb-24 text-cream md:pt-36">
      <div className="pointer-events-none absolute right-[10%] top-[18%] hidden h-44 w-44 rounded-full border border-gold/25 md:block" />

      <Lotus size={540} className="pointer-events-none absolute -right-36 top-20 h-auto w-[24rem] opacity-[0.12] md:-right-24 md:w-[32rem]" />

      <div className="relative mx-auto max-w-4xl px-5 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[.24em] text-gold">VIMĀNA / OUR STORY</p>
          <h1 className="mt-4 font-serif text-5xl font-light leading-[.98] text-cream md:text-7xl">
            Every Tradition Holds a Story.
          </h1>
          <div className="mt-8 h-px w-20 bg-gold/50" />
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-8 rounded-[2px] border border-cream/15 bg-earth/20 p-6 backdrop-blur-sm sm:p-10">
            <p className="text-base leading-7 text-cream/75 sm:text-lg sm:leading-8">
              [Placeholder] Replace this text with the real Vimāna Collective story: its inspiration, makers and values. No claims have been invented here.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.22}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/collection" className="btn btn-light group">
              Explore the Collection
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link href="/heritage" className="btn btn-line">
              Explore Heritage
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
