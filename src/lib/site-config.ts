/**
 * MIN MURASU — single source of truth for brand, contact, SEO and content data.
 *
 * Rules:
 *  - Write each fact ONCE here; components read it from here (never hard-code copy).
 *  - All existing keys from the previous version are kept, so current components keep working.
 *  - Items marked TODO need a real value before launch. Never add metrics, clients or
 *    testimonials here that are not verified (Zero Fabricated Proof Policy).
 */

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  title: string;
  /** Short label for chips, menus and footers. */
  shortTitle: string;
  shortDescription: string;
  /** One-line client outcome — use on cards and in meta descriptions. */
  outcome: string;
  /** Main search phrase for the service landing page. */
  primaryKeyword: string;
  icon: string;
};

export type Industry = {
  slug: string;
  title: string;
  /** Short name used in buttons, e.g. "View Real Estate Playbook". */
  shortName: string;
  summary: string;
  icon: string;
};

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

export const siteConfig = {
  name: "MIN MURASU",
  legalName: "MIN MURASU", // TODO: replace with registered entity name once incorporated
  tamilName: "மின் முரசு",
  nameMeaning: "The Digital Drum — announcing your brand to the world.",
  founder: "Karthikeyan T",
  /** false = founder name hidden from the footer and public WhatsApp openers. */
  showFounderPublicly: false,
  founderDetails: {
    name: "Karthikeyan T",
    role: "Founder | Digital Growth & AI Automation",
    linkedin: "", // TODO: founder's LinkedIn profile URL (adds trust + Person schema)
    /** Square photo in /public/images (e.g. "/images/founder.jpg"). Empty = initials badge. */
    photo: "", // TODO: add a real, friendly photo — people buy from people
    /** 1–2 factual sentences about background and experience. Empty = generic line. */
    bio: "", // TODO: e.g. years of experience, past work, certifications (Google Ads, Meta)
  },
  /**
   * Optional launch offer shown in the homepage proof section.
   * Switch on only once the partners have agreed the terms.
   */
  foundingClientOffer: {
    enabled: false,
    title: "Founding client programme",
    text: "We're taking on a small number of launch clients at special pricing, in exchange for permission to publish the results as a case study.",
  },
  tagline: "Turn Digital Attention Into Business Growth",
  positioning: "DIGITAL GROWTH. REAL BUSINESS OUTCOMES.",
  description:
    "We bring marketing, technology, and automation together to help businesses attract the right customers, convert more enquiries, and make better growth decisions.",
  /** ~150 characters — for meta description and social previews. */
  shortDescription:
    "Digital marketing, websites and AI automation in one growth system — so more of your online attention turns into real enquiries and sales.",
  url: "https://www.minmurasu.digital", // Canonical. Vercel preview domain must 301-redirect here.

  brand: {
    colors: {
      navy: "#0D2040", // primary / theme-color
      orange: "#F58220", // accent, CTAs
      blue: "#0082CA", // secondary accent (logo swoosh)
      white: "#FFFFFF",
    },
    logo: "/images/MIN_MURASU_logo_only_transparent.png",
    ogImage: "/images/og-image.jpg",
  },

  /** Primary calls to action — reuse everywhere so wording stays consistent. */
  cta: {
    primary: { label: "Book a Free Consultation", href: "/book" },
    secondary: { label: "Explore Our Services", href: "/#services" },
    audit: { label: "Get a Free Digital Presence Audit", href: "/free-audit" },
    seoAuditTool: {
      label: "Run Free SEO Audit Report",
      href: "https://open-seo-minmurasu.vercel.app",
    },
    calculator: { label: "Growth ROI Calculator", href: "/roi-calculator" },
    whatsapp: { label: "Chat on WhatsApp" }, // href: getWhatsAppUrl()
  },

  emails: {
    /** Public business email — shown on the site and used for lead notifications. */
    primary: "minmurasu.digital@gmail.com",
  },
  phones: {
    primary: "+91 9486772206", // kept for existing components
    secondary: "+91 9445277206",
    primaryRaw: "919486772206",
    secondaryRaw: "919445277206",
    /** Readable display format. */
    primaryDisplay: "+91 94867 72206",
    secondaryDisplay: "+91 94452 77206",
    /** E.164 format for tel: links and schema. */
    primaryE164: "+919486772206",
    secondaryE164: "+919445277206",
  },
  whatsapp: {
    number: "919486772206",
    defaultMessage:
      "Hi MIN MURASU team! 👋 I visited www.minmurasu.digital and want to grow my business enquiries with your Digital Marketing, Website & AI Automation solutions.\n\n• My Business / Industry: \n• Website (if any): \n• Main Goal: \n\nWhen is a good time for a quick chat?",
    /** Context-specific openers — tells you which page or button produced the lead. */
    messages: {
      consultation:
        "Hi MIN MURASU team! 👋 I'd like to book a free 30-minute growth consultation with your team.\n\n• My Business: \n• Website: \n• Preferred Day/Time: ",
      audit:
        "Hi MIN MURASU team! 👋 Please send me a Free 5-Point Digital Presence & SEO Audit for my business.\n\n• Business Name: \n• Website / Google Maps Link: \n• Biggest Priority: ",
      service: (serviceTitle: string) =>
        `Hi MIN MURASU team! 👋 I'm interested in *${serviceTitle}* for my business.\n\n• My Business: \n• Website: \n\nCan we discuss how this would work for us?`,
      industry: (industryName: string) =>
        `Hi MIN MURASU team! 👋 I run a *${industryName}* business and want to generate more qualified enquiries online. Can you share your playbook for our sector?`,
    },
  },
  businessHours: {
    days: "Monday – Saturday",
    hours: "9:30 AM – 6:30 PM IST", // TODO: confirm
    responseTime: "We reply to enquiries within one business day.",
  },

  locations: {
    headquarters: "Coimbatore, Tamil Nadu, India", // kept for existing components
    servedMarkets: ["Coimbatore", "Chennai", "Bengaluru", "Across India"], // kept for existing components
    /** Structured address — needed for Google Business Profile and LocalBusiness schema. */
    headquartersAddress: {
      label: "Coimbatore HQ",
      streetAddress: "Gandhipuram",
      city: "Coimbatore",
      region: "Tamil Nadu",
      postalCode: "641012",
      country: "India",
      countryCode: "IN",
      mapsUrl: "https://maps.google.com/?q=Coimbatore,+Tamil+Nadu,+India",
    },
    geo: {
      latitude: 11.0168,
      longitude: 76.9558,
    },
    primaryCities: ["Coimbatore", "Chennai", "Bengaluru"],
    coverage: {
      national: "Across India", // use this exact phrase site-wide (not "PAN-India")
      international: "Remote clients worldwide",
    },
    /** One line for hero, footer and meta — prevents wording drift. */
    coverageLine: "Coimbatore · Chennai · Bengaluru · Across India · Worldwide (remote)",
  },

  socials: {
    handle: "@minmurasu",
    // TODO: confirm each profile exists before launch; remove any that don't.
    linkedin: "https://www.linkedin.com/company/minmurasu",
    instagram: "https://www.instagram.com/minmurasu",
    youtube: "https://www.youtube.com/@minmurasu",
    facebook: "",
  },

  seo: {
    // Homepage title: lead with the local commercial query we can realistically win.
    defaultTitle: "Digital Marketing Agency in Coimbatore | SEO, Ads & AI | MIN MURASU",
    titleTemplate: "%s | MIN MURASU",
    locale: "en_IN",
    // Local, high-intent terms first; differentiators (GEO, WhatsApp/AI automation) next.
    keywords: [
      "digital marketing agency in Coimbatore",
      "SEO company in Coimbatore",
      "Google Ads agency Coimbatore",
      "social media marketing agency Coimbatore",
      "website development company Coimbatore",
      "digital marketing agency Tamil Nadu",
      "Generative Engine Optimisation services India",
      "AI search optimization",
      "WhatsApp business automation",
      "AI automation agency Coimbatore",
      "lead generation agency Coimbatore",
      "digital marketing agency Chennai",
    ],
    twitterHandle: "@minmurasu",
  },

  /** IDs come from environment variables — never hard-code them. */
  analytics: {
    gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? process.env.NEXT_PUBLIC_GA_ID ?? "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
    clarityId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Our Approach", href: "/approach" },
    { label: "Pricing", href: "/pricing" },
    { label: "Work", href: "/work" },
    { label: "Insights", href: "/insights" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footerLinks: [
    { label: "Book Consultation", href: "/book" },
    { label: "Growth ROI Calculator", href: "/roi-calculator" },
    { label: "Pricing & Models", href: "/pricing" },
    { label: "Free Digital Audit", href: "/free-audit" },
    { label: "About Us", href: "/about" },
    { label: "Brand Assets", href: "/brand" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Cancellation & Refund Policy", href: "/refund-policy" },
  ],

  services: [
    {
      slug: "digital-strategy",
      title: "Digital Strategy & Consulting",
      shortTitle: "Strategy",
      shortDescription:
        "Audience research, positioning, channel planning, campaign roadmaps and clear growth priorities.",
      outcome: "Know exactly where to spend your marketing budget, and why.",
      primaryKeyword: "digital marketing consultant",
      icon: "Compass",
    },
    {
      slug: "seo-local-seo",
      title: "Search Engine Optimisation (SEO)",
      shortTitle: "SEO",
      shortDescription:
        "Technical SEO, on-page optimisation, local SEO for Coimbatore and Chennai, keyword research and AI search visibility.",
      outcome: "Get found by customers already searching for what you offer.",
      primaryKeyword: "SEO services Coimbatore",
      icon: "Search",
    },
    {
      slug: "generative-engine-optimisation",
      title: "Generative Engine Optimisation (GEO)",
      shortTitle: "GEO",
      shortDescription:
        "AI search visibility audits, answer-ready content, schema markup and citations across ChatGPT, Gemini and Perplexity.",
      outcome: "Be the business AI assistants recommend.",
      primaryKeyword: "generative engine optimisation",
      icon: "Bot",
    },
    {
      slug: "social-media-content",
      title: "Social Media & Content Marketing",
      shortTitle: "Social & Content",
      shortDescription:
        "Content strategy, monthly calendars, creative direction and short-form video built for consistent publishing.",
      outcome: "Stay visible and trusted with content your audience actually watches.",
      primaryKeyword: "social media marketing agency",
      icon: "Share2",
    },
    {
      slug: "google-meta-ads",
      title: "Google Ads, Meta Ads & Lead Generation Services",
      shortTitle: "Lead Generation & Ads",
      shortDescription:
        "High-intent B2B lead generation services, audience targeting, conversion tracking, spend optimisation and clear ROI reporting.",
      outcome: "Spend on ads that bring qualified enquiries — and see the verified numbers to prove it.",
      primaryKeyword: "lead generation services",
      icon: "TrendingUp",
    },
    {
      slug: "website-landing-pages",
      title: "Websites, Landing Pages & Conversion Rate Optimization (CRO)",
      shortTitle: "Web & CRO",
      shortDescription:
        "Fast, responsive business websites, landing pages, and conversion rate optimization (CRO) engineered with friction-free lead capture.",
      outcome: "Turn website traffic into high-converting sales enquiries instead of bounces.",
      primaryKeyword: "conversion rate optimization",
      icon: "Code2",
    },
    {
      slug: "ai-business-automation",
      title: "AI & Business Automation",
      shortTitle: "AI Automation",
      shortDescription:
        "Website chat assistants, lead qualification, WhatsApp workflows, CRM automation and instant alerts.",
      outcome: "Answer every enquiry instantly and never lose a lead to slow follow-up.",
      primaryKeyword: "WhatsApp business automation",
      icon: "Cpu",
    },
  ] as Service[],

  industries: [
    {
      slug: "healthcare-clinics",
      title: "Healthcare Providers & Clinics",
      shortName: "Healthcare",
      summary:
        "Appointment enquiry systems, local healthcare search visibility and patient-friendly automated reminders.",
      icon: "Stethoscope",
    },
    {
      slug: "real-estate",
      title: "Real Estate & Property Developers",
      shortName: "Real Estate", // fixes "View Real Playbook" if the button used title.split(" ")[0]
      summary:
        "High-intent lead generation, project landing pages and instant WhatsApp enquiry qualification.",
      icon: "Building2",
    },
    {
      slug: "manufacturing-industrial",
      title: "Manufacturing & Industrial SMEs",
      shortName: "Manufacturing",
      summary:
        "B2B catalogue websites, search visibility for industrial products and RFQ pipeline automation.",
      icon: "Factory",
    },
    {
      slug: "education-training",
      title: "Education & Training Businesses",
      shortName: "Education",
      summary:
        "Course enquiry funnels, student enrolment automation and targeted paid campaigns.",
      icon: "GraduationCap",
    },
    {
      slug: "retail-services",
      // One name everywhere: the homepage section must also read from this field.
      title: "Retail & Local Services",
      shortName: "Retail",
      summary:
        "Stronger local search visibility, review management and automated customer booking flows.",
      icon: "Store",
    },
  ] as Industry[],
};

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function getWhatsAppUrl(customMessage?: string) {
  const msg = encodeURIComponent(customMessage || siteConfig.whatsapp.defaultMessage);
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${msg}`;
}

export function getTelUrl(which: "primary" | "secondary" = "primary") {
  return `tel:${which === "primary" ? siteConfig.phones.primaryE164 : siteConfig.phones.secondaryE164}`;
}

export function getMailtoUrl(subject?: string) {
  const q = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${siteConfig.emails.primary}${q}`;
}

/** Button label for industry cards, e.g. "View Real Estate Playbook". */
export function getPlaybookLabel(industry: Industry) {
  return `View ${industry.shortName} Playbook`;
}

/** Absolute URL for a path on the canonical domain (for canonical, OG and sitemap). */
export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

/** Social profile URLs that are filled in — for footer icons and schema sameAs. */
export function getSocialLinks() {
  return [
    siteConfig.socials.linkedin,
    siteConfig.socials.instagram,
    siteConfig.socials.youtube,
    siteConfig.socials.facebook,
  ].filter(Boolean);
}

/**
 * Organization JSON-LD.
 * Standard entity definition for Google Knowledge Graph and search engines.
 */
export function getOrganizationSchema() {
  const a = siteConfig.locations.headquartersAddress;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.tamilName,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.brand.logo),
    image: absoluteUrl(siteConfig.brand.ogImage),
    email: siteConfig.emails.primary,
    telephone: siteConfig.phones.primaryE164,
    founder: {
      "@type": "Person",
      name: siteConfig.founderDetails.name,
      jobTitle: siteConfig.founderDetails.role,
      url: absoluteUrl("/about"),
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: a.streetAddress,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    areaServed: [
      ...siteConfig.locations.primaryCities.map((name) => ({ "@type": "City", name })),
      { "@type": "Country", name: "India" },
    ],
    sameAs: getSocialLinks(),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: absoluteUrl("/contact"),
      areaServed: "IN",
      availableLanguage: ["English", "Tamil"],
    },
  };
}

/**
 * LocalBusiness + ProfessionalService JSON-LD.
 * Required for Google LocalBusiness rich results, Google Maps local entity resolution,
 * and local search ranking across Coimbatore, Chennai, and South India.
 */
export function getLocalBusinessSchema() {
  const a = siteConfig.locations.headquartersAddress;
  const geo = siteConfig.locations.geo;
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    alternateName: siteConfig.tamilName,
    legalName: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.brand.logo),
    image: [
      absoluteUrl(siteConfig.brand.ogImage),
      absoluteUrl(siteConfig.brand.logo),
    ],
    email: siteConfig.emails.primary,
    telephone: siteConfig.phones.primaryE164,
    priceRange: "₹₹",
    currenciesAccepted: "INR, USD",
    paymentAccepted: "Cash, Credit Card, Bank Transfer, UPI",
    founder: {
      "@type": "Person",
      name: siteConfig.founderDetails.name,
      jobTitle: siteConfig.founderDetails.role,
      url: absoluteUrl("/about"),
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: a.streetAddress,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:30",
        closes: "18:30",
      },
    ],
    hasMap: a.mapsUrl,
    areaServed: [
      ...siteConfig.locations.primaryCities.map((name) => ({ "@type": "City", name })),
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: getSocialLinks(),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: siteConfig.phones.primaryE164,
      email: siteConfig.emails.primary,
      url: absoluteUrl("/contact"),
      areaServed: "IN",
      availableLanguage: ["English", "Tamil"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Growth & Automation Services",
      itemListElement: siteConfig.services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.shortDescription,
          url: absoluteUrl(`/services/${s.slug}`),
        },
      })),
    },
  };
}

/** FAQPage JSON-LD — pass the same Q&A array the FAQ component renders. */
export function getFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
