import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";
import { OneSignalInitializer } from "@/components/OneSignalInitializer";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { RiskQuizModal } from "@/components/risk/RiskQuizModal";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://finaware.app";

export const viewport = {
  themeColor: "#0C0C0C",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FinAware – Educational Finance",
    template: "%s · FinAware",
  },
  description:
    "Weekly, student-first finance and AI updates built for clarity. No hype. No financial advice.",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192x192.png",
  },
  openGraph: {
    title: "FinAware – Educational Finance",
    description:
      "Understand global markets, AI’s impact, and risk in minutes each week.",
    type: "website",
    url: siteUrl,
    images: [
      {
        url: "/og-card.png",
        width: 1200,
        height: 630,
        alt: "FinAware weekly update preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FinAware – Educational Finance",
    description:
      "Global markets + AI awareness, carefully curated each week.",
    creator: "@finaware",
    images: ["/og-card.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-night text-text-main antialiased`}
      >
        <OneSignalInitializer />
        <ServiceWorkerRegister />
        <RiskQuizModal />
        
        {/* Universal Header with Home Button */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-night/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
            <Link href="/" className="text-lg font-bold text-text-main transition-colors hover:text-accent">
              FinAware
            </Link>
            <Link
              href="/"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-text-muted transition-all hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
            >
              Home
            </Link>
          </div>
        </header>
        
        <div className="mx-auto max-w-6xl px-4 py-6 sm:py-10">{children}</div>
      </body>
    </html>
  );
}
