import type { Metadata } from "next";
import { Cormorant_Garamond, Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL } from "@/components/website/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Serif display face used by the public website
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

// The public website's face. Self-hosted rather than pulled from next/font/google:
// Google serves Vercel's build machines a dynamic /l/font?kit=... URL for this
// family, and Turbopack cannot resolve one (its own query string breaks the font
// loader's import map), which failed the deploy. The file is the variable
// Josefin Sans latin subset from Google Fonts, SIL Open Font License 1.1.
const josefin = localFont({
  src: "../fonts/josefin-sans-latin.woff2",
  variable: "--font-josefin-sans",
  weight: "100 700",
  style: "normal",
  display: "swap",
  fallback: ["Helvetica", "Arial", "sans-serif"],
});

export const metadata: Metadata = {
  /* Every relative URL in any page's metadata — canonicals, Open Graph images,
     the sitemap's links — is resolved against this, so each page is published
     under one address instead of several. */
  metadataBase: new URL(SITE_URL),
  title: "Moments Capturing Photography — Studio",
  description: "Photography studio management and client galleries",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} ${josefin.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
