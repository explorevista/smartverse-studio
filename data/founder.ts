/**
 * ============================================================================
 * SmartVerse Studio
 * Enterprise Founder Domain
 * ============================================================================
 *
 * FILE
 * ---
 * data/founder.ts
 *
 * VERSION
 * -------
 * 1.0.0
 *
 * STATUS
 * ------
 * Production Ready
 *
 * DOMAIN
 * ------
 * Founder
 *
 * RESPONSIBILITY
 * --------------
 * Single Source of Truth for founder identity and verified founder data.
 *
 * IMPORTANT
 * ---------
 * This file contains DATA ONLY.
 *
 * No JSX
 * No React
 * No UI
 * No navigation
 * No analytics
 * No organization duplication
 * No fabricated URLs
 * No fabricated image paths
 * No dummy statistics
 * ============================================================================
 */

////////////////////////////////////////////////////////////////////////////////
//
// DOMAIN TYPES
//
////////////////////////////////////////////////////////////////////////////////

export interface FounderContact {
  readonly email: string;
  readonly whatsapp: string;
  readonly messenger: string;
}

export interface FounderSocialLink {
  readonly platform: string;
  readonly url: string;
  readonly verified: boolean;
}

export interface FounderImage {
  readonly src: string;
  readonly alt: string;
  readonly width?: number;
  readonly height?: number;
}

export interface FounderProfile {
  readonly id: string;
  readonly slug: string;

  readonly name: string;
  readonly role: string;

  readonly professionalTitle: string;

  readonly biography: string;
  readonly positioning: string;

  readonly contact: FounderContact;

  /**
   * Only verified/public founder-owned professional links belong here.
   * No guessed or placeholder URLs are permitted.
   */
  readonly socialLinks: readonly FounderSocialLink[];

  /**
   * Intentionally absent until the repository contains the exact
   * founder image asset and its verified path.
   *
   * DO NOT invent a path.
   */
  readonly image: FounderImage | null;
}

////////////////////////////////////////////////////////////////////////////////
//
// FOUNDER PROFILE
//
////////////////////////////////////////////////////////////////////////////////

export const founder: FounderProfile = Object.freeze({
  id: "muhammad-ali",
  slug: "muhammad-ali",

  name: "Muhammad Ali",

  role: "Founder & CEO",

  professionalTitle:
    "Founder & CEO of SmartVerse Studio | Technology & Digital Product Strategist",

  biography:
    "Muhammad Ali is the Founder and CEO of SmartVerse Studio, a digital product ecosystem focused on building modern software products, AI-powered solutions and technology platforms. His work spans digital product strategy, software development, technology research, business development and the creation of scalable online products across multiple domains.",

  positioning:
    "Founder, technology strategist and digital product builder focused on researching, designing and developing scalable software, AI solutions and digital platforms for global audiences.",

  contact: Object.freeze({
    email: "smartversestudio@gmail.com",
    whatsapp: "+923002895421",
    messenger:
      "https://www.facebook.com/share/1HtgWdb4eR/",
  }),

  socialLinks: Object.freeze([
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/muhammad-ali-kn-22505a28a",
      verified: true,
    },
    {
      platform: "Facebook",
      url: "https://www.facebook.com/share/1HtgWdb4eR/",
      verified: true,
    },
  ]),

  image: null,
});

////////////////////////////////////////////////////////////////////////////////
//
// HELPER EXPORTS
//
////////////////////////////////////////////////////////////////////////////////

export const founderId = founder.id;

export const founderSlug = founder.slug;

export const founderName = founder.name;

export const founderRole = founder.role;

export const founderProfessionalTitle =
  founder.professionalTitle;

export const founderBiography =
  founder.biography;

export const founderPositioning =
  founder.positioning;

export const founderContact =
  founder.contact;

export const founderEmail =
  founder.contact.email;

export const founderWhatsApp =
  founder.contact.whatsapp;

export const founderMessenger =
  founder.contact.messenger;

export const founderSocialLinks =
  founder.socialLinks;

export const founderImage =
  founder.image;

////////////////////////////////////////////////////////////////////////////////
//
// DEFAULT EXPORT
//
////////////////////////////////////////////////////////////////////////////////

export default founder;