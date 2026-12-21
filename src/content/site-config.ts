export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://senthilbalajip.in";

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
  roleTitle: "Founder & Chief Executive Officer of Scavex",
  officialCorporateTitle: "Founder & Managing Director, Scavex Ventures India Private Limited",
  headline: "Leadership. Vision. Enterprise.",
  tagline: "Building Organisations. Creating Opportunities. Shaping the Future.",
  supportingStatement:
    "A professional executive profile documenting the founder's association with Scavex, organisational leadership, business vision and approach to enterprise development.",
  portraitPath: "/images/founder-senthilbalaji.jpg",
  portraitAlt:
    "Official executive portrait of Senthilbalaji P., Founder and Chief Executive Officer of Scavex Ventures India Private Limited",
  scavexLogoPath: "/images/scavex-logo.png",
  scavexLogoAlt: "Scavex Ventures India Private Limited official corporate emblem",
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

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "executive-profile",
    label: "Executive Profile",
    description: "Foundational identity, executive biography, and curated career monograph.",
    items: [
      { title: "Official Personal Website", href: "/", kicker: "01 · Home" },
      { title: "About Senthilbalaji P.", href: "/about-senthilbalaji", kicker: "02 · Executive Profile" },
      { title: "Founder and CEO Profile", href: "/founder-and-ceo", kicker: "06 · Dual Mandate" },
      { title: "Entrepreneurial Profile", href: "/entrepreneur-profile", kicker: "11 · Enterprise Builder" },
      { title: "Founder Profile & Career Overview", href: "/senthilbalaji-profile", kicker: "20 · Career Monograph" },
    ],
  },
  {
    id: "scavex-association",
    label: "Scavex Association",
    description: "Verified institutional relationship, founder history, CEO mandate, and corporate status.",
    items: [
      { title: "Scavex Founder", href: "/scavex-founder", kicker: "03 · Founding Identity" },
      { title: "Scavex CEO", href: "/scavex-ceo", kicker: "04 · Executive Leadership" },
      { title: "Scavex Owner & Governance", href: "/scavex-owner", kicker: "05 · Corporate Clarification" },
      { title: "The Story Behind Scavex", href: "/story-behind-scavex", kicker: "08 · Documented Chronicle" },
      { title: "Official Company Association", href: "/scavex-company-association", kicker: "17 · Verified Registry" },
    ],
  },
  {
    id: "leadership-vision",
    label: "Leadership and Vision",
    description: "Executive philosophy, strategic outlook, governance standards, and personal principles.",
    items: [
      { title: "Leadership Philosophy", href: "/leadership-philosophy", kicker: "09 · Thought Leadership" },
      { title: "Business Vision and Strategy", href: "/business-vision", kicker: "10 · Strategic Outlook" },
      { title: "Corporate Leadership", href: "/corporate-leadership", kicker: "12 · Institutional Oversight" },
      { title: "Innovation & Enterprise", href: "/innovation-enterprise", kicker: "14 · Modernisation" },
      { title: "Professional Principles", href: "/professional-principles", kicker: "15 · Core Charter" },
    ],
  },
  {
    id: "business-organisation",
    label: "Business and Organisation",
    description: "Scavex Ventures divisions, operational architecture, and institutional development.",
    items: [
      { title: "About Scavex", href: "/about-scavex", kicker: "07 · Organisation Overview" },
      { title: "Scavex Business Activities", href: "/scavex-business-activities", kicker: "13 · 26 Divisions" },
      { title: "Scavex Organisational Dev.", href: "/scavex-development", kicker: "16 · Company Building" },
    ],
  },
  {
    id: "media-contact",
    label: "Media and Contact",
    description: "Official press reference desk, approved biographies, and institutional communication.",
    items: [
      { title: "Media and Public Profile", href: "/media-profile", kicker: "18 · Press Kit" },
      { title: "Professional Contact", href: "/contact-senthilbalaji", kicker: "19 · Executive Desk" },
    ],
  },
];

export const TOP_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-senthilbalaji" },
  { label: "Scavex", href: "/about-scavex" },
  { label: "Leadership", href: "/leadership-philosophy" },
  { label: "Business Vision", href: "/business-vision" },
  { label: "Media", href: "/media-profile" },
  { label: "Contact", href: "/contact-senthilbalaji" },
] as const;
