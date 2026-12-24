import Link from "next/link";
import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { stegaClean } from "next-sanity";
import { resolveImageUrl } from "@/sanity/lib/image";
import type { RichTextValue } from "@/sanity/lib/types";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-4 last:mb-0 leading-relaxed">{children}</p>
    ),
    h1: ({ children }) => (
      <h1 className="mb-4 mt-8 first:mt-0 font-serif text-4xl font-light leading-tight text-cream sm:text-5xl">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-3 mt-7 first:mt-0 font-serif text-3xl font-light leading-tight text-cream sm:text-4xl">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-3 mt-6 first:mt-0 font-serif text-2xl font-light leading-snug text-cream sm:text-3xl">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="mb-2 mt-5 first:mt-0 text-xs uppercase tracking-[.22em] text-gold">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-gold/70 pl-5 font-serif text-xl font-light italic leading-relaxed text-cream/90">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-4 last:mb-0 list-disc space-y-2 pl-5 marker:text-gold">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="mb-4 last:mb-0 list-decimal space-y-2 pl-5 marker:text-gold">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => <li className="leading-relaxed">{children}</li>,
    number: ({ children }) => <li className="leading-relaxed">{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-cream">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => (
      <span className="underline decoration-gold/70 underline-offset-4">
        {children}
      </span>
    ),
    "strike-through": ({ children }) => (
      <span className="line-through opacity-75">{children}</span>
    ),
    code: ({ children }) => (
      <code className="rounded-[2px] border border-cream/15 bg-deep/70 px-1.5 py-0.5 font-mono text-[0.875em] text-gold">
        {children}
      </code>
    ),
    highlight: ({ children }) => (
      <span className="text-gold">{children}</span>
    ),
    link: ({ children, value }) => {
      const href = stegaClean(value?.href || "#");
      const isExternal = /^https?:\/\//i.test(href);
      const openNew = value?.blank ?? isExternal;

      if (!isExternal && href.startsWith("/")) {
        return (
          <Link
            href={href}
            className="border-b border-gold/60 text-cream transition-colors hover:border-gold hover:text-gold"
          >
            {children}
          </Link>
        );
      }

      return (
        <a
          href={href}
          target={openNew ? "_blank" : undefined}
          rel={openNew ? "noopener noreferrer" : undefined}
          className="border-b border-gold/60 text-cream transition-colors hover:border-gold hover:text-gold"
        >
          {children}
        </a>
      );
    },
    internalLink: ({ children, value }) => {
      const slug = value?.slug ? stegaClean(value.slug) : "";
      if (!slug) return <>{children}</>;
      return (
        <Link
          href={`/products/${slug}`}
          className="border-b border-gold/60 text-cream transition-colors hover:border-gold hover:text-gold"
        >
          {children}
        </Link>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const url = resolveImageUrl(value, { width: 1200 });
      if (!url) return null;
      return (
        <figure className="my-6 overflow-hidden rounded-[2px] border border-cream/15 bg-earth/30 p-2">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-deep/80">
            <Image
              src={url}
              alt={value?.alt || ""}
              fill
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
          {value?.caption && (
            <figcaption className="px-2 pt-2.5 text-xs tracking-wide text-cream/65">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    callout: ({ value }) => (
      <aside className="my-6 rounded-[2px] border border-gold/30 bg-earth/25 p-5 sm:p-6">
        {value?.label && (
          <p className="text-[10px] uppercase tracking-[.22em] text-gold">
            {value.label}
          </p>
        )}
        {value?.heading && (
          <p className="mt-1.5 font-serif text-2xl font-light text-cream">
            {value.heading}
          </p>
        )}
        {value?.body && (
          <p className="mt-2 text-sm leading-relaxed text-cream/80">
            {value.body}
          </p>
        )}
      </aside>
    ),
    divider: ({ value }) => (
      <div
        className={`my-7 h-px bg-gold/45 ${
          value?.style === "full" ? "w-full" : "w-20"
        }`}
      />
    ),
  },
};

export default function RichText({
  value,
  className = "",
}: {
  value?: RichTextValue | null;
  className?: string;
}) {
  if (!value) return null;

  if (typeof value === "string") {
    return (
      <div className={className}>
        <p className="leading-relaxed">{value}</p>
      </div>
    );
  }

  if (!Array.isArray(value) || value.length === 0) return null;

  return (
    <div className={className}>
      <PortableText value={value} components={components} />
    </div>
  );
}
