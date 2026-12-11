import type { Metadata, Viewport } from "next";
import "./globals.css";
import { de } from "@/content/de";
import { TierProvider } from "@/lib/tier";

// Fonts are self-hosted and declared in globals.css (@font-face), so the build
// never calls Google Fonts; next/font/google failed on Vercel's build machines.

export const metadata: Metadata = {
  title: de.meta.title,
  description: de.meta.description,
  robots: { index: false, follow: false }, // prototype: never indexed
};
export const viewport: Viewport = { themeColor: "#1A1216", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link rel="preload" href="/fonts/bodoni-moda-400-900-normal-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-variable-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <TierProvider>{children}</TierProvider>
      </body>
    </html>
  );
}
