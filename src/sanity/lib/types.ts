import type { PortableTextBlock } from "@portabletext/types";
import type { Availability } from "@/data/products";

export interface SanityImageObject {
  _key?: string;
  _type?: "image";
  asset?: {
    _ref?: string;
    _type?: "reference";
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  alt?: string;
  caption?: string;
}

export type RichTextValue = PortableTextBlock[] | string;

export interface SeoData {
  title?: string;
  description?: string;
  image?: SanityImageObject;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLinkItem {
  label: string;
  href: string;
}

export interface SiteSettingsData {
  name: string;
  navTitle: string;
  sinhala: string;
  logo?: SanityImageObject | string;
  watermark?: SanityImageObject | string;
  navItems: NavItem[];
  whatsappNumber: string;
  email?: string;
  location?: string;
  instagram?: string;
  facebook?: string;
  extraSocialLinks?: SocialLinkItem[];
  footerTagline: string;
  footerExploreHeading: string;
  footerConnectHeading: string;
  copyrightText: string;
  defaultSeoTitle: string;
  seoTitleTemplate: string;
  defaultSeoDescription: string;
  defaultOgImage?: SanityImageObject | string;
}

export interface ShowcaseSlide {
  _key?: string;
  image: SanityImageObject | string;
  label: string;
  title: string;
  alt?: string;
  href?: string;
}

export interface HomePageData {
  heroEyebrow?: string;
  heroLines: string[];
  heroDescription: RichTextValue;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  sliderEyebrow: string;
  sliderHeading: string;
  sliderDescription: RichTextValue;
  sliderCtaLabel: string;
  sliderCtaHref: string;
  sliderHint: string;
  slides: ShowcaseSlide[];
  seo?: SeoData;
}

export interface OurStoryPageData {
  eyebrow: string;
  title: string;
  body: RichTextValue;
  featureImage?: SanityImageObject;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  seo?: SeoData;
}

export interface CollectionPageData {
  eyebrow: string;
  title: string;
  intro: RichTextValue;
  allCategoriesLabel: string;
  searchPlaceholder: string;
  emptyMessage: string;
  contactForPriceLabel: string;
  seo?: SeoData;
}

export interface HeritageTheme {
  _key?: string;
  label?: string;
  title: string;
  image?: SanityImageObject;
  description?: RichTextValue;
}

export interface HeritagePageData {
  eyebrow: string;
  title: string;
  intro: RichTextValue;
  themes: HeritageTheme[];
  seo?: SeoData;
}

export interface ContactPageData {
  eyebrow: string;
  title: string;
  intro: RichTextValue;
  formSuccessEyebrow: string;
  formSuccessMessage: string;
  whatsappDefaultGreeting: string;
  productInquiryTemplate: string;
  seo?: SeoData;
}

export interface CategoryItem {
  id: string;
  title: string;
  slug: string;
  description?: string;
  displayOrder: number;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  fullDescription: RichTextValue;
  price?: string;
  images: Array<SanityImageObject | string>;
  materials?: string[];
  dimensions?: string;
  availability: Availability;
  featured: boolean;
  displayOrder: number;
  whatsappMessage?: string;
  seo?: SeoData;
}
