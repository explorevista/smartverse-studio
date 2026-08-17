import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * ============================================================================
 * SmartVerse Studio
 * Enterprise XML Sitemap
 * ============================================================================
 *
 * Version:
 * Enterprise 2.0
 *
 * Purpose:
 * Central SEO sitemap for all public pages.
 *
 * Status:
 * Production Ready
 * ============================================================================
 */

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.urls.production;

  const now = new Date();

  return [
    {
      url: base,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },

    {
      url: `${base}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    {
      url: `${base}/projects`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: `${base}/founder`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${base}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${base}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },

    {
      url: `${base}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}