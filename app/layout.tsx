import type { Metadata, Viewport } from "next";
import { Baloo_2 } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { strings } from "@/lib/strings";

import "./globals.css";

// Rounded type shared with Photobooth Pabiringa.
const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo",
  display: "swap",
});

export const metadata: Metadata = {
  // Unset: Next.js uses the Vercel production URL, or localhost.
  metadataBase: process.env.NEXT_PUBLIC_BASE_URL
    ? new URL(process.env.NEXT_PUBLIC_BASE_URL)
    : undefined,
  title: {
    default: `${strings.appName} — ${strings.appFullName}`,
    template: `%s · ${strings.appName}`,
  },
  description: strings.tagline,
  applicationName: strings.appNameWithFull,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: strings.appName,
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    siteName: strings.appNameWithFull,
    title: `${strings.appName} — ${strings.appFullName}`,
    description: strings.tagline,
    images: [
      {
        url: "/icons/og-image.png",
        width: 1200,
        height: 630,
        alt: strings.appName,
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#fff4e0",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={baloo.variable}>
      <body className="font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
