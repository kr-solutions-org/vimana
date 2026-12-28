import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Noto_Serif_Sinhala } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--f-serif",
});
const sans = DM_Sans({ subsets: ["latin"], variable: "--f-sans" });
const sinhala = Noto_Serif_Sinhala({ subsets: ["sinhala"], variable: "--f-sinhala" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${sinhala.variable}`}>
      <body className="bg-deep text-cream antialiased">{children}</body>
    </html>
  );
}
