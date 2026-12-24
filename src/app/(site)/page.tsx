import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { getHomePage, getSiteSettings } from "@/sanity/lib/data";
import { resolveImageUrl } from "@/sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomePage({ stega: false });
  const ogImage = resolveImageUrl(home.seo?.image, { width: 1200, height: 630 });

  if (!home.seo?.title && !home.seo?.description && !ogImage) {
    return {};
  }

  return {
    ...(home.seo?.title ? { title: { absolute: home.seo.title } } : {}),
    ...(home.seo?.description ? { description: home.seo.description } : {}),
    ...(ogImage ? { openGraph: { images: [ogImage] } } : {}),
  };
}

export default async function Home() {
  const [homeData, settings] = await Promise.all([
    getHomePage(),
    getSiteSettings(),
  ]);

  return <HomeClient data={homeData} fallbackEyebrow={settings.sinhala} />;
}
