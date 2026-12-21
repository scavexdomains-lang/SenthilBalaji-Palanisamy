export interface ScavexDivision {
  number: string;
  name: string;
  cluster:
    | "Advisory & Governance"
    | "Engineering & Infrastructure"
    | "Culture, Media & Spiritual"
    | "Technology & Commerce"
    | "Industry, Agri & Health";
  summary: string;
  officialUrl: string;
}

export interface GovernancePillar {
  section: number;
  title: string;
  topicsCount: number;
  summary: string;
}

export interface AssociatedInitiative {
  name: string;
  category: string;
  description: string;
  disclaimer?: string;
  url: string;
  urlLabel: string;
}

export const SCAVEX_SUMMARY = {
  legalName: "Scavex Ventures India Private Limited",
  shortName: "Scavex",
  positioning: "Versatile Multi-Vision Company",
  incorporatedOn: "December 16, 2020",
  headquarters: "Udumalpet, Tirupur District, Tamil Nadu, India",
  divisionsCount: 26,
  subcategoriesCount: 116,
  servicesCount: 313,
  governancePillarsCount: 11,
  governanceTopicsCount: 84,
  mission:
    "As a Versatile Multi-Vision Company, to empower individuals, businesses, and communities from Astrology to Artificial Intelligence with structured expert solutions aimed at boosting per capita income and driving national economic development.",
  vision:
    "To serve as India's premier Versatile Multi-Vision Enterprise uniting engineering rigour, cultural wisdom, industrial trade, and digital innovation for responsible long-term growth.",
} as const;

