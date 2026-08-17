/**
 * ============================================================================
 * SmartVerse Studio
 * Enterprise Organization Domain
 * ============================================================================
 *
 * FILE
 * ---
 * data/organization.ts
 *
 * VERSION
 * ---
 * 2.0.0 Enterprise
 *
 * STATUS
 * ---
 * Production Ready
 *
 * DOMAIN
 * ---
 * Organization
 *
 * ARCHITECTURE
 * ---
 * Enterprise Domain Driven Design (DDD)
 * Single Source Of Truth (SSOT)
 * SOLID Principles
 * Clean Architecture
 * Next.js Production Architecture
 *
 * PURPOSE
 * ---
 * This module owns ONLY the SmartVerse Studio organization domain.
 *
 * RESPONSIBILITIES
 * ---
 * ✓ Organization Identity
 * ✓ Legal Identity
 * ✓ Business Identity
 * ✓ Headquarters
 * ✓ Localization
 * ✓ Classification
 * ✓ Vision
 * ✓ Mission
 * ✓ Core Values
 * ✓ Business Scope
 *
 * NOT RESPONSIBLE FOR
 * ---
 * ✗ Founder Information
 * ✗ Contact Details
 * ✗ Social Networks
 * ✗ Brand Assets
 * ✗ SEO
 * ✗ Analytics
 * ✗ Firebase
 * ✗ Navigation
 * ✗ Metadata
 * ✗ Projects
 * ✗ UI Configuration
 *
 * Those belong to their own enterprise modules.
 *
 * ============================================================================
 */

////////////////////////////////////////////////////////////////////////////////
//
// DOMAIN TYPES
//
////////////////////////////////////////////////////////////////////////////////

export type OrganizationStatus =
  | "Planning"
  | "Active"
  | "Maintenance";

export type OrganizationVisibility =
  | "Public"
  | "Private";

export type OrganizationStage =
  | "Startup"
  | "Growth"
  | "Enterprise";

export type OrganizationCategory =
  | "Software & AI Technology Company";

export type BusinessScope =
  | "National"
  | "International"
  | "Global";

////////////////////////////////////////////////////////////////////////////////
//
// SHARED INTERFACES
//
////////////////////////////////////////////////////////////////////////////////

export interface OrganizationIdentity {
  readonly id: string;
  readonly slug: string;
  readonly legalName: string;
  readonly displayName: string;
  readonly shortName: string;
  readonly foundedYear: number;
  readonly category: OrganizationCategory;
  readonly stage: OrganizationStage;
  readonly status: OrganizationStatus;
  readonly visibility: OrganizationVisibility;
}

export interface OrganizationHeadquarters {
  readonly city: string;
  readonly province: string;
  readonly country: string;
  readonly timezone: string;
}

export interface OrganizationLocalization {
  readonly primaryLanguage: string;
  readonly supportedLanguages: readonly string[];
  readonly currency: string;
}

export interface OrganizationBusinessProfile {
  readonly industry: string;
  readonly scope: BusinessScope;
  readonly slogan: string;
  readonly mission: string;
  readonly vision: string;
}

