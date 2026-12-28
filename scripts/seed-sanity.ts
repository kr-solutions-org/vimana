/**
 * Idempotent seed script for VIMĀNA Collective.
 * Run:
 *   npx sanity login
 *   npm run seed:sanity
 */
import fs from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { site, nav } from "../src/config/site";
import { categories, products } from "../src/data/products";

const client = getCliClient({ apiVersion: "2024-10-01" });

function toPortableTextBlock(text: string, key: string) {
  return [
    {
      _type: "block",
      _key: key,
      style: "normal",
      markDefs: [],
      children: [
        {
          _type: "span",
          _key: `${key}-span`,
          text,
          marks: [],
        },
      ],
    },
  ];
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function uploadImageAsset(relativePath: string) {
  const fullPath = path.join(process.cwd(), "public", relativePath.replace(/^\//, ""));
  if (!fs.existsSync(fullPath)) {
    return null;
  }
  const stream = fs.createReadStream(fullPath);
  const asset = await client.assets.upload("image", stream, {
    filename: path.basename(fullPath),
  });
  return {
    _type: "image" as const,
    asset: {
      _type: "reference" as const,
      _ref: asset._id,
    },
  };
}

async function main() {
  console.log("Seeding VIMĀNA Collective Sanity dataset...");

  const [logoAsset, watermarkAsset, ogAsset] = await Promise.all([
    uploadImageAsset("/images/brand/LogoNew.png"),
    uploadImageAsset("/images/brand/watermark.png"),
    uploadImageAsset("/images/brand/lotus.jpg"),
  ]);

  await client.createIfNotExists({
    _id: "siteSettings",
    _type: "siteSettings",
    name: site.name,
    navTitle: "VIMĀNA",
    sinhala: site.sinhala,
    ...(logoAsset ? { logo: logoAsset } : {}),
    ...(watermarkAsset ? { watermark: watermarkAsset } : {}),
    ...(ogAsset ? { defaultOgImage: ogAsset } : {}),
    navItems: nav.map(([label, href], index) => ({
      _key: `nav-${index}`,
      label,
      href,
    })),
    whatsappNumber: site.whatsappNumber,
    email: site.email,
    location: site.location,
    instagram: site.instagram,
    facebook: site.facebook,
    footerTagline: "Sri Lankan heritage, craftsmanship and thoughtful living.",
    footerExploreHeading: "Explore",
    footerConnectHeading: "Connect",
    copyrightText: "All rights reserved.",
    defaultSeoTitle: "VIMĀNA Collective | The Art of Sri Lankan Heritage",
    seoTitleTemplate: "%s | VIMĀNA Collective",
    defaultSeoDescription:
      "Discover the timeless beauty of Sri Lankan heritage through culture, craftsmanship and thoughtful living.",
  });

  const slideDefs = [
    { src: "/images/collection/KJ-2.jpg", label: "Material / 01", title: "Objects with a memory" },
    { src: "/images/collection/KJ-7.jpg", label: "Material / 02", title: "Made slowly, held dearly" },
    { src: "/images/collection/KJ-11.jpg", label: "Material / 03", title: "The beauty of the everyday" },
    { src: "/images/collection/KJ-14.jpg", label: "Material / 04", title: "A quieter kind of luxury" },
    { src: "/images/collection/KJ-17.jpg", label: "Material / 05", title: "Stories in every detail" },
    { src: "/images/collection/KJ-19.jpg", label: "Material / 06", title: "Rooted in place" },
  ];

  const uploadedSlides = [];
  for (let i = 0; i < slideDefs.length; i++) {
    const def = slideDefs[i];
    const image = await uploadImageAsset(def.src);
    if (image) {
      uploadedSlides.push({
        _key: `slide-${i + 1}`,
        image,
        label: def.label,
        title: def.title,
        alt: def.title,
      });
    }
  }

  await client.createIfNotExists({
    _id: "homePage",
    _type: "homePage",
    heroEyebrow: site.sinhala,
    heroLines: ["Rooted in Tradition.", "Inspired by Tomorrow."],
    heroDescription: toPortableTextBlock(
      "Discover the timeless beauty of Sri Lankan heritage through the art of culture, craftsmanship and thoughtful living.",
      "home-hero-desc"
    ),
    primaryCtaLabel: "Explore Our Collection",
    primaryCtaHref: "/collection",
    secondaryCtaLabel: "Discover Our Story",
    secondaryCtaHref: "/our-story",
    sliderEyebrow: "VIMĀNA / COLLECTION",
    sliderHeading: "Collected for a life well lived.",
    sliderDescription: toPortableTextBlock(
      "A considered edit of heirlooms, vessels and everyday objects shaped by Sri Lankan craft.",
      "home-slider-desc"
    ),
    sliderCtaLabel: "Enter the collection",
    sliderCtaHref: "/collection",
    sliderHint: "Scroll / explore",
    slides: uploadedSlides,
  });

  await client.createIfNotExists({
    _id: "ourStoryPage",
    _type: "ourStoryPage",
    eyebrow: "VIMĀNA / OUR STORY",
    title: "Every Tradition Holds a Story.",
    body: toPortableTextBlock(
      "[Placeholder] Replace this text with the real Vimāna Collective story: its inspiration, makers and values. No claims have been invented here.",
      "story-body"
    ),
    primaryCtaLabel: "Explore the Collection",
    primaryCtaHref: "/collection",
    secondaryCtaLabel: "Explore Heritage",
    secondaryCtaHref: "/heritage",
  });

  await client.createIfNotExists({
    _id: "collectionPage",
    _type: "collectionPage",
    eyebrow: "VIMĀNA / COLLECTION",
    title: "Discover the Collection",
    intro: toPortableTextBlock(
      "Thoughtfully presented pieces inspired by the beauty and heritage of Sri Lanka.",
      "collection-intro"
    ),
    allCategoriesLabel: "All",
    searchPlaceholder: "Search pieces...",
    emptyMessage: "No products match your search.",
    contactForPriceLabel: "Contact for Price",
  });

  const heritageThemes = [
    "Lotus designs",
    "Kandyan architecture",
    "Ambalama structures",
    "Handloom",
    "Traditional pottery",
    "Brass craftsmanship",
    "Wood carving",
    "Traditional masks",
  ];

  await client.createIfNotExists({
    _id: "heritagePage",
    _type: "heritagePage",
    eyebrow: "VIMĀNA / HERITAGE",
    title: "Sri Lankan Heritage",
    intro: toPortableTextBlock(
      "Themes that inspire the collection. Authentic Sri Lankan photography and text to be supplied; none is invented here.",
      "heritage-intro"
    ),
    themes: heritageThemes.map((title, idx) => ({
      _key: `motif-${idx + 1}`,
      label: `Motif / ${String(idx + 1).padStart(2, "0")}`,
      title,
    })),
  });

  await client.createIfNotExists({
    _id: "contactPage",
    _type: "contactPage",
    eyebrow: "VIMĀNA / CONNECT",
    title: "Let's Connect.",
    intro: toPortableTextBlock(
      "We would love to hear from you. Discover a piece, ask a question or simply connect with Vimana Collective.",
      "contact-intro"
    ),
    formSuccessEyebrow: "Message Received",
    formSuccessMessage: "Thank you. We will be in touch soon.",
    whatsappDefaultGreeting: "Hello Vimana Collective",
    productInquiryTemplate:
      "Hello Vimana Collective, I am interested in {{product}}. Could you please share more information about this product?",
  });

  const categoryIdByTitle = new Map<string, string>();
  for (let i = 0; i < categories.length; i++) {
    const title = categories[i];
    const slug = slugify(title);
    const id = `category-${slug}`;
    categoryIdByTitle.set(title, id);
    await client.createIfNotExists({
      _id: id,
      _type: "category",
      title,
      slug: { _type: "slug", current: slug },
      displayOrder: i + 1,
    });
  }

  for (const item of products) {
    const categoryId = categoryIdByTitle.get(item.category);
    await client.createIfNotExists({
      _id: `product-${item.slug}`,
      _type: "product",
      name: item.name,
      slug: { _type: "slug", current: item.slug },
      ...(categoryId
        ? { category: { _type: "reference", _ref: categoryId } }
        : {}),
      availability: item.availability,
      ...(item.price ? { price: item.price } : {}),
      shortDescription: item.shortDescription,
      fullDescription: toPortableTextBlock(
        item.fullDescription,
        `product-desc-${item.slug}`
      ),
      images: [],
      ...(item.materials ? { materials: item.materials } : {}),
      ...(item.dimensions ? { dimensions: item.dimensions } : {}),
      featured: item.featured,
      displayOrder: item.displayOrder,
    });
  }

  console.log("Seed complete!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
