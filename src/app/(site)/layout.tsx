import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity";
import { Analytics } from "@vercel/analytics/next";
import DisableDraftMode from "@/components/DisableDraftMode";
import DraftModeLiveRelay from "@/components/DraftModeLiveRelay";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getSiteSettings } from "@/sanity/lib/data";
import { resolveImageUrl } from "@/sanity/lib/image";
import { SanityLive } from "@/sanity/lib/live";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings({ stega: false });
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
  const { isEnabled: isDraftMode } = draftMode();

  return (
    <>
      <Nav settings={settings} />
      <main>{children}</main>
      <Footer settings={settings} />
      <SanityLive />
      {isDraftMode && (
        <>
          <DraftModeLiveRelay />
          <DisableDraftMode />
          <VisualEditing />
        </>
      )}
      <Analytics />
    </>
  );
}
