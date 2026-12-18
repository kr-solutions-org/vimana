import { groq } from "next-sanity";

const blockContentProjection = `[]{
  ...,
  _type == "block" => {
    ...,
    markDefs[]{
      ...,
      _type == "internalLink" => {
        ...,
        "slug": reference->slug.current
      }
    }
  }
}`;

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings" && _id == "siteSettings"][0]{
  name,
  navTitle,
  sinhala,
  logo,
  watermark,
  navItems[]{ label, href },
  whatsappNumber,
  email,
  location,
  instagram,
  facebook,
  extraSocialLinks[]{ label, href },
  footerTagline,
  footerExploreHeading,
  footerConnectHeading,
  copyrightText,
  defaultSeoTitle,
  seoTitleTemplate,
  defaultSeoDescription,
  defaultOgImage
}`;

export const HOME_PAGE_QUERY = groq`*[_type == "homePage" && _id == "homePage"][0]{
  heroEyebrow,
  heroLines,
  heroDescription${blockContentProjection},
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  sliderEyebrow,
  sliderHeading,
  sliderDescription${blockContentProjection},
  sliderCtaLabel,
  sliderCtaHref,
  sliderHint,
  slides[]{ _key, image, label, title, alt, href },
  seo
}`;

export const OUR_STORY_PAGE_QUERY = groq`*[_type == "ourStoryPage" && _id == "ourStoryPage"][0]{
  eyebrow,
  title,
  body${blockContentProjection},
  featureImage,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  seo
}`;

export const COLLECTION_PAGE_QUERY = groq`*[_type == "collectionPage" && _id == "collectionPage"][0]{
  eyebrow,
  title,
  intro${blockContentProjection},
  allCategoriesLabel,
  searchPlaceholder,
  emptyMessage,
  contactForPriceLabel,
  seo
}`;

export const HERITAGE_PAGE_QUERY = groq`*[_type == "heritagePage" && _id == "heritagePage"][0]{
  eyebrow,
  title,
  intro${blockContentProjection},
  themes[]{
    _key,
    label,
    title,
    image,
    description${blockContentProjection}
  },
  seo
}`;

export const CONTACT_PAGE_QUERY = groq`*[_type == "contactPage" && _id == "contactPage"][0]{
  eyebrow,
  title,
  intro${blockContentProjection},
  formSuccessEyebrow,
  formSuccessMessage,
  whatsappDefaultGreeting,
  productInquiryTemplate,
  seo
}`;

export const CATEGORIES_QUERY = groq`*[_type == "category"] | order(displayOrder asc, title asc){
  "id": _id,
  title,
  "slug": slug.current,
  description,
  displayOrder
}`;

export const PRODUCTS_QUERY = groq`*[_type == "product" && defined(slug.current)] | order(displayOrder asc, name asc){
  "id": _id,
  "slug": slug.current,
  name,
  "category": coalesce(category->title, "Uncategorized"),
  shortDescription,
  fullDescription${blockContentProjection},
  price,
  images,
  materials,
  dimensions,
  availability,
  featured,
  displayOrder,
  whatsappMessage,
  seo
}`;

export const PRODUCT_BY_SLUG_QUERY = groq`*[_type == "product" && slug.current == $slug][0]{
  "id": _id,
  "slug": slug.current,
  name,
  "category": coalesce(category->title, "Uncategorized"),
  shortDescription,
  fullDescription${blockContentProjection},
  price,
  images,
  materials,
  dimensions,
  availability,
  featured,
  displayOrder,
  whatsappMessage,
  seo
}`;

export const PRODUCT_SLUGS_QUERY = groq`*[_type == "product" && defined(slug.current)]{
  "slug": slug.current,
  _updatedAt
}`;
