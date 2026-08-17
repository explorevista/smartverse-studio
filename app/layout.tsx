import type { Metadata, Viewport } from "next";
import {
  Inter,
  JetBrains_Mono,
  Montserrat,
  Poppins,
} from "next/font/google";

import "./globals.css";

import { siteConfig } from "@/config/site";
import { analyticsConfig } from "@/data/ecosystem";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

/**
 * ============================================================================
 * SmartVerse Studio
 * Root Layout
 * Enterprise Version 2.0
 * ============================================================================
 *
 * Purpose
 * -------
 * Global application shell responsible for:
 *
 * • Global fonts
 * • SEO metadata
 * • Open Graph
 * • Twitter Cards
 * • Search Console
 * • Google Analytics
 * • Viewport
 * • Theme
 * • Root Providers
 * • Future AI Providers
 * • Future Firebase Providers
 * • Future Voice Assistant
 *
 * Status:
 * Production Ready
 *
 * Architecture:
 * Enterprise
 *
 * Last Reconstruction:
 * August 2026
 * ============================================================================
 */

/* ============================================================================
   Fonts
============================================================================ */

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-montserrat",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-poppins",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
});

/* ============================================================================
   Global Constants
============================================================================ */

/**
 * Production Website URL
 */

const siteUrl = siteConfig.urls.production;

/**
 * Organization Name
 */

const organizationName =
  siteConfig.organization.name;

/**
 * Website Name
 */

const websiteName =
  siteConfig.application.name;

/**
 * Default Website Description
 */

const websiteDescription =
  siteConfig.application.description;

/**
 * Open Graph Image
 */

const openGraphImage =
  siteConfig.branding.openGraphImage;

/**
 * Twitter Preview Image
 */

const twitterImage =
  siteConfig.branding.twitterImage;

/**
 * Google Search Console
 */

const googleVerification =
  analyticsConfig.searchConsoleVerification;
  /* ============================================================================
   Metadata
============================================================================ */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: websiteName,
    template: `%s | ${websiteName}`,
  },

  description: websiteDescription,

  applicationName: websiteName,

  referrer: "origin-when-cross-origin",

  generator: "Next.js",

  creator: siteConfig.organization.founder,

  publisher: organizationName,

  authors: [
    {
      name: siteConfig.organization.founder,
      url: siteUrl,
    },
  ],

  keywords: [
    "SmartVerse Studio",
    "Artificial Intelligence",
    "AI Tools",
    "SaaS",
    "Next.js",
    "Firebase",
    "Digital Publishing",
    "Travel",
    "Travel Platform",
    "Healthcare",
    "Marketplace",
    "Affiliate Marketing",
    "Pakistan",
    "Muhammad Ali",
  ],

  category: "Technology",

  robots: {
    index: true,
    follow: true,
    nocache: false,

    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  verification: {
    google: googleVerification,
  },

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    type: "website",

    locale: "en_US",

    url: siteUrl,

    siteName: websiteName,

    title: websiteName,

    description: websiteDescription,

    images: [
      {
        url: openGraphImage,
        width: 1200,
        height: 630,
        alt: "SmartVerse Studio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: websiteName,

    description: websiteDescription,

    creator: "@SmartVerseStudio",

    images: [twitterImage],
  },

  icons: {
    icon: siteConfig.branding.favicon,

    apple: siteConfig.branding.appleTouchIcon,
  },

  manifest: siteConfig.branding.manifest,
};/* ============================================================================
   Viewport
============================================================================ */

export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,

  maximumScale: 5,

  viewportFit: "cover",

  colorScheme: "dark light",

  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "#ffffff",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "#050816",
    },
  ],
};

/* ============================================================================
   Root Layout
============================================================================ */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.application.language}
      dir={siteConfig.application.direction}
      suppressHydrationWarning
    >
      <body
        className={[
          inter.variable,
          montserrat.variable,
          poppins.variable,
          jetbrainsMono.variable,
          "min-h-screen",
          "bg-background",
          "font-sans",
          "antialiased",
        ].join(" ")}
      >
        {/* =========================================================================
            SmartVerse Studio Application
        ========================================================================= */}

        {children}

        {/* =========================================================================
            Google Analytics
        ========================================================================= */}

        <GoogleAnalytics />

        {/* =========================================================================
            Future Enterprise Providers

            • Firebase Provider
            • Theme Provider
            • AI Assistant
            • Voice Assistant
            • Command Palette
            • Notifications
            • Global Search
            • Session Provider

            Reserved for Enterprise Version 3
        ========================================================================= */}
      </body>
    </html>
  );
}/**
 * ============================================================================
 * SmartVerse Studio
 * Enterprise Root Layout
 * ============================================================================
 *
 * File:
 * app/layout.tsx
 *
 * Version:
 * Enterprise Version 2.0.0
 *
 * Status:
 * Production Ready
 *
 * Responsibilities:
 * • Global Metadata
 * • Global Fonts
 * • Viewport Configuration
 * • Google Analytics
 * • Search Console Verification
 * • Open Graph
 * • Twitter Cards
 * • Canonical Metadata
 * • Root HTML Layout
 * • Future Enterprise Providers
 *
 * Single Source of Truth:
 * • config/site.ts
 * • data/ecosystem.ts
 *
 * Future Reserved:
 * • Theme Provider
 * • Firebase Provider
 * • Authentication Provider
 * • AI Assistant
 * • Voice Assistant
 * • Command Palette
 * • Global Search
 * • Notifications
 *
 * Reconstruction Required:
 * NO
 *
 * ============================================================================
 * End of File
 * ============================================================================
 */