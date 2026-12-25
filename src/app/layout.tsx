import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./fonts.css";
import "./globals.css";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: { default: BRAND.name, template: `%s · ${BRAND.name}` },
  description: "Business websites with your own domain and email, set up for you, and offer letters for hiring in Europe, the UK, Singapore, Australia, New Zealand, Canada or the US.",
};

export const viewport: Viewport = { themeColor: "#0F6E5F" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Used on every page; the others load when something needs them.
  for (const file of ["ibm-plex-sans-latin", "newsreader-latin"]) preload(`/fonts/${file}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
