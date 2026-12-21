export interface BiographyChapter {
  id: string;
  number: string;
  title: string;
  summary: string;
  paragraphs: string[];
}

export interface CareerMilestone {
  id: string;
  period: string;
  category: "Academic & Maritime" | "Traditional Advisory" | "Corporate Leadership";
  title: string;
  organisation: string;
  details: string;
}

export const VERIFIED_MILESTONES: CareerMilestone[] = [
  {
    id: "mechanical-naval",
    period: "Academic Base",
    category: "Academic & Maritime",
    title: "Mechanical Engineering & Naval Architecture",
    organisation: "Mechanical Engineering & Shipbuilding / Naval Architecture Coursework (IIT Madras association)",
    details:
      "Graduated in Mechanical Engineering and completed specialised coursework in Shipbuilding and Naval Architecture, establishing analytical rigour across structural and marine engineering systems.",
  },
  {
    id: "vik-sandvik",
    period: "Ship Design Tenure",
    category: "Academic & Maritime",
    title: "Design Engineer — Marine & Vessel Engineering",
    organisation: "Vik-Sandvik Ship Design Consultant (Wärtsilä)",
    details:
      "Served as Design Engineer with Vik-Sandvik Ship Design Consultant (Wärtsilä), executing vessel design deliverables aligned with international maritime classification standards.",
  },
  {
    id: "sindhu-sadhana",
    period: "Vessel Delivery (2014)",
    category: "Academic & Maritime",
    title: "Owner's Representative — RV Sindhu Sadhana",
    organisation: "CSIR–National Institute of Oceanography (NIO), Goa · Government of India",
    details:
      "Served as Owner's Representative for India's indigenous full-ocean-depth multidisciplinary research vessel RV Sindhu Sadhana (IMO 9608855; 80m length, 4,154 GT, 10 scientific laboratories, dedicated July 2014).",
  },
  {
    id: "vedic-practice",
    period: "Traditional Advisory",
    category: "Traditional Advisory",
    title: "Practising Vedic Astrologer & Vasthu Advisor",
    organisation: "Siddhar Boghar Lineage · Josiyar.in Stewardship",
    details:
      "Cultivated deep traditional mastery in classical Vedic astrology, birth-chart interpretation, Vedic numerology, palmistry, prashanam, and Vasthu Shastra—providing calm consultations and leading Josiyar.in.",
  },
  {
    id: "crm-2017",
    period: "2017",
    category: "Corporate Leadership",
    title: "Founder — CRM Business Solution & Traders",
    organisation: "CRM Business Solution & Traders",
    details:
      "Established CRM Business Solution & Traders in 2017, coordinating advisory and commercial solutions across Spirituality, Politics, Cinema, and Sports (Cricket).",
  },
  {
    id: "scavex-2020",
    period: "December 16, 2020 – Present",
    category: "Corporate Leadership",
    title: "Founder & Managing Director / Chief Executive Officer",
    organisation: "Scavex Ventures India Private Limited",
    details:
      "Incorporated Scavex Ventures India Private Limited (CIN: U24290TZ2020PTC035201) in Udumalpet, Tamil Nadu—uniting 26 commercial divisions, 11 MOA institutional pillars, Josiyar.in, and Scavex Uplift India Foundation.",
  },
];

