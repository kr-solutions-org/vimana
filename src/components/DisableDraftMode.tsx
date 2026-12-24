"use client";

import { usePathname } from "next/navigation";
import { useIsPresentationTool } from "next-sanity/hooks";

/**
 * Floating indicator shown only when Draft Mode is active outside the
 * Sanity Presentation Tool (hidden inside the Presentation Tool iframe/window).
 */
export default function DisableDraftMode() {
  const isPresentationTool = useIsPresentationTool();
  const pathname = usePathname();

  // Wait until environment detection settles, and hide inside Presentation Tool.
  if (isPresentationTool !== false) {
    return null;
  }

  const exitHref = `/api/draft-mode/disable?redirect=${encodeURIComponent(pathname || "/")}`;

  return (
    <a
      href={exitHref}
      className="fixed bottom-5 right-5 z-[100] inline-flex items-center gap-2 rounded-full border border-gold/60 bg-deep/95 px-4 py-2 text-[11px] uppercase tracking-[.18em] text-cream shadow-2xl backdrop-blur-md transition-colors hover:border-gold hover:bg-earth hover:text-gold"
    >
      <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
      <span>Draft Mode Active — Exit</span>
    </a>
  );
}
