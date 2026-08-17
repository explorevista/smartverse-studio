/**
 * SmartVerse Studio
 * Central External Link Registry
 *
 * SOURCE RULE:
 * - Only URLs confirmed in the supplied/source scrape data are included.
 * - No guessed domains.
 * - No dummy URLs.
 * - No placeholder URLs.
 * - Failed/obsolete URLs are not exposed as live CTAs.
 * - Projects without a confirmed URL remain explicitly pending.
 */

export type LinkStatus =
  | "live"
  | "planning"
  | "pending"
  | "legacy-excluded";

export type ExternalLink = {
  name: string;
  url: string | null;
  status: LinkStatus;
  ctaLabel?: string;
  seoLabel?: string;
};

/* =========================================================
   SMARTVERSE STUDIO — MASTER LINKS
   ========================================================= */

export const links = {
  headquarters: {
    name: "Smart Verse Studio",

    /*
     * The previously supplied Lovable replica URL is intentionally
     * NOT exposed as a live website because it was identified as
     * a failed replica.
     */
    website: {
      name: "Smart Verse Studio",
      url: null,
      status: "legacy-excluded" as const,
      ctaLabel: "Explore Smart Verse Studio",
      seoLabel: "Smart Verse Studio — Digital Product Ecosystem",
    },

    founder: {
      name: "Muhammad Ali",
      role: "Founder & CEO",
    },
  },

  /* =======================================================
     ECOSYSTEM PROJECTS
     ======================================================= */

  projects: {
    smartRentUniverse: {
      name: "Smart Rent Universe",
      status: "live" as const,

      github: {
        name: "Smart Rent Universe — GitHub",
        url: "https://explorevista.github.io/smart-rent-universe/",
        status: "live" as const,
        ctaLabel: "Explore Smart Rent Universe",
        seoLabel: "Smart Rent Universe — Rental Marketplace",
      },

      replit: {
        name: "Smart Rent Universe — Replit",
        url: "https://smart-rent-universe.replit.app",
        status: "live" as const,
        ctaLabel: "Open Smart Rent Universe",
        seoLabel: "Smart Rent Universe Web App",
      },
    },

    smartToolsUniverse: {
      name: "Smart Tools Universe",
      status: "live" as const,

      website: {
        name: "Smart Tools Universe",
        url: "https://smart-tools-universe-pro.netlify.app/",
        status: "live" as const,
        ctaLabel: "Explore Smart Tools Universe",
        seoLabel: "Smart Tools Universe — AI Tools",
      },

      email: "smarttoolsuniverse2026@gmail.com",
    },

    digitalReadsStudio: {
      name: "Digital Reads Studio",
      status: "live" as const,

      website: {
        name: "Digital Reads Studio",
        url: "https://digitalreadsstudio.lovable.app/",
        status: "live" as const,
        ctaLabel: "Explore Digital Reads Studio",
        seoLabel: "Digital Reads Studio — Digital Publishing",
      },

      email: "digitalreadsstudio5@gmail.com",

      products: {
        wingsOfResilience: {
          name: "Wings of Resilience",
          gumroad: {
            name: "Wings of Resilience — Gumroad",
            url: "https://creativepixels2025.gumroad.com/l/iladdm",
            status: "live" as const,
            ctaLabel: "Read Wings of Resilience",
            seoLabel: "Wings of Resilience — Digital Book",
          },
        },
      },
    },

    exploreVista: {
      name: "ExploreVista",
      status: "live" as const,

      website: {
        name: "ExploreVista",
        url: "https://sites.google.com/view/explorevista-2025/home",
        status: "live" as const,
        ctaLabel: "ExploreVista Travel Inspiration",
        seoLabel: "ExploreVista — Travel Inspiration",
      },

      social: {
        instagram: {
          name: "ExploreVista Instagram",
          url: "https://www.instagram.com/explorevista2025",
          status: "live" as const,
          ctaLabel: "Follow ExploreVista",
        },

        facebook: {
          name: "Travel Tourism Page",
          url: "https://www.facebook.com/share/1aQ3bjzXhG/",
          status: "live" as const,
          ctaLabel: "Visit Travel Tourism Page",
        },
      },
    },

    travelScope360: {
      name: "TravelScope360",
      status: "live" as const,

      website: {
        name: "TravelScope360 — Current Working Website",
        url: "https://leafy-creponne-841496.netlify.app/",
        status: "live" as const,
        ctaLabel: "Explore TravelScope360",
        seoLabel: "TravelScope360 — AI-Powered Travel Planning",
      },

      brandedDomain: {
        name: "TravelScope360 — Branded Domain",
        url: null,
        status: "pending" as const,
        ctaLabel: "TravelScope360",
        seoLabel: "TravelScope360 Official Website",
      },
    },

    greenCareDigitalHospital: {
      name: "GreenCare Digital Hospital Pakistan",
      status: "live" as const,

      website: {
        name: "GreenCare Digital Hospital Pakistan",
        url: "https://explorevista.github.io/greencare-digital-hospitalGreenCare-Digital-Hospital-Pakistan/",
        status: "live" as const,
        ctaLabel: "Visit GreenCare Digital Hospital",
        seoLabel: "GreenCare Digital Hospital Pakistan",
      },
    },

    karigarHubPakistan: {
      name: "KarigarHub Pakistan",
      status: "live" as const,

      website: {
        name: "KarigarHub Pakistan",
        url: "https://explorevista.github.io/karegarhub-pakistan/",
        status: "live" as const,
        ctaLabel: "Explore KarigarHub Pakistan",
        seoLabel: "KarigarHub Pakistan — Local Services",
      },
    },

    profitPulse: {
      name: "Profit Pulse",
      status: "planning" as const,

      website: {
        name: "Profit Pulse",
        url: null,
        status: "planning" as const,
        ctaLabel: "Coming Soon",
        seoLabel: "Profit Pulse — Affiliate Commerce Platform",
      },
    },
  },

  /* =======================================================
     SOCIAL MEDIA
     ======================================================= */

  social: {
    facebook: {
      name: "Facebook Profile",
      url: "https://www.facebook.com/share/1HtgWdb4eR/",
      status: "live" as const,
      ctaLabel: "Connect on Facebook",
    },

    travelFacebook: {
      name: "Travel Tourism Page",
      url: "https://www.facebook.com/share/1aQ3bjzXhG/",
      status: "live" as const,
      ctaLabel: "Follow Travel Tourism",
    },

    prosperityHub: {
      name: "Prosperity Hub",
      url: "https://www.facebook.com/share/1CAX3kBsUk/",
      status: "live" as const,
      ctaLabel: "Visit Prosperity Hub",
    },

    greenControlCenter: {
      name: "Green Control Center",
      url: "https://www.facebook.com/share/1CE7nLSxZy/",
      status: "live" as const,
      ctaLabel: "Visit Green Control Center",
    },

    instagramExploreVista: {
      name: "Instagram — ExploreVista",
      url: "https://www.instagram.com/explorevista2025",
      status: "live" as const,
      ctaLabel: "Follow ExploreVista",
    },

    instagramInspiredReadsHub: {
      name: "Instagram — Inspired Reads Hub",
      url: "https://www.instagram.com/inspirereadshub2025",
      status: "live" as const,
      ctaLabel: "Follow Inspired Reads Hub",
    },

    telegram: {
      name: "AI Earn Verse Telegram",
      url: "https://t.me/Aiearnverse",
      status: "live" as const,
      ctaLabel: "Join Telegram",
    },

    linkedin: {
      name: "Muhammad Ali — LinkedIn",
      url: "https://www.linkedin.com/in/muhammad-ali-kn-22505a28a",
      status: "live" as const,
      ctaLabel: "Connect on LinkedIn",
    },

    yoFan: {
      name: "SmartWorks — Yo.Fan",
      url: "https://yo.fan/smartworks",
      status: "live" as const,
      ctaLabel: "Visit SmartWorks",
    },
  },

  /* =======================================================
     FOUNDER CONTACT
     ======================================================= */

  contact: {
    founder: {
      name: "Muhammad Ali",
      role: "Founder & CEO",
      company: "Smart Verse Studio",
    },

    whatsappPhone: "03441695860",
    messengerPhone: "03272358384",
    email: "support@smartrentuniverse.com",
  },

  /* =======================================================
     ANALYTICS / MONETIZATION / SEARCH
     ======================================================= */

  analytics: {
    ga4: {
      measurementId: "G-XFYP9S89XR",
    },

    adsense: {
      publisherId: "ca-pub-7495097418204600",
    },

    searchConsole: {
      verificationToken: "-RLGta2YHyblTY3SKORbDxIig2jg7TR1ZlQib9Hx28w",
    },
  },

  /* =======================================================
     AFFILIATE / PARTNER NETWORK
     ======================================================= */

  affiliatePartners: {
    travelScope360: {
      tripCom: {
        name: "Trip.com",
        url: null,
        status: "pending" as const,
      },

      viator: {
        name: "Viator",
        url: null,
        status: "pending" as const,
      },
    },

    profitPulse: {
      digistore24: {
        name: "Digistore24",
        url: null,
        status: "pending" as const,
      },

      impact: {
        name: "Impact",
        url: null,
        status: "pending" as const,
      },

      partnerStack: {
        name: "PartnerStack",
        url: null,
        status: "pending" as const,
      },

      cjAffiliate: {
        name: "CJ Affiliate",
        url: null,
        status: "pending" as const,
      },

      amazonAssociates: {
        name: "Amazon Associates",
        url: null,
        status: "pending" as const,
      },

      aliExpress: {
        name: "AliExpress",
        url: null,
        status: "pending" as const,
      },
    },
  },

  /* =======================================================
     MISSING / PENDING SOURCES
     ======================================================= */

  pending: {
    tokyoBooking: {
      name: "Tokyo Booking",
      url: null,
      status: "pending" as const,
      ctaLabel: "Tokyo Booking — Coming Soon",
      seoLabel: "Tokyo Booking",
    },

    smartVerseStore: {
      name: "Smart Verse Store",
      url: null,
      status: "pending" as const,
      ctaLabel: "Smart Verse Store",
    },
  },
} as const;

export type SmartVerseLinks = typeof links;
