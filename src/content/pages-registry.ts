export interface PageRegistryEntry {
  index: number;
  slug: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  group:
  | "Executive Profile"
  | "Scavex Association"
  | "Leadership & Perspectives"
  | "Scavex Organisation"
  | "Media & Contact";
  shortLabel: string;
  keywords: string[];
  isArticle?: boolean;
  isProfilePage?: boolean;
  relatedSlugs: string[];
}

export const PAGES_REGISTRY: PageRegistryEntry[] = [
  {
    index: 1,
    slug: "/",
    seoTitle: "P. SenthilBalaji (SenthilBalaji P) | Scavex & Josiyar.in",
    metaDescription:
      "P. SenthilBalaji (SenthilBalaji P): Founder & MD of Scavex Ventures, Naval Architect (IIT Madras) & Principal Astrologer at josiyar.in (Udumalpet, TN).",
    h1: "P. SenthilBalaji (SenthilBalaji P)",
    eyebrow: "Founder & MD, Scavex Ventures · Naval Architect · Principal Astrologer",
    group: "Executive Profile",
    shortLabel: "Official Homepage",
    keywords: [
      "P. SenthilBalaji",
      "SenthilBalaji Palanisamy",
      "SenthilBalaji P",
      "P Senthil Balaji",
      "Senthil Balaji P",
      "Scavex Ventures Founder",
      "Naval Architect IIT Madras",
      "josiyar.in Principal Astrologer",
      "RV Sindhu Sadhana",
    ],
    isProfilePage: true,
    relatedSlugs: ["/about-senthilbalaji", "/scavex-founder", "/scavex-ceo", "/about-scavex"],
  },
  {
    index: 2,
    slug: "/about-senthilbalaji",
    seoTitle: "About Senthilbalaji P. | Executive Profile",
    metaDescription:
      "Detailed neutral executive biography of Senthilbalaji P. (Mr. P. SenthilBalaji): Mechanical Engineering, Naval Architecture, Vik-Sandvik ship design, RV Sindhu Sadhana supervision, and Scavex leadership.",
    h1: "About Senthilbalaji P.",
    eyebrow: "02 · Executive Profile",
    group: "Executive Profile",
    shortLabel: "About Senthilbalaji P.",
    keywords: ["About Senthilbalaji P.", "Senthilbalaji Executive Profile", "Senthilbalaji Scavex"],
    isProfilePage: true,
    relatedSlugs: ["/senthilbalaji-profile", "/founder-and-ceo", "/leadership-philosophy", "/scavex-founder"],
  },
  {
    index: 3,
    slug: "/scavex-founder",
    seoTitle: "Senthilbalaji P. – Founder of Scavex",
    metaDescription:
      "Official founder profile of Senthilbalaji P., who established Scavex Ventures India Private Limited on December 16, 2020. Founding thesis, documented chronology, and organisational vision.",
    h1: "Founder of Scavex",
    eyebrow: "03 · Founding Identity",
    group: "Scavex Association",
    shortLabel: "Scavex Founder",
    keywords: ["Scavex Founder", "Founder of Scavex", "Scavex Company Founder", "Senthilbalaji P."],
    isProfilePage: true,
    relatedSlugs: ["/story-behind-scavex", "/scavex-ceo", "/about-scavex", "/scavex-company-association"],
  },
  {
    index: 4,
    slug: "/scavex-ceo",
    seoTitle: "Senthilbalaji P. – CEO of Scavex",
    metaDescription:
      "Corporate executive leadership profile of Senthilbalaji P. as Chief Executive Officer and Managing Director of Scavex Ventures India Private Limited.",
    h1: "Chief Executive Officer of Scavex",
    eyebrow: "04 · Executive Leadership",
    group: "Scavex Association",
    shortLabel: "Scavex CEO",
    keywords: ["Scavex CEO", "CEO of Scavex", "Scavex Managing Director", "Senthilbalaji P."],
    isProfilePage: true,
    relatedSlugs: ["/founder-and-ceo", "/corporate-leadership", "/scavex-founder", "/scavex-business-activities"],
  },
  {
    index: 5,
    slug: "/scavex-owner",
    seoTitle: "Scavex Owner – Senthilbalaji P.",
    metaDescription:
      "Clarifying Scavex ownership and leadership identity: verified Founder and Managing Director (CEO) status of Senthilbalaji P. at Scavex Ventures India Private Limited (CIN U24290TZ2020PTC035201).",
    h1: "Scavex Ownership & Leadership Identity",
    eyebrow: "05 · Corporate Clarification",
    group: "Scavex Association",
    shortLabel: "Scavex Owner",
    keywords: ["Scavex Owner", "Owner of Scavex", "Scavex Leadership", "Senthilbalaji P."],
    relatedSlugs: ["/scavex-company-association", "/scavex-founder", "/scavex-ceo", "/about-scavex"],
  },
  {
    index: 6,
    slug: "/founder-and-ceo",
    seoTitle: "Founder and CEO – Senthilbalaji P.",
    metaDescription:
      "Consolidated Founder and CEO dossier of Senthilbalaji P., uniting institutional creation with chief executive stewardship at Scavex Ventures.",
    h1: "Founder and Chief Executive Officer",
    eyebrow: "06 · Dual Executive Mandate",
    group: "Executive Profile",
    shortLabel: "Founder and CEO Profile",
    keywords: ["Scavex Founder and CEO", "Founder and CEO Senthilbalaji P.", "Senthilbalaji Business Profile"],
    isProfilePage: true,
    relatedSlugs: ["/scavex-founder", "/scavex-ceo", "/about-senthilbalaji", "/senthilbalaji-profile"],
  },
  {
    index: 7,
    slug: "/about-scavex",
    seoTitle: "About Scavex | Organisation and Business Overview",
    metaDescription:
      "Institutional overview of Scavex Ventures India Private Limited from Founder Senthilbalaji P.: corporate mission, 26 divisions, 11 governance pillars, and official links.",
    h1: "Scavex Ventures India Private Limited",
    eyebrow: "07 · Institutional Overview",
    group: "Scavex Organisation",
    shortLabel: "About Scavex",
    keywords: ["About Scavex", "Scavex Ventures India Private Limited", "Scavex Leadership"],
    relatedSlugs: ["/scavex-business-activities", "/scavex-development", "/story-behind-scavex", "/scavex-company-association"],
  },
  {
    index: 8,
    slug: "/story-behind-scavex",
    seoTitle: "The Story Behind Scavex | Founder Perspective",
    metaDescription:
      "Documented chronicle behind Scavex Ventures: from Mechanical Engineering, Vik-Sandvik ship design, and RV Sindhu Sadhana to CRM Business Solution (2017) and Scavex (2020).",
    h1: "The Story Behind Scavex",
    eyebrow: "08 · Documented Chronicle",
    group: "Scavex Association",
    shortLabel: "The Story Behind Scavex",
    keywords: ["Story Behind Scavex", "Senthilbalaji Scavex", "RV Sindhu Sadhana", "CRM Business Solution"],
    isArticle: true,
    relatedSlugs: ["/scavex-founder", "/about-scavex", "/entrepreneur-profile", "/senthilbalaji-profile"],
  },
  {
    index: 9,
    slug: "/leadership-philosophy",
    seoTitle: "Leadership Philosophy | Senthilbalaji P.",
    metaDescription:
      "Executive thought-leadership essay from Senthilbalaji P. on engineering rigour, institutional accountability, calm decision-making, and ethical governance.",
    h1: "Leadership Philosophy",
    eyebrow: "09 · Executive Thought Leadership",
    group: "Leadership & Perspectives",
    shortLabel: "Leadership Philosophy",
    keywords: ["Senthilbalaji Leadership", "Leadership Philosophy Senthilbalaji P.", "Scavex Leadership"],
    isArticle: true,
    relatedSlugs: ["/corporate-leadership", "/professional-principles", "/business-vision", "/scavex-ceo"],
  },
  {
    index: 10,
    slug: "/business-vision",
    seoTitle: "Business Vision and Strategy | Senthilbalaji P.",
    metaDescription:
      "Strategic outlook of Senthilbalaji P. on multi-sector resilience, enterprise development, and long-term planning distinct from formal corporate disclosures.",
    h1: "Business Vision and Strategy",
    eyebrow: "10 · Strategic Horizon",
    group: "Leadership & Perspectives",
    shortLabel: "Business Vision and Strategy",
    keywords: ["Senthilbalaji Business Vision", "Scavex Strategy", "Enterprise Development"],
    isArticle: true,
    relatedSlugs: ["/innovation-enterprise", "/scavex-development", "/leadership-philosophy", "/about-scavex"],
  },
  {
    index: 11,
    slug: "/entrepreneur-profile",
    seoTitle: "Entrepreneurial Profile | Senthilbalaji P.",
    metaDescription:
      "Entrepreneurial biography of Senthilbalaji P. documenting his verified venture path from CRM Business Solution & Traders (2017) to Scavex Ventures (2020).",
    h1: "Entrepreneurial Profile",
    eyebrow: "11 · Venture Record",
    group: "Executive Profile",
    shortLabel: "Entrepreneurial Profile",
    keywords: ["Senthilbalaji Entrepreneur", "Senthilbalaji Business Profile", "Scavex Founder"],
    isProfilePage: true,
    relatedSlugs: ["/about-senthilbalaji", "/story-behind-scavex", "/scavex-founder", "/innovation-enterprise"],
  },
  {
    index: 12,
    slug: "/corporate-leadership",
    seoTitle: "Corporate Leadership | Senthilbalaji P.",
    metaDescription:
      "Boardroom perspective on institutional oversight, statutory compliance, and Memorandum of Association capability pillars at Scavex Ventures.",
    h1: "Corporate Leadership and Oversight",
    eyebrow: "12 · Board & MOA Governance",
    group: "Leadership & Perspectives",
    shortLabel: "Corporate Leadership",
    keywords: ["Corporate Leadership Senthilbalaji", "Scavex Governance", "Scavex Leadership"],
    relatedSlugs: ["/scavex-ceo", "/scavex-owner", "/scavex-development", "/professional-principles"],
  },
  {
    index: 13,
    slug: "/scavex-business-activities",
    seoTitle: "Scavex Business Activities | Founder Overview",
    metaDescription:
      "Structured founder overview of Scavex Ventures India Private Limited's 26 verified commercial divisions across advisory, engineering, media, trade, and technology.",
    h1: "Scavex Business Activities",
    eyebrow: "13 · 26 Commercial Divisions",
    group: "Scavex Organisation",
    shortLabel: "Scavex Business Activities",
    keywords: ["Scavex Business Activities", "Scavex 26 Divisions", "Senthilbalaji Scavex"],
    relatedSlugs: ["/about-scavex", "/scavex-development", "/innovation-enterprise", "/scavex-company-association"],
  },
  {
    index: 14,
    slug: "/innovation-enterprise",
    seoTitle: "Innovation and Enterprise Development | Senthilbalaji P.",
    metaDescription:
      "Founder perspective on systems engineering, digital transformation via Josiyar.in, and practical enterprise modernisation without unverified invention claims.",
    h1: "Innovation and Enterprise Development",
    eyebrow: "14 · Systems Architecture",
    group: "Leadership & Perspectives",
    shortLabel: "Innovation & Enterprise",
    keywords: ["Innovation Enterprise Senthilbalaji", "Josiyar.in Platform", "Enterprise Development"],
    isArticle: true,
    relatedSlugs: ["/business-vision", "/scavex-business-activities", "/scavex-development", "/entrepreneur-profile"],
  },
  {
    index: 15,
    slug: "/professional-principles",
    seoTitle: "Professional Principles and Values | Senthilbalaji P.",
    metaDescription:
      "Ethical charter and professional standards upheld by Senthilbalaji P.: integrity, statutory accountability, professionalism, and long-term stewardship.",
    h1: "Professional Principles and Values",
    eyebrow: "15 · Ethical Charter",
    group: "Leadership & Perspectives",
    shortLabel: "Professional Principles",
    keywords: ["Senthilbalaji Principles", "Executive Ethics", "Business Ethics Scavex"],
    relatedSlugs: ["/leadership-philosophy", "/corporate-leadership", "/scavex-owner", "/about-senthilbalaji"],
  },
  {
    index: 16,
    slug: "/scavex-development",
    seoTitle: "Scavex Organisational Development | Founder Perspective",
    metaDescription:
      "Founder perspective on organisational architecture, divisional separation, and statutory process governance inside Scavex Ventures India Private Limited.",
    h1: "Scavex Organisational Development",
    eyebrow: "16 · Institutional Architecture",
    group: "Scavex Organisation",
    shortLabel: "Scavex Organisational Dev.",
    keywords: ["Scavex Organisational Development", "Company Building Senthilbalaji"],
    relatedSlugs: ["/about-scavex", "/scavex-business-activities", "/corporate-leadership", "/business-vision"],
  },
  {
    index: 17,
    slug: "/scavex-company-association",
    seoTitle: "Senthilbalaji P. and Scavex | Official Company Association",
    metaDescription:
      "Verified entity reference connecting Senthilbalaji P. to Scavex Ventures India Private Limited (CIN U24290TZ2020PTC035201), scavex.in, and josiyar.in.",
    h1: "Official Company Association",
    eyebrow: "17 · Verified Entity Registry",
    group: "Scavex Association",
    shortLabel: "Official Company Association",
    keywords: ["Senthilbalaji Scavex Association", "Scavex Official Website", "CIN U24290TZ2020PTC035201"],
    relatedSlugs: ["/scavex-owner", "/scavex-founder", "/about-scavex", "/contact-senthilbalaji"],
  },
  {
    index: 18,
    slug: "/media-profile",
    seoTitle: "Media and Public Profile | Senthilbalaji P.",
    metaDescription:
      "Official press reference and executive image gallery for Senthilbalaji P.: approved 50-word and 120-word biographies, official portrait, and media enquiries.",
    h1: "Media and Public Profile",
    eyebrow: "18 · Executive Press Kit",
    group: "Media & Contact",
    shortLabel: "Media and Public Profile",
    keywords: ["Senthilbalaji P. Media", "Scavex Founder Biography", "Senthilbalaji Press Kit"],
    relatedSlugs: ["/contact-senthilbalaji", "/senthilbalaji-profile", "/about-senthilbalaji", "/scavex-company-association"],
  },
  {
    index: 19,
    slug: "/contact-senthilbalaji",
    seoTitle: "Contact Senthilbalaji P. | Professional Enquiries",
    metaDescription:
      "Official channel for business, institutional, corporate collaboration, and media enquiries directed to Senthilbalaji P. and Scavex Ventures.",
    h1: "Professional Contact",
    eyebrow: "19 · Executive Correspondence",
    group: "Media & Contact",
    shortLabel: "Professional Contact",
    keywords: ["Contact Senthilbalaji P.", "Scavex Corporate Contact", "Senthilbalaji Business Enquiries"],
    relatedSlugs: ["/media-profile", "/scavex-company-association", "/about-scavex", "/"],
  },
  {
    index: 20,
    slug: "/senthilbalaji-profile",
    seoTitle: "Senthilbalaji P. | Founder, CEO and Professional Profile",
    metaDescription:
      "Comprehensive 9-chapter executive biography monograph and chronological career ledger of Senthilbalaji P., Founder & CEO of Scavex.",
    h1: "Comprehensive Founder Biography",
    eyebrow: "20 · Curated Monograph",
    group: "Executive Profile",
    shortLabel: "Comprehensive Founder Biography",
    keywords: ["Senthilbalaji P. Profile", "Senthilbalaji Founder Profile", "Scavex Founder and CEO"],
    isProfilePage: true,
    relatedSlugs: ["/about-senthilbalaji", "/founder-and-ceo", "/gallery", "/media-profile"],
  },
  {
    index: 21,
    slug: "/gallery",
    seoTitle: "Executive Photo Gallery | Senthilbalaji P.",
    metaDescription:
      "Verified executive portraits of Senthilbalaji P., official Scavex and Josiyar.in corporate identity assets, and documentary domain imagery.",
    h1: "Executive Gallery",
    eyebrow: "Gallery · Official Portraits & Identity",
    group: "Media & Contact",
    shortLabel: "Executive Gallery",
    keywords: ["Senthilbalaji P. Photos", "Senthilbalaji Executive Portrait", "Scavex Founder Gallery"],
    isProfilePage: true,
    relatedSlugs: ["/media-profile", "/about-senthilbalaji", "/scavex-founder", "/contact-senthilbalaji"],
  },
];

export function getPageEntry(slug: string): PageRegistryEntry {
  const found = PAGES_REGISTRY.find((p) => p.slug === slug);
  if (!found) {
    throw new Error(`Page registry entry not found for slug: ${slug}`);
  }
  return found;
}

export function getRelatedPages(slug: string): PageRegistryEntry[] {
  const entry = getPageEntry(slug);
  return entry.relatedSlugs
    .map((s) => PAGES_REGISTRY.find((p) => p.slug === s))
    .filter((p): p is PageRegistryEntry => Boolean(p));
}
