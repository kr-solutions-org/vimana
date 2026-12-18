import { site, nav } from "@/config/site";
import { categories as fallbackCategories, products as fallbackProducts } from "@/data/products";
import { sanityFetch } from "./client";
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

export async function getSiteSettings(): Promise<SiteSettingsData> {
  const data = await sanityFetch<Partial<SiteSettingsData>>({
    query: SITE_SETTINGS_QUERY,
    tags: ["siteSettings"],
  });
  return compactMerge(defaultSiteSettings, data);
}

export async function getHomePage(): Promise<HomePageData> {
  const data = await sanityFetch<Partial<HomePageData>>({
    query: HOME_PAGE_QUERY,
    tags: ["homePage"],
  });
  return compactMerge(defaultHomePage, data);
}

export async function getOurStoryPage(): Promise<OurStoryPageData> {
  const data = await sanityFetch<Partial<OurStoryPageData>>({
    query: OUR_STORY_PAGE_QUERY,
    tags: ["ourStoryPage"],
  });
  return compactMerge(defaultOurStoryPage, data);
}

export async function getCollectionPage(): Promise<CollectionPageData> {
  const data = await sanityFetch<Partial<CollectionPageData>>({
    query: COLLECTION_PAGE_QUERY,
    tags: ["collectionPage"],
  });
  return compactMerge(defaultCollectionPage, data);
}

export async function getHeritagePage(): Promise<HeritagePageData> {
  const data = await sanityFetch<Partial<HeritagePageData>>({
    query: HERITAGE_PAGE_QUERY,
    tags: ["heritagePage"],
  });
  return compactMerge(defaultHeritagePage, data);
}

export async function getContactPage(): Promise<ContactPageData> {
  const data = await sanityFetch<Partial<ContactPageData>>({
    query: CONTACT_PAGE_QUERY,
    tags: ["contactPage"],
  });
  return compactMerge(defaultContactPage, data);
}

export async function getCategories(): Promise<string[]> {
  const data = await sanityFetch<CategoryItem[]>({
    query: CATEGORIES_QUERY,
    tags: ["category"],
  });
  if (data && data.length > 0) {
    return data.map((c) => c.title);
  }
  return fallbackCategories;
}

export async function getProducts(): Promise<ProductItem[]> {
  const data = await sanityFetch<ProductItem[]>({
    query: PRODUCTS_QUERY,
    tags: ["product", "category"],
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

export async function getProductBySlug(slug: string): Promise<ProductItem | null> {
  const data = await sanityFetch<ProductItem | null>({
    query: PRODUCT_BY_SLUG_QUERY,
    params: { slug },
    tags: ["product", `product:${slug}`, "category"],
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
  const sanityProducts = await sanityFetch<Array<{ slug: string }>>({
    query: PRODUCT_SLUGS_QUERY,
    tags: ["product"],
  });
  if (!sanityProducts || sanityProducts.length === 0) {
    return fallbackProducts.find((p) => p.slug === slug) ?? null;
  }
  return null;
}

export async function getProductSlugs(): Promise<Array<{ slug: string; _updatedAt?: string }>> {
  const data = await sanityFetch<Array<{ slug: string; _updatedAt?: string }>>({
    query: PRODUCT_SLUGS_QUERY,
    tags: ["product"],
  });
  if (data && data.length > 0) {
    return data;
  }
  return fallbackProducts.map((p) => ({ slug: p.slug }));
}

export function buildWaLink(whatsappNumber: string, msg: string): string {
  const digits = (whatsappNumber || site.whatsappNumber).replace(/[^\d]/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
}
