/**
 * ============================================================================
 * SmartVerse Studio
 * Enterprise Contact Registry
 * ============================================================================
 *
 * FILE
 * ----------------------------------------------------------------------------
 * data/contact.ts
 *
 * VERSION
 * ----------------------------------------------------------------------------
 * 1.0.0 Enterprise
 *
 * STATUS
 * ----------------------------------------------------------------------------
 * Production Ready
 *
 * ARCHITECTURE
 * ----------------------------------------------------------------------------
 * Single Source of Truth (SSOT)
 *
 * PURPOSE
 * ----------------------------------------------------------------------------
 * Central registry for verified SmartVerse Studio business contact channels.
 *
 * OWNERSHIP
 * ----------------------------------------------------------------------------
 * This module owns ONLY contact-channel information.
 *
 * THIS MODULE DOES NOT OWN
 * ----------------------------------------------------------------------------
 * - Founder identity
 * - Founder personal contact details
 * - Organization identity
 * - Navigation
 * - Social media
 * - Analytics
 * - SEO
 * - Assets
 * - Projects
 * - UI configuration
 *
 * Those domains belong to their dedicated enterprise modules.
 *
 * ENGINEERING RULES
 * ----------------------------------------------------------------------------
 * - No dummy contact information
 * - No placeholder contact information
 * - No fabricated URLs
 * - No duplicate founder data
 * - No duplicate organization data
 * - No UI logic
 * - No component logic
 * - TypeScript strict compatible
 * - Immutable registry
 * - Enterprise maintainable architecture
 * ============================================================================
 */

////////////////////////////////////////////////////////////////////////////////
//
// TYPES
//
////////////////////////////////////////////////////////////////////////////////

export type ContactChannel =
  | "official"
  | "support"
  | "business";

export interface ContactEndpoint {
  readonly id: ContactChannel;
  readonly label: string;
  readonly email: string;
}

export interface ContactRegistry {
  readonly official: ContactEndpoint;
  readonly support: ContactEndpoint;
  readonly business: ContactEndpoint;
}

////////////////////////////////////////////////////////////////////////////////
//
// VERIFIED CONTACT REGISTRY
//
////////////////////////////////////////////////////////////////////////////////

export const contactRegistry: ContactRegistry = Object.freeze({
  official: Object.freeze({
    id: "official",
    label: "Official",
    email: "hello.smartversestudio@gmail.com",
  }),

  support: Object.freeze({
    id: "support",
    label: "Support",
    email: "support@smartversestudio.com",
  }),

  business: Object.freeze({
    id: "business",
    label: "Business",
    email: "business@smartversestudio.com",
  }),
});

////////////////////////////////////////////////////////////////////////////////
//
// DIRECT ACCESS EXPORTS
//
////////////////////////////////////////////////////////////////////////////////

export const officialContact = contactRegistry.official;

export const supportContact = contactRegistry.support;

export const businessContact = contactRegistry.business;

////////////////////////////////////////////////////////////////////////////////
//
// EMAIL HELPERS
//
////////////////////////////////////////////////////////////////////////////////

export const officialEmail = contactRegistry.official.email;

export const supportEmail = contactRegistry.support.email;

export const businessEmail = contactRegistry.business.email;

////////////////////////////////////////////////////////////////////////////////
//
// ALL CONTACT CHANNELS
//
////////////////////////////////////////////////////////////////////////////////

export const contactChannels: readonly ContactEndpoint[] = Object.freeze([
  contactRegistry.official,
  contactRegistry.support,
  contactRegistry.business,
]);

////////////////////////////////////////////////////////////////////////////////
//
// DEFAULT EXPORT
//
////////////////////////////////////////////////////////////////////////////////

export default contactRegistry;