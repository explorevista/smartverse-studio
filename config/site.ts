/**
 * ============================================================================
 * SmartVerse Studio
 * Enterprise Site Configuration
 * ============================================================================
 *
 * FILE
 * ----
 * config/site.ts
 *
 * PURPOSE
 * -------
 * Single Source of Truth for global site configuration.
 *
 * CONSUMERS
 * ---------
 * - app/layout.tsx
 * - app/robots.ts
 * - app/sitemap.ts
 *
 * RULES
 * -----
 * - No duplicate organization ownership
 * - No fabricated production URLs
 * - No fabricated asset paths
 * - Environment-specific values come from environment configuration
 * - Organization identity remains owned by data/organization.ts
 * ============================================================================
 */

////////////////////////////////////////////////////////////////////////////////
//
// IMPORTS
//
////////////////////////////////////////////////////////////////////////////////

import {
  organizationIdentity,
  organizationBusiness,
} from "@/data/organization";

////////////////////////////////////////////////////////////////////////////////
//
// TYPES
//
////////////////////////////////////////////////////////////////////////////////

export interface SiteUrls {
  readonly production: string;
}

export interface SiteApplication {
  readonly name: string;
  readonly description: string;
  readonly language: string;
  readonly direction: "ltr" | "rtl";
}

export interface SiteBranding {
  readonly openGraphImage: string;
  readonly twitterImage: string;
  readonly favicon: string;
  readonly appleTouchIcon: string;
  readonly manifest: string;
}

export interface SiteOrganization {
  readonly name: string;
  readonly founder: string;
  readonly contactEmail: string | null;
}

export interface SiteSocialLink {
  readonly platform: string;
  readonly url: string;
}

export interface SiteConfig {
  readonly urls: SiteUrls;
  readonly application: SiteApplication;
  readonly branding: SiteBranding;
  readonly organization: SiteOrganization;
  readonly social: readonly SiteSocialLink[];
}

////////////////////////////////////////////////////////////////////////////////
//
// ENVIRONMENT VALUES
//
////////////////////////////////////////////////////////////////////////////////

const productionUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "http://localhost:3000";

////////////////////////////////////////////////////////////////////////////////
//
// SITE CONFIGURATION
//
////////////////////////////////////////////////////////////////////////////////

export const siteConfig: SiteConfig = {
  urls: {
    production: productionUrl,
  },

  application: {
    name: organizationIdentity.displayName,

    description: organizationBusiness.mission,

    language: "en",

    direction: "ltr",
  },

  branding: {
    /**
     * These are intentionally resolved from public environment variables.
     * Do not invent asset filenames here.
     *
     * They will be replaced with the verified production asset paths once
     * the asset registry is finalized.
     */
    openGraphImage:
      process.env.NEXT_PUBLIC_OG_IMAGE ??
      "/assets/og/smartverse-studio-og.png",

    twitterImage:
      process.env.NEXT_PUBLIC_TWITTER_IMAGE ??
      "/assets/og/smartverse-studio-og.png",

    favicon:
      process.env.NEXT_PUBLIC_FAVICON ??
      "/favicon.ico",

    appleTouchIcon:
      process.env.NEXT_PUBLIC_APPLE_TOUCH_ICON ??
      "/apple-touch-icon.png",

    manifest:
      process.env.NEXT_PUBLIC_MANIFEST ??
      "/site.webmanifest",
  },

  organization: {
    name: organizationIdentity.displayName,

    founder: "Muhammad Ali",

    contactEmail: null,
  },

  social: [],
};

////////////////////////////////////////////////////////////////////////////////
//
// DEFAULT EXPORT
//
////////////////////////////////////////////////////////////////////////////////

export default siteConfig;