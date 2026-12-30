export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.senthilbalajip.com";

export interface NavGroup {
  id: string;
  label: string;
  description: string;
  items: {
    title: string;
    href: string;
    kicker: string;
  }[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: "P. SenthilBalaji",
  primaryHeadingName: "P. SenthilBalaji (SenthilBalaji P)",
  alternateNames: [
    "P. SenthilBalaji",
    "SenthilBalaji P",
    "P Senthil Balaji",
    "Senthil Balaji P",
    "Senthilbalaji.P",
    "Mr. P. SenthilBalaji",
    "P. Senthil Balaji",
    "Senthilbalaji P.",
    "P.SenthilBalaji",
    "SenthilBalaji.P",
    "SenthilBalaji Palanisamy",
    "Senthilbalaji Palanisamy",
    "The Guru of Kaliyuga",
  ],
  alternateOfficialName: "Mr. P. SenthilBalaji",
  expandedName: "Senthilbalaji Palanisamy",
  roleTitle: "Founder & Managing Director (CEO), Scavex Ventures",
  officialCorporateTitle:
    "Founder & Managing Director, Scavex Ventures India Private Limited",
  headline: "P. SenthilBalaji (SenthilBalaji P)",
  tagline: "Building Organisations. Creating Opportunities. Shaping the Future.",
  supportingStatement:
    "P. SenthilBalaji (SenthilBalaji P): Founder & MD of Scavex Ventures, Naval Architect (IIT Madras) & Principal Astrologer at josiyar.in (Udumalpet, TN).",
  disambiguatingDescription:
    "P. SenthilBalaji (also searched as SenthilBalaji P, P Senthil Balaji, Senthil Balaji P, and Senthilbalaji.P) is an Indian business founder, Mechanical Engineer, Naval Architect (IIT Madras coursework association), and Vedic Scientific Astrologer based in Udumalpet, Tamil Nadu—Founder & MD of Scavex Ventures India Private Limited and Principal Astrologer at josiyar.in. He is a distinct private-sector executive and is not affiliated with Tamil Nadu politician V. Senthil Balaji.",
  portraitPath: "/images/p-senthilbalaji-founder-scavex-ventures-naval-architect.jpg",
  portraitAlt:
    "P. SenthilBalaji (SenthilBalaji P) Founder of Scavex Ventures, Naval Architect and Principal Astrologer at josiyar.in",
  scavexLogoPath: "/images/scavex-logo.png",
  scavexLogoAlt:
    "Scavex Ventures India Private Limited official logo — founded by P. SenthilBalaji",
  officialExternalLinks: {
    scavexHome: "https://www.scavex.in/",
    scavexFounder: "https://www.scavex.in/founder",
    scavexAbout: "https://www.scavex.in/about",
    scavexServices: "https://www.scavex.in/services",
    scavexCorporate: "https://www.scavex.in/corporate",
    scavexInitiatives: "https://www.scavexfoundation.org/",
    scavexContact: "https://www.scavex.in/contact",
    josiyar: "https://www.josiyar.in/",
    josiyarAbout: "https://www.josiyar.in/about",
    github: "https://github.com/scavexdomains-lang",
  },
  verifiedContact: {
    corporateName: "Scavex Ventures India Private Limited",
    registeredOffice:
      "1/272 B, Vijaya Nagar, Erippalayam, Udumalpet, Tirupur District – 642126, Tamil Nadu, India",
    locality: "Udumalpet",
    region: "Tamil Nadu",
    postalCode: "642126",
    country: "IN",
    phoneDisplay: "+91 93630 65266",
    phoneHref: "tel:+919363065266",
    primaryEmail: "contact@scavex.in",
    supportEmail: "support@scavex.in",
    businessHours: "Monday to Friday, 8:00 AM – 5:00 PM IST (Weekends Closed)",
  },
  corporateRecord: {
    cin: "U24290TZ2020PTC035201",
    incorporationDate: "2020-12-16",
    incorporationDateDisplay: "December 16, 2020",
    roc: "Registrar of Companies, Coimbatore (ROC Coimbatore)",
    companyClass: "Private Limited Company (Non-Government)",
    directors: [
      {
        name: "P. SenthilBalaji (SenthilBalaji P)",
        role: "Founder & Managing Director / Chief Executive Officer",
      },
      {
        name: "Varadaraj Sinduja",
        role: "Managing Director (DIN: 08997670)",
      },
    ],
  },
} as const;

export const ENTITY_FAQ_ITEMS: FaqEntry[] = [
  {
    question: "Who is P. SenthilBalaji?",
    answer:
      "P. SenthilBalaji (SenthilBalaji Palanisamy — also known as SenthilBalaji P, P Senthil Balaji, Senthil Balaji P, and Senthilbalaji.P) is an Indian corporate executive, Mechanical Engineer, Naval Architect (IIT Madras association), and Principal Vedic Scientific Astrologer based in Udumalpet, Tirupur District, Tamil Nadu. He is the Founder and Managing Director (CEO) of Scavex Ventures India Private Limited (incorporated December 16, 2020; CIN: U24290TZ2020PTC035201) and the Principal Astrologer at josiyar.in ('The Guru of Kaliyuga'). He is a distinct private-sector entrepreneur and is not the Tamil Nadu politician V. Senthil Balaji.",
  },
  {
    question: "What is SenthilBalaji P's background?",
    answer:
      "SenthilBalaji P's career bridges marine engineering, multi-sector enterprise leadership, and classical Indian Vedic sciences. He graduated in Mechanical Engineering, completed specialised Shipbuilding and Naval Architecture coursework associated with IIT Madras, worked as a Design Engineer at Vik-Sandvik Ship Design Consultant (Wärtsilä), and served as Owner's Representative for the Government of India CSIR–NIO Goa oceanographic research vessel RV Sindhu Sadhana (IMO 9608855). In 2017 he founded CRM Business Solution & Traders before incorporating Scavex Ventures (26 commercial divisions, 11 corporate governance pillars, and Scavex Uplift India Foundation) alongside guiding josiyar.in across Vedic Numerology, Vasthu Shastra, Prasanna astrology, and Gemology in the Siddhar Boghar lineage.",
  },
  {
    question: "What is the relationship between P. SenthilBalaji, Scavex Ventures, and josiyar.in?",
    answer:
      "Scavex Ventures India Private Limited is the corporate flagship founded and led by Managing Director P. SenthilBalaji in Udumalpet, Tamil Nadu, encompassing 26 business divisions (312 services) and 11 statutory MOA governance pillars (Sections 27–37). Josiyar.in is Scavex's dedicated digital Vedic Scientific Astrology and spiritual consultation platform—where Senthilbalaji.P serves as Founder and Principal VIP & International Astrologer—while Scavex Uplift India Foundation operates separately for non-government entrepreneurship awareness and social outreach.",
  },
  {
    question: "How is P. SenthilBalaji different from politician V. Senthil Balaji?",
    answer:
      "Although they share similar initials in Tamil Nadu public searches, P. SenthilBalaji (SenthilBalaji P / P Senthil Balaji) is exclusively a private-sector industrialist, naval architect, and Vedic astrologer operating Scavex Ventures India Private Limited and josiyar.in from Udumalpet (Tiruppur District), whereas V. Senthil Balaji is a separate public political figure from Karur. Official verified profiles for P. SenthilBalaji are published only at senthilbalajip.com, scavex.in/founder, and josiyar.in/about.",
  },
];

export const TOP_NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "PROFILE", href: "/about-senthilbalaji" },
  { label: "SCAVEX", href: "/about-scavex" },
  { label: "LEADERSHIP", href: "/leadership-philosophy" },
  { label: "GALLERY", href: "/gallery" },
  { label: "MEDIA", href: "/media-profile" },
  { label: "CONTACT", href: "/contact-senthilbalaji" },
] as const;

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "executive-profile",
    label: "Executive Profile",
    description:
      "Official identity, executive biography, entrepreneurial record, and comprehensive career monograph.",
    items: [
      { title: "Official Homepage", href: "/", kicker: "01 · Digital Headquarters" },
      { title: "About P. SenthilBalaji", href: "/about-senthilbalaji", kicker: "02 · Executive Profile" },
      { title: "Founder and CEO Profile", href: "/founder-and-ceo", kicker: "06 · Dual Mandate" },
      { title: "Entrepreneurial Profile", href: "/entrepreneur-profile", kicker: "11 · Venture Record" },
      { title: "Comprehensive Founder Biography", href: "/senthilbalaji-profile", kicker: "20 · Full Monograph" },
    ],
  },
  {
    id: "scavex-association",
    label: "Scavex Association",
    description:
      "Founding mandate, chief executive leadership, corporate governance clarification, and official entity links.",
    items: [
      { title: "Scavex Founder", href: "/scavex-founder", kicker: "03 · Founding Identity" },
      { title: "Scavex CEO", href: "/scavex-ceo", kicker: "04 · Chief Executive" },
      { title: "Scavex Owner", href: "/scavex-owner", kicker: "05 · Governance Clarification" },
      { title: "The Story Behind Scavex", href: "/story-behind-scavex", kicker: "08 · Documented Chronicle" },
      { title: "Official Company Association", href: "/scavex-company-association", kicker: "17 · Verified Registry" },
    ],
  },
  {
    id: "leadership-vision",
    label: "Leadership & Perspectives",
    description:
      "Thought leadership, long-horizon business strategy, institutional oversight, and ethical standards.",
    items: [
      { title: "Leadership Philosophy", href: "/leadership-philosophy", kicker: "09 · Executive Essay" },
      { title: "Business Vision and Strategy", href: "/business-vision", kicker: "10 · Strategic Outlook" },
      { title: "Corporate Leadership", href: "/corporate-leadership", kicker: "12 · Board Oversight" },
      { title: "Innovation & Enterprise Dev.", href: "/innovation-enterprise", kicker: "14 · Systems Mindset" },
      { title: "Professional Principles", href: "/professional-principles", kicker: "15 · Ethical Charter" },
    ],
  },
  {
    id: "organisation-reference",
    label: "Scavex Organisation",
    description: "Verified organisational architecture, commercial divisions, and development planning.",
    items: [
      { title: "About Scavex", href: "/about-scavex", kicker: "07 · Institutional Overview" },
      { title: "Scavex Business Activities", href: "/scavex-business-activities", kicker: "13 · 26 Divisions" },
      { title: "Scavex Organisational Dev.", href: "/scavex-development", kicker: "16 · Structural Blueprint" },
    ],
  },
  {
    id: "media-contact",
    label: "Media & Contact",
    description: "Official press kit, high-resolution imagery, approved biographies, and executive correspondence.",
    items: [
      { title: "Executive Gallery", href: "/gallery", kicker: "Gallery · Portraits & Identity" },
      { title: "Media and Public Profile", href: "/media-profile", kicker: "18 · Press Reference" },
      { title: "Professional Contact", href: "/contact-senthilbalaji", kicker: "19 · Executive Desk" },
    ],
  },
];
