"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { stegaClean } from "next-sanity";
import type { ProductItem } from "@/sanity/lib/types";
import ProductCard from "./ProductCard";

export default function CollectionClient({
  items,
  categories,
  allLabel = "All",
  searchPlaceholder = "Search pieces...",
  emptyMessage = "No products match your search.",
  contactForPriceLabel = "Contact for Price",
}: {
  items: ProductItem[];
  categories: string[];
  allLabel?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  contactForPriceLabel?: string;
}) {
  const cleanAllLabel = stegaClean(allLabel);
  const [category, setCategory] = useState(cleanAllLabel);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("order");
  const reduceMotion = useReducedMotion();

  const filterOptions = useMemo(() => {
    const productCategories = items
      .map((p) => stegaClean(p.category))
      .filter((c): c is string => Boolean(c));
    const cleanCategories = categories.map((c) => stegaClean(c)).filter(Boolean);
    const merged = Array.from(new Set([...cleanCategories, ...productCategories]));
    return [cleanAllLabel, ...merged];
  }, [cleanAllLabel, categories, items]);

  const list = useMemo(
    () =>
      items
        .filter(
          (product) =>
            (category === cleanAllLabel || stegaClean(product.category) === category) &&
            stegaClean(`${product.name} ${product.shortDescription}`)
              .toLowerCase()
              .includes(query.toLowerCase())
        )
        .sort((a, b) =>
          sort === "name"
            ? stegaClean(a.name).localeCompare(stegaClean(b.name))
            : a.displayOrder - b.displayOrder
        ),
    [items, category, cleanAllLabel, query, sort]
  );

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 border-b border-cream/15 pb-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categories">
          {filterOptions.map((item) => {
            const isSelected = category === item;
            return (
              <button
                key={item}
                onClick={() => setCategory(item)}
                aria-pressed={isSelected}
                className={`relative border px-4 py-2 text-[11px] uppercase tracking-[.18em] transition-colors duration-300 ${
                  isSelected
                    ? "border-gold text-cream"
                    : "border-cream/20 text-cream/65 hover:border-gold/50 hover:text-cream"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : "collection-category-pill"}
                    transition={{ type: "spring", stiffness: 280, damping: 28 }}
                    className="absolute inset-0 -z-10 bg-gold/20"
                  />
                )}
                <span className="relative">{item}</span>
              </button>
            );
          })}
        </div>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={stegaClean(searchPlaceholder)}
          aria-label="Search products"
          className="ml-auto w-full border border-cream/20 bg-deep/60 px-4 py-2 text-sm text-cream placeholder:text-cream/40 backdrop-blur-sm transition-colors focus:border-gold focus:outline-none sm:w-56"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort"
          className="border border-cream/20 bg-deep/60 px-3 py-2 text-sm text-cream backdrop-blur-sm transition-colors focus:border-gold focus:outline-none"
        >
          <option value="order" className="bg-deep text-cream">
            Featured order
          </option>
          <option value="name" className="bg-deep text-cream">
            Name A to Z
          </option>
        </select>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((product, index) => (
          <motion.div
            key={product.id}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.65,
              delay: reduceMotion ? 0 : (index % 4) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <ProductCard p={product} contactForPriceLabel={contactForPriceLabel} />
          </motion.div>
        ))}
      </div>

      {!list.length && (
        <p className="mt-12 font-serif text-2xl font-light text-cream/70">
          {emptyMessage}
        </p>
      )}
    </>
  );
}
