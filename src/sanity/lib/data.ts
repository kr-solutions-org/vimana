import { stegaClean, type QueryParams } from "next-sanity";
import { site, nav } from "@/config/site";
import { categories as fallbackCategories, products as fallbackProducts } from "@/data/products";
import { client } from "./client";
import { sanityFetch } from "./live";
import {
  CATEGORIES_QUERY,
  COLLECTION_PAGE_QUERY,
  CONTACT_PAGE_QUERY,
  HERITAGE_PAGE_QUERY,
  HOME_PAGE_QUERY,
  OUR_STORY_PAGE_QUERY,
  PRODUCT_BY_SLUG_QUERY,
  PRODUCT_SLUGS_QUERY,
  PRODUCTS_QUERY,
  SITE_SETTINGS_QUERY,
} from "./queries";
import type {
  CategoryItem,
  CollectionPageData,
  ContactPageData,
  HeritagePageData,
  HomePageData,
  OurStoryPageData,
  ProductItem,
  SiteSettingsData,
} from "./types";

export interface DataFetchOptions {
  /** Override automatic stega encoding (pass false for metadata/SEO queries). */
  stega?: boolean;
}

const isDev = process.env.NODE_ENV === "development";

async function fetchFromSanity<QueryResponse>({
  query,
  params = {},
  tags = [],
  stega,
}: {
  query: string;
  params?: QueryParams;
  tags?: string[];
  stega?: boolean;
}): Promise<QueryResponse | null> {
  try {
    const { data } = await sanityFetch({
      query,
      params,
      tags,
      ...(stega !== undefined ? { stega } : {}),
    });
    return data as QueryResponse;
  } catch (error) {
    console.warn("[Sanity fetch fallback]", error);
    return null;
  }
}

function compactMerge<T extends object>(defaults: T, incoming?: Partial<T> | null): T {
  if (!incoming) return defaults;
  const merged = { ...defaults };
  for (const key of Object.keys(incoming) as Array<keyof T>) {
    const val = incoming[key];
    if (val !== null && val !== undefined && val !== "") {
      if (Array.isArray(val) && val.length === 0) continue;
      merged[key] = val as T[keyof T];
    }
  }
  return merged;
}

export const defaultSiteSettings: SiteSettingsData = {
  name: site.name,
  navTitle: "VIMĀNA",
  sinhala: site.sinhala,
  logo: "/images/brand/LogoNew.png",
  watermark: "/images/brand/watermark.png",
  navItems: nav.map(([label, href]) => ({ label, href })),
  whatsappNumber: site.whatsappNumber,
  email: site.email,
  location: site.location,
  instagram: site.instagram,
  facebook: site.facebook,
  extraSocialLinks: [],
  footerTagline: "Sri Lankan heritage, craftsmanship and thoughtful living.",
  footerExploreHeading: "Explore",
  footerConnectHeading: "Connect",
  copyrightText: "All rights reserved.",
  defaultSeoTitle: "VIMĀNA Collective | The Art of Sri Lankan Heritage",
  seoTitleTemplate: "%s | VIMĀNA Collective",
  defaultSeoDescription:
    "Discover the timeless beauty of Sri Lankan heritage through culture, craftsmanship and thoughtful living.",
  defaultOgImage: "/images/brand/lotus.jpg",
};

