import type { Metadata } from "next";
import { stegaClean } from "next-sanity";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import RichText from "@/components/RichText";
import { buildWaLink, getContactPage, getSiteSettings } from "@/sanity/lib/data";
import { resolveImageUrl } from "@/sanity/lib/image";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getContactPage({ stega: false });
  const ogImage = resolveImageUrl(data.seo?.image, { width: 1200, height: 630 });
  return {
    title: data.seo?.title || "Contact",
    ...(data.seo?.description ? { description: data.seo.description } : {}),
    ...(ogImage ? { openGraph: { images: [ogImage] } } : {}),
  };
}

export default async function Contact() {
  const [pageData, settings] = await Promise.all([
    getContactPage(),
    getSiteSettings(),
  ]);

  const socialLinks = [
    settings.whatsappNumber
      ? {
          label: "WhatsApp",
          href: buildWaLink(settings.whatsappNumber, pageData.whatsappDefaultGreeting),
        }
      : null,
    settings.instagram ? { label: "Instagram", href: stegaClean(settings.instagram) } : null,
    settings.facebook ? { label: "Facebook", href: stegaClean(settings.facebook) } : null,
    ...(settings.extraSocialLinks ?? []).map((item) => ({
      label: item.label,
      href: stegaClean(item.href),
    })),
  ].filter((item): item is { label: string; href: string } => Boolean(item?.href));

  return (
    <section className="vimana-stage relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-deep pt-28 pb-24 text-cream md:pt-36">
      <div className="pointer-events-none absolute right-[10%] top-[14%] hidden h-40 w-40 rounded-full border border-gold/25 md:block" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-14 px-5 md:grid-cols-2 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[.24em] text-gold">{pageData.eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl font-light leading-[.98] text-cream md:text-7xl">
            {pageData.title}
          </h1>
          <div className="mt-5 max-w-md text-base leading-7 text-cream/70">
            <RichText value={pageData.intro} />
          </div>
          <div className="mt-8 h-px w-20 bg-gold/50" />

          {socialLinks.length > 0 && (
            <ul className="mt-8 divide-y divide-cream/15 border-y border-cream/15">
              {socialLinks.map((item) => (
                <li key={`${stegaClean(item.label)}-${item.href}`}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 text-sm uppercase tracking-[.18em] text-cream/80 transition-colors hover:text-gold"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={16}
                      className="text-gold/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}

          {(settings.email || settings.location) && (
            <div className="mt-6 space-y-1.5 text-sm text-cream/70">
              {settings.email && <p>{settings.email}</p>}
              {settings.location && <p>{settings.location}</p>}
            </div>
          )}
        </Reveal>

        <Reveal delay={0.12}>
          <ContactForm
            whatsappNumber={stegaClean(settings.whatsappNumber)}
            brandName={stegaClean(settings.name)}
            successEyebrow={stegaClean(pageData.formSuccessEyebrow)}
            successMessage={stegaClean(pageData.formSuccessMessage)}
          />
        </Reveal>
      </div>
    </section>
  );
}
