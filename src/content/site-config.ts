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

export const SITE_CONFIG = {
  brandName: "Senthilbalaji P.",
  alternateOfficialName: "Mr. P. SenthilBalaji",
  expandedName: "Senthilbalaji Palanisamy",
  roleTitle: "Founder & Chief Executive Officer, Scavex",
  officialCorporateTitle: "Founder & Managing Director, Scavex Ventures India Private Limited",
  headline: "SENTHILBALAJI P.",
  tagline: "Building Organisations. Creating Opportunities. Shaping the Future.",
  supportingStatement:
    "A professional executive profile focused on leadership, enterprise development, institutional governance, and organisational vision at Scavex.",
  portraitPath: "/images/senthilbalaji-josiyar-portrait.jpg",
  portraitAlt:
    "Official executive portrait of Senthilbalaji P., Founder and Chief Executive Officer of Scavex Ventures India Private Limited",
  scavexLogoPath: "/images/scavex-logo.png",
  scavexLogoAlt: "Scavex Ventures India Private Limited official emblem",
  officialExternalLinks: {
    scavexHome: "https://scavex.in/",
    scavexFounder: "https://scavex.in/founder",
    scavexAbout: "https://scavex.in/about",
    scavexServices: "https://scavex.in/services",
    scavexCorporate: "https://scavex.in/corporate",
    scavexInitiatives: "https://scavex.in/initiatives",
    scavexContact: "https://scavex.in/contact",
    josiyar: "https://josiyar.in/",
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
        name: "Senthilbalaji P. (Mr. P. SenthilBalaji)",
        role: "Founder & Managing Director / Chief Executive Officer",
      },
      {
        name: "Varadaraj Sinduja",
        role: "Managing Director (DIN: 08997670)",
      },
    ],
  },
} as const;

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
    description: "Official identity, executive biography, entrepreneurial record, and comprehensive career monograph.",
    items: [
      { title: "Official Homepage", href: "/", kicker: "01 · Digital Headquarters" },
      { title: "About Senthilbalaji P.", href: "/about-senthilbalaji", kicker: "02 · Executive Profile" },
      { title: "Founder and CEO Profile", href: "/founder-and-ceo", kicker: "06 · Dual Mandate" },
      { title: "Entrepreneurial Profile", href: "/entrepreneur-profile", kicker: "11 · Venture Record" },
      { title: "Comprehensive Founder Biography", href: "/senthilbalaji-profile", kicker: "20 · Full Monograph" },
    ],
  },
  {
    id: "scavex-association",
    label: "Scavex Association",
    description: "Founding mandate, chief executive leadership, corporate governance clarification, and official entity links.",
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
    description: "Thought leadership, long-horizon business strategy, institutional oversight, and ethical standards.",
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