export const EXECUTIVE_BIOGRAPHY_CHAPTERS: BiographyChapter[] = [
  {
    id: "executive-introduction",
    number: "01",
    title: "Executive Introduction",
    summary: "Institutional identity as Founder and Chief Executive Officer of Scavex Ventures India Private Limited.",
    paragraphs: [
      "Senthilbalaji P. (formally styled Mr. P. SenthilBalaji in corporate documentation) is an Indian business founder, corporate executive, trained mechanical engineer and naval architect, and practising Vedic astrologer. He serves as Founder and Managing Director—holding the chief executive leadership mandate—of Scavex Ventures India Private Limited, headquartered in Udumalpet, Tamil Nadu.",
      "His career reflects an unusual synthesis of analytical engineering discipline and classical Indian advisory—bridging international maritime design standards with multi-sector institutional stewardship.",
    ],
  },
  {
    id: "founder-identity",
    number: "02",
    title: "Founder Identity",
    summary: "From specialised technical consultancy to multi-vision enterprise formation.",
    paragraphs: [
      "Prior to incorporating Scavex Ventures in December 2020, Senthilbalaji P. established CRM Business Solution & Traders in 2017, delivering advisory and commercial coordination across spirituality, public affairs, cinema, and sports.",
      "As Founder, he conceived Scavex not as a single-product venture, but as an enduring institutional architecture capable of housing diverse specialist verticals under disciplined corporate governance.",
    ],
  },
  {
    id: "role-at-scavex",
    number: "03",
    title: "Role at Scavex",
    summary: "Chief executive oversight across 26 commercial divisions and 11 statutory capability pillars.",
    paragraphs: [
      "Within Scavex Ventures India Private Limited, Senthilbalaji P. directs corporate strategy, divisional alignment, institutional partnerships, and governance across 26 commercial business divisions and 11 Memorandum of Association capability areas.",
      "Serving on the Board alongside Managing Director Varadaraj Sinduja under Registrar of Companies, Coimbatore jurisdiction, he maintains clear organisational boundaries between customer service delivery, corporate governance, and social welfare outreach.",
    ],
  },
  {
    id: "organisational-vision",
    number: "04",
    title: "Organisational Vision",
    summary: "Uniting heritage knowledge systems with modern industrial and digital capabilities.",
    paragraphs: [
      "Scavex's stated mandate spans 'from Astrology to Artificial Intelligence'—reflecting Senthilbalaji P.'s view that regional economic resilience benefits from pairing cultural authenticity with structured modern systems.",
      "A central objective of the enterprise is broadening productive economic participation and per capita income by organising specialised services—across engineering, agriculture, trade, and advisory—into accountable corporate frameworks.",
    ],
  },
  {
    id: "business-philosophy",
    number: "05",
    title: "Business Philosophy",
    summary: "Process discipline derived from naval architecture paired with calm judgement.",
    paragraphs: [
      "Experience in ship design and government vessel supervision—where tolerances, classification rules, and operational seaworthiness allow no shortcuts—deeply shapes Senthilbalaji P.'s approach to enterprise risk and documentation.",
      "He balances this technical precision with the reflective temperament of a seasoned Vedic counsellor, emphasising measured decisions, conservative commitments, and clear communication.",
    ],
  },
  {
    id: "leadership-approach",
    number: "06",
    title: "Leadership Approach",
    summary: "Explicit mandates, specialist autonomy, and institutional ethics.",
    paragraphs: [
      "Rather than centralising every task into informal oversight, his leadership structure divides Scavex into well-defined commercial verticals and statutory governance capabilities so domain practitioners operate within transparent terms of reference.",
      "Strict care is exercised in public disclosures—keeping commercial consultancy, digital services on Josiyar.in, and community initiatives under Scavex Uplift India Foundation clearly differentiated.",
    ],
  },
  {
    id: "professional-priorities",
    number: "07",
    title: "Professional Priorities",
    summary: "Operational durability, compliance integrity, and structured digital accessibility.",
    paragraphs: [
      "Current priorities centre on strengthening operational execution across Scavex's divisions, maintaining high service clarity on Josiyar.in, advancing institutional readiness, and supporting lawful entrepreneurship facilitation.",
    ],
  },
  {
    id: "company-building-perspective",
    number: "08",
    title: "Company-Building Perspective",
    summary: "Institutional design built for longevity rather than short-term speculation.",
    paragraphs: [
      "Senthilbalaji P. treats company building as an exercise in structural engineering: establishing clear statutory objects, clean administrative routing, intellectual and operational discipline, and organic growth matched to genuine capability.",
    ],
  },
  {
    id: "long-term-direction",
    number: "09",
    title: "Long-Term Professional Direction",
    summary: "Sustained multi-sector stewardship across engineering, advisory, technology, and heritage.",
    paragraphs: [
      "Over the long horizon, his focus remains on guiding Scavex Ventures India Private Limited into an enduring, respected Indian corporate institution—bridging technical precision, responsible commerce, and cultural wisdom.",
    ],
  },
];

export const PRESS_BIOS = {
  short50:
    "Senthilbalaji P. (Mr. P. SenthilBalaji) is the Founder and Chief Executive Officer (Managing Director) of Scavex Ventures India Private Limited. Trained in Mechanical Engineering and Naval Architecture—with prior ship design experience at Vik-Sandvik (Wärtsilä) and vessel supervision for RV Sindhu Sadhana—he is also an accomplished Vedic astrologer leading Josiyar.in.",
  standard120:
    "Senthilbalaji P. is the Founder and Managing Director (CEO) of Scavex Ventures India Private Limited, incorporated on December 16, 2020 in Udumalpet, Tamil Nadu. Graduating in Mechanical Engineering with specialised Shipbuilding and Naval Architecture training, he worked as a Design Engineer at Vik-Sandvik Ship Design Consultant (Wärtsilä) and served as Owner's Representative for the Government of India research vessel RV Sindhu Sadhana (IMO 9608855). Combining engineering rigour with deep expertise in Vedic astrology and Vasthu Shastra, he founded CRM Business Solution & Traders in 2017 before establishing Scavex Ventures alongside Josiyar.in and Scavex Uplift India Foundation.",
} as const;
