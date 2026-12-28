import type { SchemaTypeDefinition } from "sanity";
import { blockContent } from "./objects/blockContent";
import { seo } from "./objects/seo";
import { category } from "./documents/category";
import { product } from "./documents/product";
import { siteSettings } from "./singletons/siteSettings";
import { homePage } from "./singletons/homePage";
import { ourStoryPage } from "./singletons/ourStoryPage";
import { collectionPage } from "./singletons/collectionPage";
import { heritagePage } from "./singletons/heritagePage";
import { contactPage } from "./singletons/contactPage";

export const singletonTypes = new Set([
  "siteSettings",
  "homePage",
  "ourStoryPage",
  "collectionPage",
  "heritagePage",
  "contactPage",
]);

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    // Objects
    blockContent,
    seo,
    // Documents
    product,
    category,
    // Singletons
    siteSettings,
    homePage,
    ourStoryPage,
    collectionPage,
    heritagePage,
    contactPage,
  ],
};
