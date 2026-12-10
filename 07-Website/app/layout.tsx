import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Inter } from "next/font/google";
import "./globals.css";
import { de } from "@/content/de";
import { TierProvider } from "@/lib/tier";

const display = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});
const sans = Inter({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: de.meta.title,
  description: de.meta.description,
  robots: { index: false, follow: false }, // prototype: never indexed
};
export const viewport: Viewport = { themeColor: "#1A1216", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${display.variable} ${sans.variable}`}>
      <body>
        <TierProvider>{children}</TierProvider>
      </body>
    </html>
  );
}