export const defaultHomePage: HomePageData = {
  heroEyebrow: site.sinhala,
  heroLines: ["Rooted in Tradition.", "Inspired by Tomorrow."],
  heroDescription:
    "Discover the timeless beauty of Sri Lankan heritage through the art of culture, craftsmanship and thoughtful living.",
  primaryCtaLabel: "Explore Our Collection",
  primaryCtaHref: "/collection",
  secondaryCtaLabel: "Discover Our Story",
  secondaryCtaHref: "/our-story",
  sliderEyebrow: "VIMĀNA / COLLECTION",
  sliderHeading: "Collected for a life well lived.",
  sliderDescription:
    "A considered edit of heirlooms, vessels and everyday objects shaped by Sri Lankan craft.",
  sliderCtaLabel: "Enter the collection",
  sliderCtaHref: "/collection",
  sliderHint: "Scroll / explore",
  slides: [
    { src: "/images/collection/KJ-2.jpg", label: "Material / 01", title: "Objects with a memory" },
    { src: "/images/collection/KJ-7.jpg", label: "Material / 02", title: "Made slowly, held dearly" },
    { src: "/images/collection/KJ-11.jpg", label: "Material / 03", title: "The beauty of the everyday" },
    { src: "/images/collection/KJ-14.jpg", label: "Material / 04", title: "A quieter kind of luxury" },
    { src: "/images/collection/KJ-17.jpg", label: "Material / 05", title: "Stories in every detail" },
    { src: "/images/collection/KJ-19.jpg", label: "Material / 06", title: "Rooted in place" },
  ].map((item) => ({
    image: item.src,
    label: item.label,
    title: item.title,
    alt: item.title,
  })),
};

export const defaultOurStoryPage: OurStoryPageData = {
  eyebrow: "VIMĀNA / OUR STORY",
  title: "Every Tradition Holds a Story.",
  body: "[Placeholder] Replace this text with the real Vimāna Collective story: its inspiration, makers and values. No claims have been invented here.",
  primaryCtaLabel: "Explore the Collection",
  primaryCtaHref: "/collection",
  secondaryCtaLabel: "Explore Heritage",
  secondaryCtaHref: "/heritage",
};

export const defaultCollectionPage: CollectionPageData = {
  eyebrow: "VIMĀNA / COLLECTION",
  title: "Discover the Collection",
  intro: "Thoughtfully presented pieces inspired by the beauty and heritage of Sri Lanka.",
  allCategoriesLabel: "All",
  searchPlaceholder: "Search pieces...",
  emptyMessage: "No products match your search.",
  contactForPriceLabel: "Contact for Price",
};

export const defaultHeritagePage: HeritagePageData = {
  eyebrow: "VIMĀNA / HERITAGE",
  title: "Sri Lankan Heritage",
  intro: "Themes that inspire the collection. Authentic Sri Lankan photography and text to be supplied; none is invented here.",
  themes: [
    "Lotus designs",
    "Kandyan architecture",
    "Ambalama structures",
    "Handloom",
    "Traditional pottery",
    "Brass craftsmanship",
    "Wood carving",
    "Traditional masks",
  ].map((title) => ({ title })),
};

export const defaultContactPage: ContactPageData = {
  eyebrow: "VIMĀNA / CONNECT",
  title: "Let's Connect.",
  intro: "We would love to hear from you. Discover a piece, ask a question or simply connect with Vimana Collective.",
  formSuccessEyebrow: "Message Received",
  formSuccessMessage: "Thank you. We will be in touch soon.",
  whatsappDefaultGreeting: "Hello Vimana Collective",
  productInquiryTemplate:
    "Hello Vimana Collective, I am interested in {{product}}. Could you please share more information about this product?",
};

export async function getSiteSettings(options?: DataFetchOptions): Promise<SiteSettingsData> {
  const data = await fetchFromSanity<Partial<SiteSettingsData>>({
    query: SITE_SETTINGS_QUERY,
    tags: ["siteSettings"],
    stega: options?.stega,
  });
  return compactMerge(defaultSiteSettings, data);
}

export async function getHomePage(options?: DataFetchOptions): Promise<HomePageData> {
  const data = await fetchFromSanity<Partial<HomePageData>>({
    query: HOME_PAGE_QUERY,
    tags: ["homePage"],
    stega: options?.stega,
  });
  return compactMerge(defaultHomePage, data);
}

export async function getOurStoryPage(options?: DataFetchOptions): Promise<OurStoryPageData> {
  const data = await fetchFromSanity<Partial<OurStoryPageData>>({
    query: OUR_STORY_PAGE_QUERY,
    tags: ["ourStoryPage"],
    stega: options?.stega,
  });
  return compactMerge(defaultOurStoryPage, data);
}

