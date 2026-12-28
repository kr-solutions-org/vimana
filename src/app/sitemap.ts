import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getProductSlugs } from "@/sanity/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const productSlugs = await getProductSlugs();

  const staticRoutes = [
    "",
    "/our-story",
    "/collection",
    "/heritage",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
  }));

  const productRoutes = productSlugs.map((item) => ({
    url: `${site.url}/products/${item.slug}`,
    ...(item._updatedAt ? { lastModified: new Date(item._updatedAt) } : {}),
  }));

  return [...staticRoutes, ...productRoutes];
}