export interface OrganizationValue {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface OrganizationRegistry {
  readonly identity: OrganizationIdentity;
  readonly headquarters: OrganizationHeadquarters;
  readonly localization: OrganizationLocalization;
  readonly business: OrganizationBusinessProfile;
  readonly values: readonly OrganizationValue[];
}

////////////////////////////////////////////////////////////////////////////////
//
// ORGANIZATION IDENTITY
//
////////////////////////////////////////////////////////////////////////////////

export const organizationIdentity: OrganizationIdentity = Object.freeze({
  id: "smartverse-studio",

  slug: "smartverse-studio",

  legalName: "SmartVerse Studio",

  displayName: "SmartVerse Studio",

  shortName: "SmartVerse",

  foundedYear: 2025,

  category: "Software & AI Technology Company",

  stage: "Startup",

  status: "Active",

  visibility: "Public",
});

////////////////////////////////////////////////////////////////////////////////
//
// HEADQUARTERS
//
////////////////////////////////////////////////////////////////////////////////

export const organizationHeadquarters: OrganizationHeadquarters =
  Object.freeze({
    city: "Karachi",

    province: "Sindh",

    country: "Pakistan",

    timezone: "Asia/Karachi",
  });

////////////////////////////////////////////////////////////////////////////////
//
// LOCALIZATION
//
////////////////////////////////////////////////////////////////////////////////

export const organizationLocalization: OrganizationLocalization =
  Object.freeze({
    primaryLanguage: "English",

    supportedLanguages: Object.freeze([
      "English",
      "Urdu",
    ]),

    currency: "PKR",
  });

////////////////////////////////////////////////////////////////////////////////
//
// BUSINESS PROFILE
//
////////////////////////////////////////////////////////////////////////////////

export const organizationBusiness: OrganizationBusinessProfile =
  Object.freeze({
    industry:
      "Artificial Intelligence, Software Engineering and Digital Product Development",

    scope: "Global",

    slogan:
      "Building Smarter Digital Products for the Future",

    mission:
      "To design, build and scale enterprise-grade digital products that empower creators, professionals, businesses and organizations through modern software engineering, Artificial Intelligence and long-term innovation.",

    vision:
      "To establish SmartVerse Studio as a globally recognized software and AI technology company delivering trusted digital platforms, enterprise SaaS solutions and innovative technology products.",
  });

////////////////////////////////////////////////////////////////////////////////
//
// CORE VALUES
//
////////////////////////////////////////////////////////////////////////////////

export const organizationCoreValues: readonly OrganizationValue[] =
  Object.freeze([
    {
      id: "innovation",

      title: "Innovation",

      description:
        "Continuously creating modern software solutions using emerging technologies and Artificial Intelligence.",
    },

    {
      id: "quality",

      title: "Quality",

      description:
        "Building reliable, maintainable and production-ready digital products that follow enterprise engineering standards.",
    },

    {
      id: "transparency",

      title: "Transparency",

      description:
        "Maintaining honesty, openness and trust throughout product development and business operations.",
    },

    {
      id: "security",

      title: "Security",

      description:
        "Protecting user data through secure architecture, modern development practices and responsible technology.",
    },

    {
      id: "scalability",

      title: "Scalability",

      description:
        "Designing systems that can grow efficiently without compromising performance or maintainability.",
    },

    {
      id: "user-experience",

      title: "User Experience",

      description:
        "Delivering premium, accessible and intuitive digital experiences across every SmartVerse product.",
    },
  ] as const);

////////////////////////////////////////////////////////////////////////////////
//
// BUSINESS CAPABILITIES
//
////////////////////////////////////////////////////////////////////////////////

export const organizationCapabilities = Object.freeze([
  "Artificial Intelligence",
  "Software Engineering",
  "SaaS Development",
  "Web Applications",
  "Digital Publishing",
  "Travel Technology",
  "Healthcare Platforms",
  "Real Estate Platforms",
  "Local Service Marketplaces",
  "Enterprise UI/UX",
  "Cloud Infrastructure",
  "Automation",
] as const);

////////////////////////////////////////////////////////////////////////////////
//
// TARGET MARKETS
//
////////////////////////////////////////////////////////////////////////////////

export const organizationMarkets = Object.freeze([
  "Pakistan",
  "Middle East",
  "Asia",
  "Europe",
  "North America",
  "Global",
] as const);

////////////////////////////////////////////////////////////////////////////////
//
// BUSINESS MODEL
//
////////////////////////////////////////////////////////////////////////////////

export const organizationBusinessModel = Object.freeze({
  primary: "Software as a Service (SaaS)",

  secondary: Object.freeze([
    "Digital Products",
    "AI Solutions",
    "Affiliate Commerce",
    "Digital Publishing",
    "Technology Services",
  ]),

  delivery: "Online",

  audience: Object.freeze([
    "Individuals",
    "Professionals",
    "Businesses",
    "Startups",
    "Enterprises",
    "Creators",
    "Students",
  ]),
});

////////////////////////////////////////////////////////////////////////////////
//
// ENTERPRISE ORGANIZATION REGISTRY (SSOT)
//
////////////////////////////////////////////////////////////////////////////////

export const organizationRegistry: OrganizationRegistry =
  Object.freeze({
    identity: organizationIdentity,

    headquarters: organizationHeadquarters,

    localization: organizationLocalization,

    business: organizationBusiness,

    values: organizationCoreValues,
  });

////////////////////////////////////////////////////////////////////////////////
//
// HELPER EXPORTS
//
////////////////////////////////////////////////////////////////////////////////

export const organizationName =
  organizationIdentity.displayName;

export const organizationShortName =
  organizationIdentity.shortName;

export const organizationLegalName =
  organizationIdentity.legalName;

export const organizationSlug =
  organizationIdentity.slug;

export const organizationFoundedYear =
  organizationIdentity.foundedYear;

export const organizationIndustry =
  organizationBusiness.industry;

export const organizationMission =
  organizationBusiness.mission;

export const organizationVision =
  organizationBusiness.vision;

export const organizationSlogan =
  organizationBusiness.slogan;

export const organizationCountry =
  organizationHeadquarters.country;

export const organizationProvince =
  organizationHeadquarters.province;

export const organizationCity =
  organizationHeadquarters.city;

export const organizationTimezone =
  organizationHeadquarters.timezone;

export const organizationPrimaryLanguage =
  organizationLocalization.primaryLanguage;

export const organizationSupportedLanguages =
  organizationLocalization.supportedLanguages;

export const organizationCurrency =
  organizationLocalization.currency;

////////////////////////////////////////////////////////////////////////////////
//
// DEFAULT EXPORT
//
////////////////////////////////////////////////////////////////////////////////

export default organizationRegistry;

////////////////////////////////////////////////////////////////////////////////
//
// END OF FILE
//
////////////////////////////////////////////////////////////////////////////////