export async function getCollectionPage(options?: DataFetchOptions): Promise<CollectionPageData> {
  const data = await fetchFromSanity<Partial<CollectionPageData>>({
    query: COLLECTION_PAGE_QUERY,
    tags: ["collectionPage"],
    stega: options?.stega,
  });
  return compactMerge(defaultCollectionPage, data);
}

export async function getHeritagePage(options?: DataFetchOptions): Promise<HeritagePageData> {
  const data = await fetchFromSanity<Partial<HeritagePageData>>({
    query: HERITAGE_PAGE_QUERY,
    tags: ["heritagePage"],
    stega: options?.stega,
  });
  return compactMerge(defaultHeritagePage, data);
}

export async function getContactPage(options?: DataFetchOptions): Promise<ContactPageData> {
  const data = await fetchFromSanity<Partial<ContactPageData>>({
    query: CONTACT_PAGE_QUERY,
    tags: ["contactPage"],
    stega: options?.stega,
  });
  return compactMerge(defaultContactPage, data);
}

export async function getCategories(options?: DataFetchOptions): Promise<string[]> {
  const data = await fetchFromSanity<CategoryItem[]>({
    query: CATEGORIES_QUERY,
    tags: ["category"],
    stega: options?.stega,
  });
  if (data && data.length > 0) {
    return data.map((c) => c.title);
  }
  return fallbackCategories;
}

export async function getProducts(options?: DataFetchOptions): Promise<ProductItem[]> {
  const data = await fetchFromSanity<ProductItem[]>({
    query: PRODUCTS_QUERY,
    tags: ["product", "category"],
    stega: options?.stega,
  });
  if (data && data.length > 0) {
    return data.map((item) => ({
      ...item,
      images: item.images ?? [],
      availability: item.availability ?? "in-stock",
      featured: Boolean(item.featured),
      displayOrder: item.displayOrder ?? 0,
    }));
  }
  return fallbackProducts;
}

export async function getProductBySlug(
  slug: string,
  options?: DataFetchOptions
): Promise<ProductItem | null> {
  const data = await fetchFromSanity<ProductItem | null>({
    query: PRODUCT_BY_SLUG_QUERY,
    params: { slug },
    tags: ["product", `product:${slug}`, "category"],
    stega: options?.stega,
  });
  if (data) {
    return {
      ...data,
      images: data.images ?? [],
      availability: data.availability ?? "in-stock",
      featured: Boolean(data.featured),
      displayOrder: data.displayOrder ?? 0,
    };
  }
  const sanityProducts = await fetchFromSanity<Array<{ slug: string }>>({
    query: PRODUCT_SLUGS_QUERY,
    tags: ["product"],
    stega: false,
  });
  if (!sanityProducts || sanityProducts.length === 0) {
    return fallbackProducts.find((p) => p.slug === slug) ?? null;
  }
  return null;
}

/**
 * Fetches published product slugs without reading draftMode(), so it can be
 * called safely inside generateStaticParams() and sitemap.ts.
 */
export async function getProductSlugs(): Promise<Array<{ slug: string; _updatedAt?: string }>> {
  try {
    const data = await client.fetch<Array<{ slug: string; _updatedAt?: string }>>(
      PRODUCT_SLUGS_QUERY,
      {},
      {
        perspective: "published",
        stega: false,
        useCdn: false,
        ...(isDev
          ? { cache: "no-store" }
          : {
              next: {
                revalidate: 60,
                tags: ["product"],
              },
            }),
      }
    );
    if (data && data.length > 0) {
      return data;
    }
  } catch (error) {
    console.warn("[Sanity fetch fallback]", error);
  }
  return fallbackProducts.map((p) => ({ slug: p.slug }));
}

export function buildWaLink(whatsappNumber: string, msg: string): string {
  const cleanNumber = stegaClean(whatsappNumber || site.whatsappNumber);
  const digits = cleanNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(stegaClean(msg))}`;
}