export const SCAVEX_DIVISIONS: ScavexDivision[] = [
  {
    number: "01",
    name: "Professional & Technical",
    cluster: "Advisory & Governance",
    summary: "Multi-disciplinary professional consultancy, scientific research support, engineering consultancy, and technical project management.",
    officialUrl: "https://scavex.in/services/professional-scientific-and-technical-services",
  },
  {
    number: "02",
    name: "Maritime & Shipbuilding",
    cluster: "Engineering & Infrastructure",
    summary: "Ship design, naval architecture research, marine engineering, vessel construction advisory, and marine supervision.",
    officialUrl: "https://scavex.in/services/maritime-shipbuilding-and-marine-engineering",
  },
  {
    number: "03",
    name: "Film & Entertainment",
    cluster: "Culture, Media & Spiritual",
    summary: "Feature film production, script and screenplay development, distribution, audio-visual content, and media event management.",
    officialUrl: "https://scavex.in/services/film-cinema-and-entertainment",
  },
  {
    number: "04",
    name: "Astrology & Spirituality",
    cluster: "Culture, Media & Spiritual",
    summary: "Vedic astrology, horoscope consultation, numerology, palmistry, Vasthu Shastra, spiritual counselling, and traditional spiritual products.",
    officialUrl: "https://scavex.in/services/astrology-spirituality-and-wellness",
  },
  {
    number: "05",
    name: "Political & Public Affairs",
    cluster: "Advisory & Governance",
    summary: "Non-partisan campaign architecture, voter outreach strategy, political risk analysis, speech writing, and public communication advisory.",
    officialUrl: "https://scavex.in/services/political-consulting-and-public-affairs",
  },
  {
    number: "06",
    name: "Lobbying & Govt Relations",
    cluster: "Advisory & Governance",
    summary: "Transparent corporate interest representation, lawful government liaison, regulatory landscape briefings, and legislative policy research.",
    officialUrl: "https://scavex.in/services/corporate-lobbying-and-government-relations",
  },
  {
    number: "07",
    name: "Finance & Advisory",
    cluster: "Advisory & Governance",
    summary: "Corporate financial consulting, project feasibility advisory, working-capital structuring, and lawful financial facilitation support.",
    officialUrl: "https://scavex.in/services/finance-and-financial-advisory",
  },
  {
    number: "08",
    name: "Josiyar.in Platform",
    cluster: "Culture, Media & Spiritual",
    summary: "Official digital astrology and spiritual ecosystem delivering online horoscope services, consultations, and authentic spiritual products.",
    officialUrl: "https://scavex.in/services/josiyar-in-astrology-and-spiritual-platform",
  },
  {
    number: "09",
    name: "Corporate Management",
    cluster: "Advisory & Governance",
    summary: "Strategic management consulting, HR systems, market research, branding, tax advisory coordination, and institutional support.",
    officialUrl: "https://scavex.in/services/corporate-management-and-business-consultancy",
  },
  {
    number: "10",
    name: "Agri & E-Commerce Tech",
    cluster: "Technology & Commerce",
    summary: "Agri-tech strategy, e-commerce scaling, AI business workflows, blockchain traceability, digital marketing, and revenue optimisation.",
    officialUrl: "https://scavex.in/services/agriculture-and-e-commerce-technology-consultancy",
  },
  {
    number: "11",
    name: "Religious & Pilgrimage",
    cluster: "Culture, Media & Spiritual",
    summary: "Religious programme coordination, multimodal spiritual tours, spiritual discourses, and temple/institutional management consultancy.",
    officialUrl: "https://scavex.in/services/religious-services-and-spiritual-tourism",
  },
  {
    number: "12",
    name: "Sports, Yoga & Wellness",
    cluster: "Culture, Media & Spiritual",
    summary: "Sports consultancy, cricket and athletics development frameworks, yoga instruction, and structured wellness initiatives.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "13",
    name: "Industrial Equipment",
    cluster: "Engineering & Infrastructure",
    summary: "Industrial machinery sourcing, plant equipment supply coordination, and commercial manufacturing support.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "14",
    name: "Food & Beverages",
    cluster: "Industry, Agri & Health",
    summary: "Commercial food and beverage trade, processing advisory, and distribution channels.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "15",
    name: "Metals & Alloys",
    cluster: "Engineering & Infrastructure",
    summary: "Industrial metals, ferrous and non-ferrous alloys trading, and commercial supply chain coordination.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "16",
    name: "Electronics & Systems",
    cluster: "Technology & Commerce",
    summary: "Electronic systems, hardware components, and applied technical integration.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "17",
    name: "Waste & Recycling",
    cluster: "Industry, Agri & Health",
    summary: "Environmental management, waste recovery, and circular recycling operations.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "18",
    name: "Real Estate & Infra",
    cluster: "Engineering & Infrastructure",
    summary: "Infrastructure development, land and property advisory, and construction project coordination.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "19",
    name: "Printing & Publishing",
    cluster: "Culture, Media & Spiritual",
    summary: "Commercial printing, editorial publishing, and documentation production.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "20",
    name: "Medical & Surgical",
    cluster: "Industry, Agri & Health",
    summary: "Healthcare equipment, surgical supplies, and medical trade solutions.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "21",
    name: "Agriculture & Organics",
    cluster: "Industry, Agri & Health",
    summary: "Agricultural commodities, organic cultivation inputs, and farm-to-market commercial networks.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "22",
    name: "Animal Husbandry & Feed",
    cluster: "Industry, Agri & Health",
    summary: "Livestock nutrition, animal feed trade, and allied agricultural enterprises.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "23",
    name: "Govt Schemes & Welfare",
    cluster: "Advisory & Governance",
    summary: "Awareness and documentation facilitation for eligible state and central government development schemes.",
    officialUrl: "https://scavex.in/services/government-schemes-and-development-support",
  },
  {
    number: "24",
    name: "Textiles & Machinery",
    cluster: "Industry, Agri & Health",
    summary: "Textile trade, apparel supply, and textile manufacturing machinery coordination.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "25",
    name: "Blockchain & Crypto Tech",
    cluster: "Technology & Commerce",
    summary: "Distributed ledger architecture, enterprise traceability, and emerging digital technology consultancy.",
    officialUrl: "https://scavex.in/services",
  },
  {
    number: "26",
    name: "Mining & Minerals",
    cluster: "Engineering & Infrastructure",
    summary: "Industrial mineral trade, resource evaluation, and lawful extraction supply coordination.",
    officialUrl: "https://scavex.in/services",
  },
];

