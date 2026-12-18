import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getSiteSettings } from "@/sanity/lib/data";
import { resolveImageUrl } from "@/sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const ogImage =
    resolveImageUrl(settings.defaultOgImage, { width: 1200, height: 630 }) ??
    "/images/brand/lotus.jpg";

  return {
    title: {
      default: settings.defaultSeoTitle,
      template: settings.seoTitleTemplate || "%s | VIMĀNA Collective",
    },
    description: settings.defaultSeoDescription,
    openGraph: {
      title: settings.name,
      description: settings.defaultSeoDescription,
      images: [ogImage],
    },
  };
}

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <>
      <Nav settings={settings} />
      <main>{children}</main>
      <Footer settings={settings} />
      <Analytics />
    </>
  );
}
