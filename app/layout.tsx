import type { Metadata } from "next";
import { Fraunces, Newsreader, Instrument_Sans } from "next/font/google";
import "./globals.css";
import ScrollRestore from "@/components/ScrollRestore";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brian Kennett",
  description: "Operator. Builder. Systems for local media.",
  openGraph: {
    title: "Brian Kennett",
    description: "Operator. Builder. Systems for local media.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brian Kennett",
    description: "Operator. Builder. Systems for local media.",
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
      className={`${fraunces.variable} ${newsreader.variable} ${instrumentSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg text-text paper-texture">
        <ScrollRestore />
        {children}
      </body>
    </html>
  );
}