export const SCAVEX_GOVERNANCE_PILLARS: GovernancePillar[] = [
  {
    section: 27,
    title: "Corporate Partnerships & Joint Ventures",
    topicsCount: 6,
    summary: "Institutional frameworks for domestic alliances, profit-sharing collaborations, government partnerships, and international joint ventures.",
  },
  {
    section: 28,
    title: "Business Acquisition & Corporate Expansion",
    topicsCount: 7,
    summary: "Corporate growth governance covering business acquisitions, goodwill and trademark transfers, asset integration, and structured expansion.",
  },
  {
    section: 29,
    title: "International Business Operations",
    topicsCount: 7,
    summary: "Cross-border corporate contracts, foreign technical collaboration, overseas branch registration, and global enterprise coordination.",
  },
  {
    section: 30,
    title: "Intellectual Property & Technology Rights",
    topicsCount: 8,
    summary: "Stewardship of company patents, inventions, industrial manufacturing know-how, technology licensing, and statutory business concessions.",
  },
  {
    section: 31,
    title: "Corporate Finance & Banking",
    topicsCount: 8,
    summary: "Internal treasury and banking governance including commercial bills of exchange, bills of lading, promissory instruments, and bank accounts.",
  },
  {
    section: 32,
    title: "Corporate Assets & Property Management",
    topicsCount: 9,
    summary: "Acquisition, holding, licensing, exchange, development, and lawful stewardship of corporate movable and immovable assets.",
  },
  {
    section: 33,
    title: "Institutional & Charitable Contributions",
    topicsCount: 8,
    summary: "Corporate contributions towards educational campuses, research institutions, scientific advancement, religious heritage, and public welfare trusts.",
  },
  {
    section: 34,
    title: "Employee Welfare & Benefits",
    topicsCount: 8,
    summary: "Dedicated corporate governance of provident funds, gratuity reserves, superannuation, allowances, bonuses, and employee wellbeing.",
  },
  {
    section: 35,
    title: "Corporate Borrowing & Financial Guarantees",
    topicsCount: 10,
    summary: "Corporate capital-raising capacity including bank credit lines, project financing, contract performance guarantees, and debenture governance.",
  },
  {
    section: 36,
    title: "Corporate Agency & Distribution Network",
    topicsCount: 7,
    summary: "Governance of authorised company agents, regional dealer networks, sub-agents, business managers, and commercial sales channels.",
  },
  {
    section: 37,
    title: "Global Branches & Establishments",
    topicsCount: 6,
    summary: "Administration of Scavex headquarters in Tamil Nadu alongside domestic regional offices, international branches, and global expansion hubs.",
  },
];

export const ASSOCIATED_INITIATIVES: AssociatedInitiative[] = [
  {
    name: "Josiyar.in",
    category: "Astrology & Spiritual Services Brand",
    description:
      "A dedicated digital brand, website, and service platform operated under Scavex Ventures India Private Limited subject to applicable laws—delivering Vedic astrology consultations, horoscope generation, numerology, Vasthu guidance, and authentic spiritual services.",
    url: "https://josiyar.in/",
    urlLabel: "Visit Josiyar.in",
  },
  {
    name: "Scavex Uplift India Foundation",
    category: "Social & Institutional Initiative",
    description:
      "Focused on entrepreneurship development, social welfare programmes, community initiatives, and awareness or documentation facilitation for eligible state and central government schemes.",
    disclaimer:
      "Operates distinctly from Scavex commercial divisions. Not a government agency and does not guarantee grant or scheme approval.",
    url: "https://scavex.in/initiatives",
    urlLabel: "View Initiative on Scavex.in",
  },
];
