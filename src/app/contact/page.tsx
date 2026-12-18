import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { site, waLink } from "@/config/site";

export const metadata = { title: "Contact" };

const socialLinks = [
  { label: "WhatsApp", href: waLink("Hello Vimana Collective") },
  { label: "Instagram", href: site.instagram },
  { label: "Facebook", href: site.facebook },
];

export default function Contact() {
  return (
    <section className="vimana-stage relative isolate min-h-[calc(100svh-4rem)] overflow-hidden bg-deep pt-28 pb-24 text-cream md:pt-36">
      <div className="pointer-events-none absolute right-[10%] top-[14%] hidden h-40 w-40 rounded-full border border-gold/25 md:block" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-14 px-5 md:grid-cols-2 md:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[.24em] text-gold">VIMĀNA / CONNECT</p>
          <h1 className="mt-4 font-serif text-5xl font-light leading-[.98] text-cream md:text-7xl">
            Let&apos;s Connect.
          </h1>
          <p className="mt-5 max-w-md text-base leading-7 text-cream/70">
            We would love to hear from you. Discover a piece, ask a question or simply connect with Vimana Collective.
          </p>
          <div className="mt-8 h-px w-20 bg-gold/50" />

          <ul className="mt-8 divide-y divide-cream/15 border-y border-cream/15">
            {socialLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener"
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

          {(site.email || site.location) && (
            <div className="mt-6 space-y-1.5 text-sm text-cream/70">
              {site.email && <p>{site.email}</p>}
              {site.location && <p>{site.location}</p>}
            </div>
          )}
        </Reveal>

        <Reveal delay={0.12}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
