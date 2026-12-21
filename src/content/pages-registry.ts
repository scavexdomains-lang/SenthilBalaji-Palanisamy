export interface PageRegistryEntry {
  index: number;
  slug: string; // e.g. "/" or "/about-senthilbalaji"
  seoTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  group:
    | "Executive Profile"
    | "Scavex Association"
    | "Leadership and Vision"
    | "Business and Organisation"
    | "Media and Contact";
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
    seoTitle: "Senthilbalaji P. | Official Website",
    metaDescription:
      "Official personal website of Senthilbalaji P., Founder and Chief Executive Officer (Managing Director) of Scavex Ventures India Private Limited. Executive profile, vision, and Scavex leadership.",
    h1: "Leadership. Vision. Enterprise.",
    eyebrow: "Official Executive Website · Founder & CEO of Scavex",
    group: "Executive Profile",
    shortLabel: "Official Personal Website",
    keywords: ["Senthilbalaji P.", "Official Senthilbalaji website", "Scavex Founder and CEO", "Senthilbalaji Scavex"],
    isProfilePage: true,
    relatedSlugs: ["/about-senthilbalaji", "/scavex-founder", "/scavex-ceo", "/about-scavex"],
  },
  {
    index: 2,
    slug: "/about-senthilbalaji",
    seoTitle: "About Senthilbalaji P. | Executive Profile",
    metaDescription:
      "Detailed executive profile of Senthilbalaji P. (Mr. P. SenthilBalaji): Mechanical Engineering, Naval Architecture, Vedic astrology stewardship, and leadership at Scavex Ventures India Private Limited.",
    h1: "About Senthilbalaji P.",
    eyebrow: "Page 02 · Executive Biography & Background",
    group: "Executive Profile",
    shortLabel: "About Senthilbalaji P.",
    keywords: ["About Senthilbalaji P.", "Senthilbalaji Executive Profile", "P. SenthilBalaji", "Senthilbalaji Scavex"],
    isProfilePage: true,
    relatedSlugs: ["/senthilbalaji-profile", "/founder-and-ceo", "/leadership-philosophy", "/scavex-founder"],
  },
  {
    index: 3,
    slug: "/scavex-founder",
    seoTitle: "Senthilbalaji P. – Founder of Scavex",
    metaDescription:
      "Senthilbalaji P. is the Founder of Scavex Ventures India Private Limited, incorporated on December 16, 2020. Founding vision, organisational purpose, and multi-sector company architecture.",
    h1: "Founder of Scavex",
    eyebrow: "Page 03 · Founding Identity & Mandate",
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
      "Executive leadership profile of Senthilbalaji P. as Chief Executive Officer and Managing Director of Scavex Ventures India Private Limited, overseeing 26 business divisions and corporate strategy.",
    h1: "Chief Executive Officer of Scavex",
    eyebrow: "Page 04 · Executive Leadership Profile",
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
      "Clarifying Scavex ownership, leadership, and corporate governance: Senthilbalaji P.'s verified Founder and Managing Director designation at Scavex Ventures India Private Limited (CIN U24290TZ2020PTC035201).",
    h1: "Scavex Leadership, Ownership & Corporate Clarification",
    eyebrow: "Page 05 · Corporate Identity & Governance Clarification",
    group: "Scavex Association",
    shortLabel: "Scavex Owner & Governance",
    keywords: ["Scavex Owner", "Owner of Scavex", "Scavex Company Leadership", "Scavex Ventures CIN"],
    relatedSlugs: ["/scavex-company-association", "/scavex-founder", "/scavex-ceo", "/about-scavex"],
  },
  {
    index: 6,
    slug: "/founder-and-ceo",
    seoTitle: "Founder and CEO – Senthilbalaji P.",
    metaDescription:
      "Consolidated Founder and CEO profile of Senthilbalaji P. at Scavex Ventures India Private Limited—bridging founding vision with day-to-day chief executive stewardship.",
    h1: "Founder and Chief Executive Officer",
    eyebrow: "Page 06 · Consolidated Executive Profile",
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
      "An institutional overview of Scavex Ventures India Private Limited from Founder Senthilbalaji P.—mission, vision, 26 commercial divisions, 11 governance pillars, and official initiatives.",
    h1: "About Scavex Ventures India Private Limited",
    eyebrow: "Page 07 · Organisation & Institutional Overview",
    group: "Business and Organisation",
    shortLabel: "About Scavex",
    keywords: ["About Scavex", "Scavex Ventures India Private Limited", "Scavex Organisation", "Scavex Leadership"],
    relatedSlugs: ["/scavex-business-activities", "/scavex-development", "/story-behind-scavex", "/scavex-company-association"],
  },
  {
    index: 8,
    slug: "/story-behind-scavex",
    seoTitle: "The Story Behind Scavex | Founder Perspective",
    metaDescription:
      "The documented progression behind Scavex Ventures India Private Limited: from Mechanical Engineering, Vik-Sandvik ship design, and RV Sindhu Sadhana to CRM Business Solution (2017) and Scavex (2020).",
    h1: "The Story Behind Scavex",
    eyebrow: "Page 08 · Documented Organisational Chronicle",
    group: "Scavex Association",
    shortLabel: "The Story Behind Scavex",
    keywords: ["Story Behind Scavex", "Scavex Founding History", "Senthilbalaji Scavex", "RV Sindhu Sadhana"],
    isArticle: true,
    relatedSlugs: ["/scavex-founder", "/about-scavex", "/entrepreneur-profile", "/senthilbalaji-profile"],
  },
  {
    index: 9,
    slug: "/leadership-philosophy",
    seoTitle: "Leadership Philosophy | Senthilbalaji P.",
    metaDescription:
      "Executive thought leadership from Senthilbalaji P. on engineering discipline, organisational accountability, ethical decision-making, team empowerment, and long-term stewardship.",
    h1: "Leadership Philosophy",
    eyebrow: "Page 09 · Executive Thought Leadership",
    group: "Leadership and Vision",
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
      "Business vision and strategic outlook of Senthilbalaji P.—enterprise development, multi-sector resilience, innovation, and long-term planning distinct from formal company disclosures.",
    h1: "Business Vision and Strategy",
    eyebrow: "Page 10 · Strategic Horizon & Outlook",
    group: "Leadership and Vision",
    shortLabel: "Business Vision and Strategy",
    keywords: ["Senthilbalaji Business Vision", "Scavex Strategy", "Enterprise Development", "Senthilbalaji P."],
    isArticle: true,
    relatedSlugs: ["/innovation-enterprise", "/scavex-development", "/leadership-philosophy", "/about-scavex"],
  },
  {
    index: 11,
    slug: "/entrepreneur-profile",
    seoTitle: "Entrepreneurial Profile | Senthilbalaji P.",
    metaDescription:
      "Entrepreneurial biography of Senthilbalaji P., documenting his transition from marine engineering and Vedic advisory to CRM Business Solution (2017) and Scavex Ventures (2020).",
    h1: "Entrepreneurial Profile",
    eyebrow: "Page 11 · Venture & Enterprise Builder",
    group: "Executive Profile",
    shortLabel: "Entrepreneurial Profile",
    keywords: ["Senthilbalaji Entrepreneur", "Senthilbalaji Business Profile", "CRM Business Solution", "Scavex Founder"],
    isProfilePage: true,
    relatedSlugs: ["/about-senthilbalaji", "/story-behind-scavex", "/scavex-founder", "/innovation-enterprise"],
  },
  {
    index: 12,
    slug: "/corporate-leadership",
    seoTitle: "Corporate Leadership | Senthilbalaji P.",
    metaDescription:
      "Institutional perspective on corporate governance, organisational oversight, statutory standards, and Memorandum of Association capability pillars at Scavex Ventures.",
    h1: "Corporate Leadership and Institutional Oversight",
    eyebrow: "Page 12 · Corporate Governance & Administration",
    group: "Leadership and Vision",
    shortLabel: "Corporate Leadership",
    keywords: ["Corporate Leadership Senthilbalaji", "Scavex Corporate Governance", "Scavex Company Leadership"],
    relatedSlugs: ["/scavex-ceo", "/scavex-owner", "/scavex-development", "/professional-principles"],
  },
  {
    index: 13,
    slug: "/scavex-business-activities",
    seoTitle: "Scavex Business Activities | Founder Overview",
    metaDescription:
      "Comprehensive founder overview of Scavex Ventures India Private Limited's 26 verified commercial divisions—from Maritime Engineering and Corporate Management to Astrology and Emerging Tech.",
    h1: "Scavex Business Activities",
    eyebrow: "Page 13 · 26 Verified Commercial Divisions",
    group: "Business and Organisation",
    shortLabel: "Scavex Business Activities",
    keywords: ["Scavex Business Activities", "Scavex 26 Divisions", "Scavex Services", "Senthilbalaji Scavex"],
    relatedSlugs: ["/about-scavex", "/scavex-development", "/innovation-enterprise", "/scavex-company-association"],
  },
  {
    index: 14,
    slug: "/innovation-enterprise",
    seoTitle: "Innovation and Enterprise Development | Senthilbalaji P.",
    metaDescription:
      "Founder perspective on practical innovation, systems engineering, AI business workflows, blockchain traceability, and modernising traditional services through platforms like Josiyar.in.",
    h1: "Innovation and Enterprise Development",
    eyebrow: "Page 14 · Systems, Technology & Enterprise",
    group: "Leadership and Vision",
    shortLabel: "Innovation & Enterprise",
    keywords: ["Innovation Enterprise Senthilbalaji", "Scavex Technology", "Josiyar.in Platform", "Enterprise Development"],
    isArticle: true,
    relatedSlugs: ["/business-vision", "/scavex-business-activities", "/scavex-development", "/entrepreneur-profile"],
  },
  {
    index: 15,
    slug: "/professional-principles",
    seoTitle: "Professional Principles and Values | Senthilbalaji P.",
    metaDescription:
      "Core professional principles guiding Senthilbalaji P. and Scavex Ventures: integrity, statutory accountability, professionalism, long-term thinking, and ethical conduct.",
    h1: "Professional Principles and Values",
    eyebrow: "Page 15 · Executive Ethics & Standards",
    group: "Leadership and Vision",
    shortLabel: "Professional Principles",
    keywords: ["Senthilbalaji Principles", "Business Ethics Scavex", "Executive Accountability", "Senthilbalaji P."],
    relatedSlugs: ["/leadership-philosophy", "/corporate-leadership", "/scavex-owner", "/about-senthilbalaji"],
  },
  {
    index: 16,
    slug: "/scavex-development",
    seoTitle: "Scavex Organisational Development | Founder Perspective",
    metaDescription:
      "Founder perspective on organisational planning, divisional separation, statutory governance, and process architecture inside Scavex Ventures India Private Limited.",
    h1: "Scavex Organisational Development",
    eyebrow: "Page 16 · Organisational Architecture & Planning",
    group: "Business and Organisation",
    shortLabel: "Scavex Organisational Dev.",
    keywords: ["Scavex Organisational Development", "Scavex Governance Pillars", "Company Building Senthilbalaji"],
    relatedSlugs: ["/about-scavex", "/scavex-business-activities", "/corporate-leadership", "/business-vision"],
  },
  {
    index: 17,
    slug: "/scavex-company-association",
    seoTitle: "Senthilbalaji P. and Scavex | Official Company Association",
    metaDescription:
      "Official reference connecting Senthilbalaji P. to Scavex Ventures India Private Limited (CIN U24290TZ2020PTC035201), Josiyar.in, and verified corporate endpoints.",
    h1: "Official Company Association: Senthilbalaji P. & Scavex",
    eyebrow: "Page 17 · Verified Entity Reference",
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
      "Official media kit and public reference for Senthilbalaji P., Founder & CEO of Scavex: approved executive biographies, portrait usage guidelines, designation format, and press enquiries.",
    h1: "Media and Public Profile",
    eyebrow: "Page 18 · Executive Press Reference & Bio Kit",
    group: "Media and Contact",
    shortLabel: "Media and Public Profile",
    keywords: ["Senthilbalaji P. Media", "Scavex Founder Biography", "Senthilbalaji Press Kit", "Official Portrait"],
    relatedSlugs: ["/contact-senthilbalaji", "/senthilbalaji-profile", "/about-senthilbalaji", "/scavex-company-association"],
  },
  {
    index: 19,
    slug: "/contact-senthilbalaji",
    seoTitle: "Contact Senthilbalaji P. | Professional Enquiries",
    metaDescription:
      "Official channel for business enquiries, institutional communication, corporate collaboration, and media requests directed to Senthilbalaji P. and Scavex Ventures India Private Limited.",
    h1: "Professional Enquiries & Executive Contact",
    eyebrow: "Page 19 · Institutional Communication Desk",
    group: "Media and Contact",
    shortLabel: "Professional Contact",
    keywords: ["Contact Senthilbalaji P.", "Scavex Corporate Contact", "Senthilbalaji Business Enquiries"],
    relatedSlugs: ["/media-profile", "/scavex-company-association", "/about-scavex", "/"],
  },
  {
    index: 20,
    slug: "/senthilbalaji-profile",
    seoTitle: "Senthilbalaji P. | Founder, CEO and Professional Profile",
    metaDescription:
      "Comprehensive biographical monograph and curated career reference of Senthilbalaji P.—covering executive identity, naval architecture background, Vedic astrology, and Scavex leadership.",
    h1: "Founder, CEO and Professional Profile",
    eyebrow: "Page 20 · Comprehensive Biographical Monograph",
    group: "Executive Profile",
    shortLabel: "Founder Profile & Career Overview",
    keywords: ["Senthilbalaji P. Profile", "Senthilbalaji Career Overview", "Scavex Founder and CEO", "Senthilbalaji Biography"],
    isProfilePage: true,
    relatedSlugs: ["/about-senthilbalaji", "/founder-and-ceo", "/media-profile", "/scavex-company-association"],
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
