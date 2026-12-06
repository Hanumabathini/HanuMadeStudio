import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument-serif" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hanumadestudio.com/"),
  title: "HanuMade Studio — Reading Room",
  description: "Thoughtful paper goods and digital tools: coloring books, planners, journals, workbooks and templates.",
  applicationName: "HanuMade Studio",
  openGraph: {
    type: "website",
    siteName: "HanuMade Studio",
    title: "HanuMade Studio — Reading Room",
    description: "Thoughtful paper goods and digital tools: coloring books, planners, journals, workbooks and templates.",
    images: [{ url: "/family-legacy/the-woman-before-mom/cover.webp", width: 700, height: 1000, alt: "The Woman Before Mom cover" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0c1517" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable}`}>
      <body className="bg-obsidian font-mono antialiased">{children}</body>
    </html>
  );
}
