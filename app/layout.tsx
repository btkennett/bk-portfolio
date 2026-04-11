import type { Metadata } from "next";
import { Outfit, Sora, JetBrains_Mono, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const askSerif = Libre_Baskerville({
  variable: "--font-ask-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brian Kennett — AI-First Builder",
  description:
    "VP of Digital Advertising who replaced $22,000/month enterprise tools with custom AI-powered platforms. 8+ production systems. Zero engineering background. One builder.",
  openGraph: {
    title: "Brian Kennett — AI-First Builder",
    description:
      "I replaced a $22,000/month platform with one I built for less than $500. Then I made it smarter than anything on the market.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brian Kennett — AI-First Builder",
    description:
      "VP of Digital Advertising who built 8+ production systems with AI. Zero engineering background.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${sora.variable} ${jetbrainsMono.variable} ${askSerif.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg text-text">{children}</body>
    </html>
  );
}
