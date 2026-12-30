export type MediaCategory =
  | "Executive Portrait"
  | "Maritime & Engineering"
  | "Corporate & Scavex"
  | "Vedic & Spiritual"
  | "Literature & Academia"
  | "Sports & Lifestyle"
  | "Public & Community";

export interface MediaAsset {
  id: string;
  slug: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  caption: string;
  category: MediaCategory;
  location: string;
  keywords: string[];
  representativeOfPage?: boolean;
}

const NAME_VARIANTS_TAG =
  "P. SenthilBalaji · P Senthil Balaji · SenthilBalaji P · Senthil Balaji P";

const BASE_ENTITY_KEYWORDS = [
  "P. SenthilBalaji",
  "p senthilbalaji",
  "P Senthil Balaji",
  "p senthil balaji",
  "SenthilBalaji P",
  "senthilbalaji P",
  "Senthil Balaji P",
  "senthil balaji p",
  "Senthilbalaji.P",
  "Senthilbalaji Palanisamy",
  "Scavex Ventures",
  "Scavex Ventures India Private Limited",
  "Scavex Founder",
  "Scavex CEO",
  "Udumalpet",
  "Tamil Nadu",
];

function ensureAllNameVariants(text: string): string {
  const hasAll =
    /P\.\s*SenthilBalaji/i.test(text) &&
    /P\s+Senthil\s+Balaji/i.test(text) &&
    /SenthilBalaji\s+P/i.test(text) &&
    /Senthil\s+Balaji\s+P/i.test(text);
  return hasAll ? text : `${text} | ${NAME_VARIANTS_TAG}`;
}

const RAW_CORE_IDENTITY_IMAGES: MediaAsset[] = [
  {
    id: "core-founder-portrait",
    slug: "p-senthilbalaji-founder-scavex-ventures-naval-architect",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/p-senthilbalaji-founder-scavex-ventures-naval-architect.jpg",
    width: 1080,
    height: 1096,
    alt: "P. SenthilBalaji (SenthilBalaji P / P Senthil Balaji) — Founder & Managing Director of Scavex Ventures, Naval Architect (IIT Madras), and Principal Astrologer at josiyar.in",
    title: "P. SenthilBalaji (SenthilBalaji P) — Official Executive Portrait | Scavex Ventures & Josiyar.in",
    caption:
      "Official executive portrait of P. SenthilBalaji (SenthilBalaji P / P Senthil Balaji), Founder & Managing Director (CEO) of Scavex Ventures India Private Limited, Naval Architect associated with IIT Madras, and Principal Vedic Scientific Astrologer at josiyar.in in Udumalpet, Tamil Nadu.",
    category: "Executive Portrait",
    keywords: [
      ...BASE_ENTITY_KEYWORDS,
      "Naval Architect IIT Madras",
      "Josiyar.in Principal Astrologer",
      "The Guru of Kaliyuga",
      "Official Portrait",
    ],
    representativeOfPage: true,
  },
  {
    id: "core-ceo-portrait",
    slug: "senthilbalaji-p-scavex-ceo-official-portrait",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/senthilbalaji-p-scavex-ceo-official-portrait.jpg",
    width: 907,
    height: 920,
    alt: "SenthilBalaji P (P. SenthilBalaji) — Scavex Ventures Chief Executive Officer and Managing Director official portrait",
    title: "SenthilBalaji P (P. SenthilBalaji) — Scavex Ventures CEO Official Portrait",
    caption:
      "Official corporate leadership portrait of SenthilBalaji P (P. SenthilBalaji), Chief Executive Officer and Managing Director of Scavex Ventures India Private Limited (CIN: U24290TZ2020PTC035201).",
    category: "Executive Portrait",
    keywords: [
      ...BASE_ENTITY_KEYWORDS,
      "Scavex Managing Director",
      "Executive Portrait",
      "U24290TZ2020PTC035201",
    ],
    representativeOfPage: true,
  },
  {
    id: "core-executive-consulting",
    slug: "senthilbalaji-p-executive-consulting-scavex",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/senthilbalaji-p-executive-consulting-scavex.jpg",
    width: 860,
    height: 574,
    alt: "P. SenthilBalaji (SenthilBalaji P) executive consulting and corporate governance at Scavex Ventures India Private Limited",
    title: "P. SenthilBalaji — Executive Consulting & Corporate Strategy at Scavex Ventures",
    caption:
      "P. SenthilBalaji (SenthilBalaji P) directing multi-sector corporate consulting, institutional governance, and business advisory across Scavex Ventures' 26 commercial divisions.",
    category: "Corporate & Scavex",
    keywords: [
      ...BASE_ENTITY_KEYWORDS,
      "Corporate Consulting",
      "Business Strategy",
      "26 Commercial Divisions",
      "CRM Business Solution & Traders",
    ],
  },
  {
    id: "core-rv-sindhu-sadhana",
    slug: "p-senthilbalaji-rv-sindhu-sadhana-maritime-engineering",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/p-senthilbalaji-rv-sindhu-sadhana-maritime-engineering.jpg",
    width: 860,
    height: 484,
    alt: "P. SenthilBalaji marine engineering and RV Sindhu Sadhana (IMO 9608855) CSIR-NIO Goa oceanographic vessel supervision",
    title: "P. SenthilBalaji — RV Sindhu Sadhana (IMO 9608855) & Naval Architecture Engineering",
    caption:
      "Maritime engineering record of P. SenthilBalaji (SenthilBalaji P): Mechanical Engineer and Naval Architect (IIT Madras coursework), Design Engineer at Vik-Sandvik (Wärtsilä), and Owner's Representative for Government of India CSIR-NIO Goa research vessel RV Sindhu Sadhana (IMO 9608855).",
    category: "Maritime & Engineering",
    keywords: [
      ...BASE_ENTITY_KEYWORDS,
      "RV Sindhu Sadhana",
      "IMO 9608855",
      "CSIR-NIO Goa",
      "Naval Architect",
      "IIT Madras",
      "Vik-Sandvik Ship Design",
      "Wärtsilä",
      "Marine Engineering",
      "Shipbuilding",
    ],
  },
  {
    id: "core-josiyar-vedic-heritage",
    slug: "p-senthilbalaji-vedic-astrology-josiyar-heritage",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/p-senthilbalaji-vedic-astrology-josiyar-heritage.jpg",
    width: 860,
    height: 688,
    alt: "Classical Siddhar Boghar Vedic astrology, Numerology, Prasanna and Vasthu Shastra guidance by P. SenthilBalaji at josiyar.in",
    title: "P. SenthilBalaji — Josiyar.in Vedic Scientific Astrology & Siddhar Boghar Lineage",
    caption:
      "Traditional Vedic Scientific Astrology, Numerology, Prasanna Astrology, Gemology, and non-demolition Vasthu Shastra guided by P. SenthilBalaji (SenthilBalaji P) at josiyar.in ('The Guru of Kaliyuga') in the Siddhar Boghar lineage.",
    category: "Vedic & Spiritual",
    keywords: [
      ...BASE_ENTITY_KEYWORDS,
      "josiyar.in",
      "The Guru of Kaliyuga",
      "Vedic Scientific Astrology",
      "Siddhar Boghar",
      "Sukrachariyar",
      "Vedic Numerology",
      "Prasanna Astrology",
      "Vasthu Shastra",
      "Gemology",
    ],
  },
  {
    id: "core-scavex-hq",
    slug: "scavex-ventures-p-senthilbalaji-corporate-hq",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/scavex-ventures-p-senthilbalaji-corporate-hq.jpg",
    width: 920,
    height: 612,
    alt: "Scavex Ventures India Private Limited corporate headquarters led by P. SenthilBalaji in Udumalpet, Tamil Nadu",
    title: "Scavex Ventures India Private Limited Corporate Headquarters — Udumalpet, Tamil Nadu",
    caption:
      "Corporate headquarters identity of Scavex Ventures India Private Limited (CIN: U24290TZ2020PTC035201), founded by P. SenthilBalaji in Udumalpet, Tirupur District, Tamil Nadu.",
    category: "Corporate & Scavex",
    keywords: [
      ...BASE_ENTITY_KEYWORDS,
      "Scavex Headquarters",
      "Tirupur",
      "U24290TZ2020PTC035201",
      "ROC Coimbatore",
    ],
  },
  {
    id: "core-scavex-emblem",
    slug: "scavex-emblem",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/scavex-emblem.jpg",
    width: 920,
    height: 920,
    alt: "Scavex Ventures India Private Limited official corporate emblem founded by P. SenthilBalaji",
    title: "Scavex Ventures Official Corporate Emblem — Founded by P. SenthilBalaji",
    caption:
      "Official institutional emblem of Scavex Ventures India Private Limited, the Versatile Multi-Vision Company founded by P. SenthilBalaji (SenthilBalaji P).",
    category: "Corporate & Scavex",
    keywords: [
      ...BASE_ENTITY_KEYWORDS,
      "Scavex Emblem",
      "Scavex Logo",
      "Versatile Multi-Vision Company",
    ],
  },
  {
    id: "core-scavex-logo",
    slug: "scavex-logo",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/scavex-logo.png",
    width: 640,
    height: 200,
    alt: "Scavex Ventures India Private Limited official logo — founded by P. SenthilBalaji (SenthilBalaji P)",
    title: "Scavex Ventures India Private Limited Official Logo",
    caption:
      "Official wordmark and logo of Scavex Ventures India Private Limited, incorporated December 16, 2020 by Founder & Managing Director P. SenthilBalaji.",
    category: "Corporate & Scavex",
    keywords: [...BASE_ENTITY_KEYWORDS, "Scavex Logo", "Scavex Brand Mark"],
  },
  {
    id: "core-scavex-icon",
    slug: "scavex-icon",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/scavex-icon.png",
    width: 192,
    height: 192,
    alt: "P. SenthilBalaji Scavex Ventures official corporate mark icon",
    title: "Scavex Ventures Official Corporate Icon — P. SenthilBalaji",
    caption:
      "Official corporate monogram icon of Scavex Ventures India Private Limited founded by P. SenthilBalaji.",
    category: "Corporate & Scavex",
    keywords: [...BASE_ENTITY_KEYWORDS, "Scavex Icon", "Corporate Mark"],
  },
  {
    id: "core-josiyar-logo",
    slug: "josiyar-logo",
    location: "Udumalpet, Tamil Nadu, India",
    src: "/images/josiyar-logo.png",
    width: 1703,
    height: 667,
    alt: "Josiyar.in official logo — The Guru of Kaliyuga Vedic Astrology platform led by P. SenthilBalaji (SenthilBalaji P)",
    title: "Josiyar.in Official Logo — Vedic Scientific Astrology by P. SenthilBalaji",
    caption:
      "Official logo of Josiyar.in ('The Guru of Kaliyuga'), the Vedic Scientific Astrology and spiritual consultation platform founded and led by Principal Astrologer P. SenthilBalaji under Scavex Ventures.",
    category: "Vedic & Spiritual",
    keywords: [
      ...BASE_ENTITY_KEYWORDS,
      "josiyar.in",
      "Josiyar Logo",
      "The Guru of Kaliyuga",
      "Vedic Astrology",
    ],
  },
];

interface RawGalleryItem {
  id: string;
  slug: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

const RAW_GALLERY_ITEMS: RawGalleryItem[] = [
  { id: "g-01", slug: "p-senthilbalaji-literary-academic-event", src: "/images/gallery/p-senthilbalaji-literary-academic-event.jpg", alt: "P. SenthilBalaji (SenthilBalaji P) at literary and academic event", width: 1200, height: 799 },
  { id: "g-02", slug: "p-senthilbalaji-traditional-temple-gathering", src: "/images/gallery/p-senthilbalaji-traditional-temple-gathering.jpg", alt: "P. SenthilBalaji at traditional temple gathering", width: 959, height: 1200 },
  { id: "g-03", slug: "senthilbalaji-p-formal-conference-address", src: "/images/gallery/senthilbalaji-p-formal-conference-address.jpg", alt: "SenthilBalaji P attending formal conference", width: 960, height: 1200 },
  { id: "g-04", slug: "p-senthilbalaji-institutional-meeting-colleague", src: "/images/gallery/p-senthilbalaji-institutional-meeting-colleague.jpg", alt: "P. SenthilBalaji with colleague at institutional meeting", width: 899, height: 1200 },
  { id: "g-05", slug: "p-senthilbalaji-public-event-tamil-nadu", src: "/images/gallery/p-senthilbalaji-public-event-tamil-nadu.jpg", alt: "P. SenthilBalaji at public event in Tamil Nadu", width: 885, height: 1200 },
  { id: "g-06", slug: "senthilbalaji-p-executive-domestic-travel", src: "/images/gallery/senthilbalaji-p-executive-domestic-travel.jpg", alt: "SenthilBalaji P during domestic flight travel", width: 1200, height: 900 },
  { id: "g-07", slug: "p-senthilbalaji-vik-sandvik-marine-engineering-polo", src: "/images/gallery/p-senthilbalaji-vik-sandvik-marine-engineering-polo.jpg", alt: "P. SenthilBalaji in Vik-Sandvik marine engineering polo by the sea", width: 787, height: 1200 },
  { id: "g-08", slug: "p-senthilbalaji-cricket-stadium-sports", src: "/images/gallery/p-senthilbalaji-cricket-stadium-sports.jpg", alt: "P. SenthilBalaji at cricket stadium", width: 1080, height: 1440 },
  { id: "g-09", slug: "p-senthilbalaji-formal-studio-executive-portrait", src: "/images/gallery/p-senthilbalaji-formal-studio-executive-portrait.jpg", alt: "P. SenthilBalaji formal studio portrait", width: 1200, height: 800 },
  { id: "g-10", slug: "p-senthilbalaji-naval-architect-cad-workstation", src: "/images/gallery/p-senthilbalaji-naval-architect-cad-workstation.jpg", alt: "P. SenthilBalaji at CAD ship design engineering workstation", width: 1200, height: 915 },
  { id: "g-11", slug: "p-senthilbalaji-industry-colleagues-meeting", src: "/images/gallery/p-senthilbalaji-industry-colleagues-meeting.jpg", alt: "P. SenthilBalaji with industry colleagues", width: 1200, height: 675 },
  { id: "g-12", slug: "senthilbalaji-p-evening-public-event", src: "/images/gallery/senthilbalaji-p-evening-public-event.jpg", alt: "SenthilBalaji P at evening event", width: 1080, height: 1440 },
  { id: "g-13", slug: "p-senthilbalaji-corporate-associate-meeting", src: "/images/gallery/p-senthilbalaji-corporate-associate-meeting.jpg", alt: "P. SenthilBalaji with associate", width: 1200, height: 900 },
  { id: "g-14", slug: "senthilbalaji-p-executive-colleague-discussion", src: "/images/gallery/senthilbalaji-p-executive-colleague-discussion.jpg", alt: "SenthilBalaji P with colleague", width: 1200, height: 900 },
  { id: "g-15", slug: "p-senthilbalaji-scavex-formal-office-meeting", src: "/images/gallery/p-senthilbalaji-scavex-formal-office-meeting.jpg", alt: "P. SenthilBalaji at formal office meeting", width: 1080, height: 1440 },
  { id: "g-16", slug: "senthilbalaji-p-bharathiyar-polo-shirt-outdoors", src: "/images/gallery/senthilbalaji-p-bharathiyar-polo-shirt-outdoors.jpg", alt: "P. SenthilBalaji in Bharathiyar polo shirt outdoors", width: 697, height: 1200 },
  { id: "g-17", slug: "p-senthilbalaji-dslr-camera-traditional-veshti", src: "/images/gallery/p-senthilbalaji-dslr-camera-traditional-veshti.jpg", alt: "P. SenthilBalaji with DSLR camera in traditional veshti", width: 1080, height: 1350 },
  { id: "g-18", slug: "p-senthilbalaji-interacting-children-community-event", src: "/images/gallery/p-senthilbalaji-interacting-children-community-event.jpg", alt: "P. SenthilBalaji interacting with children at community event", width: 1200, height: 900 },
  { id: "g-19", slug: "p-senthilbalaji-formal-navy-blazer-executive-portrait", src: "/images/gallery/p-senthilbalaji-formal-navy-blazer-executive-portrait.jpg", alt: "P. SenthilBalaji formal navy blazer executive portrait", width: 933, height: 1200 },
  { id: "g-20", slug: "senthilbalaji-p-spiritual-cultural-acquaintance", src: "/images/gallery/senthilbalaji-p-spiritual-cultural-acquaintance.jpg", alt: "P. SenthilBalaji with spiritual and cultural acquaintance", width: 1200, height: 900 },
  { id: "g-21", slug: "p-senthilbalaji-beige-blazer-formal-attire", src: "/images/gallery/p-senthilbalaji-beige-blazer-formal-attire.jpg", alt: "P. SenthilBalaji in beige blazer formal attire", width: 960, height: 1200 },
  { id: "g-22", slug: "p-senthilbalaji-swimming-outdoor-pool", src: "/images/gallery/p-senthilbalaji-swimming-outdoor-pool.jpg", alt: "P. SenthilBalaji swimming in outdoor pool", width: 1080, height: 1440 },
  { id: "g-23", slug: "p-senthilbalaji-cricketer-hotel-lobby", src: "/images/gallery/p-senthilbalaji-cricketer-hotel-lobby.jpg", alt: "P. SenthilBalaji with cricketer at hotel lobby", width: 1080, height: 1440 },
  { id: "g-24", slug: "senthilbalaji-p-temple-visit-elder", src: "/images/gallery/senthilbalaji-p-temple-visit-elder.jpg", alt: "P. SenthilBalaji at temple visit with elder", width: 640, height: 1385 },
  { id: "g-25", slug: "p-senthilbalaji-official-office-meeting", src: "/images/gallery/p-senthilbalaji-official-office-meeting.jpg", alt: "P. SenthilBalaji at official office meeting", width: 1200, height: 554 },
  { id: "g-26", slug: "p-senthilbalaji-cream-three-piece-suit", src: "/images/gallery/p-senthilbalaji-cream-three-piece-suit.jpg", alt: "P. SenthilBalaji in cream three-piece suit", width: 593, height: 1553 },
  { id: "g-27", slug: "p-senthilbalaji-family-residence", src: "/images/gallery/p-senthilbalaji-family-residence.jpg", alt: "P. SenthilBalaji with family at residence", width: 1200, height: 554 },
  { id: "g-28", slug: "senthilbalaji-p-greeting-traditional-namaste", src: "/images/gallery/senthilbalaji-p-greeting-traditional-namaste.jpg", alt: "P. SenthilBalaji greeting with traditional namaste", width: 1080, height: 1440 },
  { id: "g-29", slug: "p-senthilbalaji-orange-marine-safety-coveralls-shipyard", src: "/images/gallery/p-senthilbalaji-orange-marine-safety-coveralls-shipyard.jpg", alt: "P. SenthilBalaji in orange marine safety coveralls at shipyard", width: 1200, height: 1002 },
  { id: "g-30", slug: "p-senthilbalaji-greeting-actor-vijay-sethupathi-stage", src: "/images/gallery/p-senthilbalaji-greeting-actor-vijay-sethupathi-stage.jpg", alt: "P. SenthilBalaji greeting actor Vijay Sethupathi on stage", width: 800, height: 1200 },
  { id: "g-31", slug: "p-senthilbalaji-colleague-outdoors", src: "/images/gallery/p-senthilbalaji-colleague-outdoors.jpg", alt: "P. SenthilBalaji with colleague outdoors", width: 758, height: 1200 },
  { id: "g-32", slug: "senthilbalaji-p-actor-vijay-sethupathi-event", src: "/images/gallery/senthilbalaji-p-actor-vijay-sethupathi-event.jpg", alt: "P. SenthilBalaji with actor Vijay Sethupathi at event", width: 800, height: 1200 },
  { id: "g-33", slug: "p-senthilbalaji-traditional-veshti-praying-under-sacred-tree", src: "/images/gallery/p-senthilbalaji-traditional-veshti-praying-under-sacred-tree.jpg", alt: "P. SenthilBalaji in traditional veshti praying under sacred tree", width: 1080, height: 1440 },
  { id: "g-34", slug: "p-senthilbalaji-tejasvi-surya-public-gathering", src: "/images/gallery/p-senthilbalaji-tejasvi-surya-public-gathering.jpg", alt: "P. SenthilBalaji with Tejasvi Surya at public gathering", width: 1200, height: 676 },
  { id: "g-35", slug: "p-senthilbalaji-presenting-book-temple", src: "/images/gallery/p-senthilbalaji-presenting-book-temple.jpg", alt: "P. SenthilBalaji presenting book at temple", width: 1080, height: 1919 },
  { id: "g-36", slug: "senthilbalaji-p-presenting-book-tejasvi-surya", src: "/images/gallery/senthilbalaji-p-presenting-book-tejasvi-surya.jpg", alt: "P. SenthilBalaji presenting book to Tejasvi Surya", width: 1080, height: 1919 },
  { id: "g-37", slug: "p-senthilbalaji-presenting-book-vijay-sethupathi", src: "/images/gallery/p-senthilbalaji-presenting-book-vijay-sethupathi.jpg", alt: "P. SenthilBalaji presenting book to Vijay Sethupathi", width: 720, height: 1280 },
  { id: "g-38", slug: "p-senthilbalaji-speaking-public-demonstration", src: "/images/gallery/p-senthilbalaji-speaking-public-demonstration.jpg", alt: "P. SenthilBalaji speaking at public demonstration", width: 586, height: 1573 },
  { id: "g-39", slug: "p-senthilbalaji-showing-inked-finger-after-voting", src: "/images/gallery/p-senthilbalaji-showing-inked-finger-after-voting.jpg", alt: "P. SenthilBalaji showing inked finger after voting", width: 900, height: 1600 },
  { id: "g-40", slug: "senthilbalaji-p-community-outreach-distribution", src: "/images/gallery/senthilbalaji-p-community-outreach-distribution.jpg", alt: "P. SenthilBalaji during community outreach distribution", width: 900, height: 1200 },
  { id: "g-41", slug: "p-senthilbalaji-standing-beside-shrine-outdoors", src: "/images/gallery/p-senthilbalaji-standing-beside-shrine-outdoors.jpg", alt: "P. SenthilBalaji standing beside shrine outdoors", width: 1200, height: 670 },
  { id: "g-42", slug: "p-senthilbalaji-office-magazine-thiruvalluvar-statue", src: "/images/gallery/p-senthilbalaji-office-magazine-thiruvalluvar-statue.jpg", alt: "P. SenthilBalaji in office with magazine and Thiruvalluvar statue", width: 1200, height: 900 },
  { id: "g-43", slug: "p-senthilbalaji-full-length-studio-portrait-traditional-veshti", src: "/images/gallery/p-senthilbalaji-full-length-studio-portrait-traditional-veshti.jpg", alt: "P. SenthilBalaji full-length studio portrait in traditional veshti", width: 1080, height: 1620 },
  { id: "g-44", slug: "senthilbalaji-p-c-p-radhakrishnan-public-event", src: "/images/gallery/senthilbalaji-p-c-p-radhakrishnan-public-event.jpg", alt: "P. SenthilBalaji with C. P. Radhakrishnan at public event", width: 900, height: 1200 },
  { id: "g-45", slug: "p-senthilbalaji-traditional-veshti-aboard-flight", src: "/images/gallery/p-senthilbalaji-traditional-veshti-aboard-flight.jpg", alt: "P. SenthilBalaji in traditional veshti aboard flight", width: 1080, height: 1440 },
  { id: "g-46", slug: "p-senthilbalaji-birthday-celebration", src: "/images/gallery/p-senthilbalaji-birthday-celebration.jpg", alt: "P. SenthilBalaji at birthday celebration", width: 900, height: 1200 },
  { id: "g-47", slug: "p-senthilbalaji-senior-leader-white-attire", src: "/images/gallery/p-senthilbalaji-senior-leader-white-attire.jpg", alt: "P. SenthilBalaji with senior leader in white attire", width: 900, height: 1200 },
  { id: "g-48", slug: "senthilbalaji-p-young-guest-restaurant", src: "/images/gallery/senthilbalaji-p-young-guest-restaurant.jpg", alt: "P. SenthilBalaji with young guest at restaurant", width: 900, height: 1200 },
  { id: "g-49", slug: "p-senthilbalaji-swimming-pool", src: "/images/gallery/p-senthilbalaji-swimming-pool.jpg", alt: "P. SenthilBalaji swimming in pool", width: 1192, height: 1200 },
  { id: "g-50", slug: "p-senthilbalaji-executive-director-vijay-sethupathi-scavex-ventures-plaque", src: "/images/gallery/p-senthilbalaji-executive-director-vijay-sethupathi-scavex-ventures-plaque.jpg", alt: "Sree SenthilBalaji Executive Director with Vijay Sethupathi Scavex Ventures plaque", width: 985, height: 1200 },
  { id: "g-51", slug: "p-senthilbalaji-tamil-press-article-featuring-p-senthilbalaji-scavex", src: "/images/gallery/p-senthilbalaji-tamil-press-article-featuring-p-senthilbalaji-scavex.jpg", alt: "Tamil press article featuring P. SenthilBalaji and Scavex Ventures", width: 1080, height: 1272 },
  { id: "g-52", slug: "senthilbalaji-p-welcoming-international-guests-airport", src: "/images/gallery/senthilbalaji-p-welcoming-international-guests-airport.jpg", alt: "P. SenthilBalaji welcoming international guests at airport", width: 1200, height: 900 },
  { id: "g-53", slug: "p-senthilbalaji-associate-traditional-veshti", src: "/images/gallery/p-senthilbalaji-associate-traditional-veshti.jpg", alt: "P. SenthilBalaji with associate in traditional veshti", width: 1080, height: 1440 },
  { id: "g-54", slug: "p-senthilbalaji-submitting-official-documents-government-office", src: "/images/gallery/p-senthilbalaji-submitting-official-documents-government-office.jpg", alt: "P. SenthilBalaji submitting official documents at government office", width: 1200, height: 900 },
  { id: "g-55", slug: "p-senthilbalaji-dual-monitor-marine-cad-engineering-desk", src: "/images/gallery/p-senthilbalaji-dual-monitor-marine-cad-engineering-desk.jpg", alt: "P. SenthilBalaji at dual-monitor marine CAD engineering desk", width: 1200, height: 916 },
  { id: "g-56", slug: "senthilbalaji-p-white-sportswear-outdoors", src: "/images/gallery/senthilbalaji-p-white-sportswear-outdoors.jpg", alt: "P. SenthilBalaji in white sportswear outdoors", width: 1200, height: 900 },
  { id: "g-57", slug: "p-senthilbalaji-orange-safety-coveralls-shipyard", src: "/images/gallery/p-senthilbalaji-orange-safety-coveralls-shipyard.jpg", alt: "P. SenthilBalaji in orange safety coveralls at shipyard", width: 900, height: 1200 },
  { id: "g-58", slug: "p-senthilbalaji-addressing-pollachi-literary-gathering", src: "/images/gallery/p-senthilbalaji-addressing-pollachi-literary-gathering.jpg", alt: "P. SenthilBalaji addressing Pollachi literary gathering", width: 1200, height: 900 },
  { id: "g-59", slug: "p-senthilbalaji-presenting-corporate-conference-room", src: "/images/gallery/p-senthilbalaji-presenting-corporate-conference-room.jpg", alt: "P. SenthilBalaji presenting at corporate conference room", width: 1200, height: 900 },
  { id: "g-60", slug: "senthilbalaji-p-close-up-portrait", src: "/images/gallery/senthilbalaji-p-close-up-portrait.jpg", alt: "P. SenthilBalaji close-up portrait", width: 1200, height: 1200 },
  { id: "g-61", slug: "p-senthilbalaji-formal-portrait", src: "/images/gallery/p-senthilbalaji-formal-portrait.jpg", alt: "P. SenthilBalaji formal portrait", width: 1200, height: 800 },
  { id: "g-62", slug: "p-senthilbalaji-receiving-award-polytechnic-college", src: "/images/gallery/p-senthilbalaji-receiving-award-polytechnic-college.jpg", alt: "P. SenthilBalaji receiving award at Polytechnic college", width: 1200, height: 793 },
  { id: "g-63", slug: "p-senthilbalaji-speaking-pollachi-literary-forum", src: "/images/gallery/p-senthilbalaji-speaking-pollachi-literary-forum.jpg", alt: "P. SenthilBalaji speaking at Pollachi literary forum", width: 1200, height: 900 },
  { id: "g-64", slug: "senthilbalaji-p-holding-pencil-sketch-portrait-artist", src: "/images/gallery/senthilbalaji-p-holding-pencil-sketch-portrait-artist.jpg", alt: "P. SenthilBalaji holding pencil sketch portrait with artist", width: 675, height: 1200 },
  { id: "g-65", slug: "p-senthilbalaji-cricket-team-whites", src: "/images/gallery/p-senthilbalaji-cricket-team-whites.jpg", alt: "P. SenthilBalaji with cricket team in whites", width: 1200, height: 900 },
  { id: "g-66", slug: "p-senthilbalaji-agricultural-farm", src: "/images/gallery/p-senthilbalaji-agricultural-farm.jpg", alt: "P. SenthilBalaji at agricultural farm", width: 901, height: 1200 },
  { id: "g-67", slug: "p-senthilbalaji-speaking-ace-pollachi-literary-event", src: "/images/gallery/p-senthilbalaji-speaking-ace-pollachi-literary-event.jpg", alt: "P. SenthilBalaji speaking at ACE Pollachi literary event", width: 1200, height: 900 },
  { id: "g-68", slug: "senthilbalaji-p-performing-stage-traditional-drama", src: "/images/gallery/senthilbalaji-p-performing-stage-traditional-drama.jpg", alt: "P. SenthilBalaji performing on stage in traditional drama", width: 1200, height: 710 },
  { id: "g-69", slug: "p-senthilbalaji-visiting-temple", src: "/images/gallery/p-senthilbalaji-visiting-temple.jpg", alt: "P. SenthilBalaji visiting temple", width: 1080, height: 1922 },
  { id: "g-70", slug: "p-senthilbalaji-addressing-tamil-writers-association", src: "/images/gallery/p-senthilbalaji-addressing-tamil-writers-association.jpg", alt: "P. SenthilBalaji addressing Tamil writers association", width: 1200, height: 892 },
  { id: "g-71", slug: "p-senthilbalaji-speaking-pollachi-literary-release", src: "/images/gallery/p-senthilbalaji-speaking-pollachi-literary-release.jpg", alt: "P. SenthilBalaji speaking at Pollachi literary release", width: 1200, height: 900 },
  { id: "g-72", slug: "senthilbalaji-p-cricket-teammate-ground", src: "/images/gallery/senthilbalaji-p-cricket-teammate-ground.jpg", alt: "P. SenthilBalaji with cricket teammate on ground", width: 1200, height: 900 },
  { id: "g-73", slug: "p-senthilbalaji-speaking-pollachi-literary-release-2", src: "/images/gallery/p-senthilbalaji-speaking-pollachi-literary-release-2.jpg", alt: "P. SenthilBalaji speaking at Pollachi literary release", width: 1200, height: 900 },
  { id: "g-74", slug: "p-senthilbalaji-performing-stage-traditional-drama", src: "/images/gallery/p-senthilbalaji-performing-stage-traditional-drama.jpg", alt: "P. SenthilBalaji performing on stage in traditional drama", width: 1200, height: 710 },
  { id: "g-75", slug: "p-senthilbalaji-visiting-temple-2", src: "/images/gallery/p-senthilbalaji-visiting-temple-2.jpg", alt: "P. SenthilBalaji visiting temple", width: 1080, height: 1922 },
  { id: "g-76", slug: "senthilbalaji-p-addressing-tamil-writers-association", src: "/images/gallery/senthilbalaji-p-addressing-tamil-writers-association.jpg", alt: "P. SenthilBalaji addressing Tamil writers association", width: 1200, height: 892 },
  { id: "g-77", slug: "p-senthilbalaji-public-gathering", src: "/images/gallery/p-senthilbalaji-public-gathering.jpg", alt: "P. SenthilBalaji at public gathering", width: 886, height: 1269 },
  { id: "g-78", slug: "p-senthilbalaji-colleague-outdoors-2", src: "/images/gallery/p-senthilbalaji-colleague-outdoors-2.jpg", alt: "P. SenthilBalaji with colleague outdoors", width: 1200, height: 900 },
  { id: "g-79", slug: "p-senthilbalaji-senior-leader-residence", src: "/images/gallery/p-senthilbalaji-senior-leader-residence.jpg", alt: "P. SenthilBalaji with senior leader at residence", width: 1080, height: 1440 },
  { id: "g-80", slug: "senthilbalaji-p-dignitary", src: "/images/gallery/senthilbalaji-p-dignitary.jpg", alt: "P. SenthilBalaji with dignitary", width: 1200, height: 1092 },
  { id: "g-81", slug: "p-senthilbalaji-associate-public-event", src: "/images/gallery/p-senthilbalaji-associate-public-event.jpg", alt: "P. SenthilBalaji with associate at public event", width: 852, height: 1440 },
  { id: "g-82", slug: "p-senthilbalaji-outdoors-air-rifle", src: "/images/gallery/p-senthilbalaji-outdoors-air-rifle.jpg", alt: "P. SenthilBalaji outdoors with air rifle", width: 1200, height: 675 },
  { id: "g-83", slug: "p-senthilbalaji-agricultural-field", src: "/images/gallery/p-senthilbalaji-agricultural-field.jpg", alt: "P. SenthilBalaji at agricultural field", width: 810, height: 1440 },
  { id: "g-84", slug: "senthilbalaji-p-motorcycle-showing-inked-finger-after-voting", src: "/images/gallery/senthilbalaji-p-motorcycle-showing-inked-finger-after-voting.jpg", alt: "P. SenthilBalaji on motorcycle showing inked finger after voting", width: 1200, height: 1200 },
  { id: "g-85", slug: "p-senthilbalaji-speaking-cauvery-public-rally", src: "/images/gallery/p-senthilbalaji-speaking-cauvery-public-rally.jpg", alt: "P. SenthilBalaji speaking at Cauvery public rally", width: 1200, height: 678 },
  { id: "g-86", slug: "p-senthilbalaji-colleague-community-hall", src: "/images/gallery/p-senthilbalaji-colleague-community-hall.jpg", alt: "P. SenthilBalaji with colleague at community hall", width: 1200, height: 900 },
  { id: "g-87", slug: "p-senthilbalaji-receiving-book-vivekanandar-arangam-tamil-literary-event", src: "/images/gallery/p-senthilbalaji-receiving-book-vivekanandar-arangam-tamil-literary-event.jpg", alt: "P. SenthilBalaji receiving book at Vivekanandar Arangam Tamil literary event", width: 720, height: 540 },
  { id: "g-88", slug: "senthilbalaji-p-colleague-outdoors-evening", src: "/images/gallery/senthilbalaji-p-colleague-outdoors-evening.jpg", alt: "P. SenthilBalaji with colleague outdoors in the evening", width: 1032, height: 774 },
  { id: "g-89", slug: "p-senthilbalaji-childhood-receiving-award-school", src: "/images/gallery/p-senthilbalaji-childhood-receiving-award-school.jpg", alt: "P. SenthilBalaji in childhood receiving award at school", width: 720, height: 530 },
  { id: "g-90", slug: "p-senthilbalaji-dignitary-indoor-gathering", src: "/images/gallery/p-senthilbalaji-dignitary-indoor-gathering.jpg", alt: "P. SenthilBalaji with dignitary at indoor gathering", width: 982, height: 894 },
  { id: "g-91", slug: "p-senthilbalaji-associate-public-event-2", src: "/images/gallery/p-senthilbalaji-associate-public-event-2.jpg", alt: "P. SenthilBalaji with associate at public event", width: 886, height: 1269 },
  { id: "g-92", slug: "senthilbalaji-p-senior-leader-indoors", src: "/images/gallery/senthilbalaji-p-senior-leader-indoors.jpg", alt: "P. SenthilBalaji with senior leader indoors", width: 982, height: 1639 },
  { id: "g-93", slug: "p-senthilbalaji-senior-leader-residence-2", src: "/images/gallery/p-senthilbalaji-senior-leader-residence-2.jpg", alt: "P. SenthilBalaji with senior leader at residence", width: 1080, height: 1440 },
  { id: "g-94", slug: "p-senthilbalaji-agricultural-field-2", src: "/images/gallery/p-senthilbalaji-agricultural-field-2.jpg", alt: "P. SenthilBalaji at agricultural field", width: 540, height: 960 },
  { id: "g-95", slug: "p-senthilbalaji-senior-leader-colleague-public-event", src: "/images/gallery/p-senthilbalaji-senior-leader-colleague-public-event.jpg", alt: "P. SenthilBalaji with senior leader and colleague at public event", width: 994, height: 1279 },
  { id: "g-96", slug: "senthilbalaji-p-associate-indoors", src: "/images/gallery/senthilbalaji-p-associate-indoors.jpg", alt: "P. SenthilBalaji with associate indoors", width: 1080, height: 1536 },
  { id: "g-97", slug: "p-senthilbalaji-aboard-domestic-flight-traditional-veshti", src: "/images/gallery/p-senthilbalaji-aboard-domestic-flight-traditional-veshti.jpg", alt: "P. SenthilBalaji aboard domestic flight in traditional veshti", width: 1080, height: 1439 },
  { id: "g-98", slug: "p-senthilbalaji-colleague-public-gathering", src: "/images/gallery/p-senthilbalaji-colleague-public-gathering.jpg", alt: "P. SenthilBalaji with colleague at public gathering", width: 852, height: 1440 },
  { id: "g-99", slug: "p-senthilbalaji-orange-marine-safety-coveralls-hard-hat-shipyard", src: "/images/gallery/p-senthilbalaji-orange-marine-safety-coveralls-hard-hat-shipyard.jpg", alt: "P. SenthilBalaji in orange marine safety coveralls and hard hat at shipyard", width: 609, height: 597 },
  { id: "g-100", slug: "senthilbalaji-p-senior-leader-office", src: "/images/gallery/senthilbalaji-p-senior-leader-office.jpg", alt: "P. SenthilBalaji with senior leader in office", width: 960, height: 1280 },
  { id: "g-101", slug: "p-senthilbalaji-colleague-outdoors-evening", src: "/images/gallery/p-senthilbalaji-colleague-outdoors-evening.jpg", alt: "P. SenthilBalaji with colleague outdoors in the evening", width: 1080, height: 810 },
  { id: "g-102", slug: "p-senthilbalaji-television-studio-stage", src: "/images/gallery/p-senthilbalaji-television-studio-stage.jpg", alt: "P. SenthilBalaji at television studio stage", width: 1080, height: 810 },
  { id: "g-103", slug: "p-senthilbalaji-guest-television-studio", src: "/images/gallery/p-senthilbalaji-guest-television-studio.jpg", alt: "P. SenthilBalaji with guest at television studio", width: 1080, height: 810 },
  { id: "g-104", slug: "senthilbalaji-p-television-host-studio", src: "/images/gallery/senthilbalaji-p-television-host-studio.jpg", alt: "P. SenthilBalaji with television host at studio", width: 1080, height: 810 },
  { id: "g-105", slug: "p-senthilbalaji-presenting-memento-college-office", src: "/images/gallery/p-senthilbalaji-presenting-memento-college-office.jpg", alt: "P. SenthilBalaji presenting memento in college office", width: 1080, height: 810 },
  { id: "g-106", slug: "p-senthilbalaji-dignitary-temple", src: "/images/gallery/p-senthilbalaji-dignitary-temple.jpg", alt: "P. SenthilBalaji with dignitary at temple", width: 880, height: 1327 },
  { id: "g-107", slug: "p-senthilbalaji-speaking-ngm-college-tamil-literary-event", src: "/images/gallery/p-senthilbalaji-speaking-ngm-college-tamil-literary-event.jpg", alt: "P. SenthilBalaji speaking at NGM College Tamil literary event", width: 720, height: 540 },
  { id: "g-108", slug: "senthilbalaji-p-addressing-pollachi-literary-release-ngm-college", src: "/images/gallery/senthilbalaji-p-addressing-pollachi-literary-release-ngm-college.jpg", alt: "P. SenthilBalaji addressing Pollachi literary release at NGM College", width: 1080, height: 810 },
  { id: "g-109", slug: "p-senthilbalaji-red-tvs-motorcycle", src: "/images/gallery/p-senthilbalaji-red-tvs-motorcycle.jpg", alt: "P. SenthilBalaji on red TVS motorcycle", width: 947, height: 1183 },
  { id: "g-110", slug: "p-senthilbalaji-front-bse-bombay-stock-exchange-tower-mumbai", src: "/images/gallery/p-senthilbalaji-front-bse-bombay-stock-exchange-tower-mumbai.jpg", alt: "P. SenthilBalaji in front of BSE Bombay Stock Exchange tower in Mumbai", width: 720, height: 540 },
  { id: "g-111", slug: "p-senthilbalaji-close-up-portrait", src: "/images/gallery/p-senthilbalaji-close-up-portrait.jpg", alt: "P. SenthilBalaji close-up portrait", width: 1080, height: 1440 },
  { id: "g-112", slug: "senthilbalaji-p-traditional-veshti-speaking-senior-leader", src: "/images/gallery/senthilbalaji-p-traditional-veshti-speaking-senior-leader.jpg", alt: "P. SenthilBalaji in traditional veshti speaking with senior leader", width: 720, height: 960 },
  { id: "g-113", slug: "p-senthilbalaji-spiritual-cultural-acquaintance-indoors", src: "/images/gallery/p-senthilbalaji-spiritual-cultural-acquaintance-indoors.jpg", alt: "P. SenthilBalaji with spiritual and cultural acquaintance indoors", width: 947, height: 1053 },
  { id: "g-114", slug: "p-senthilbalaji-receiving-trophy-school-annual-day", src: "/images/gallery/p-senthilbalaji-receiving-trophy-school-annual-day.jpg", alt: "P. SenthilBalaji receiving trophy at school annual day", width: 1080, height: 704 },
  { id: "g-115", slug: "p-senthilbalaji-receiving-academic-award-stage-school", src: "/images/gallery/p-senthilbalaji-receiving-academic-award-stage-school.jpg", alt: "P. SenthilBalaji receiving academic award on stage at school", width: 1080, height: 703 },
  { id: "g-116", slug: "senthilbalaji-p-speaking-tamil-news-media", src: "/images/gallery/senthilbalaji-p-speaking-tamil-news-media.jpg", alt: "P. SenthilBalaji speaking to Tamil news media", width: 672, height: 958 },
  { id: "g-117", slug: "p-senthilbalaji-international-maritime-engineering-colleague", src: "/images/gallery/p-senthilbalaji-international-maritime-engineering-colleague.jpg", alt: "P. SenthilBalaji with international maritime engineering colleague", width: 528, height: 1152 },
  { id: "g-118", slug: "p-senthilbalaji-institutional-office", src: "/images/gallery/p-senthilbalaji-institutional-office.jpg", alt: "P. SenthilBalaji at institutional office", width: 526, height: 922 },
  { id: "g-119", slug: "p-senthilbalaji-c-p-radhakrishnan", src: "/images/gallery/p-senthilbalaji-c-p-radhakrishnan.jpg", alt: "P. SenthilBalaji with C. P. Radhakrishnan", width: 512, height: 432 },
  { id: "g-120", slug: "senthilbalaji-p-relaxing-poolside", src: "/images/gallery/senthilbalaji-p-relaxing-poolside.jpg", alt: "P. SenthilBalaji relaxing by poolside", width: 1080, height: 1462 },
  { id: "g-121", slug: "p-senthilbalaji-senior-elder-residence", src: "/images/gallery/p-senthilbalaji-senior-elder-residence.jpg", alt: "P. SenthilBalaji with senior elder at residence", width: 1080, height: 810 },
  { id: "g-122", slug: "p-senthilbalaji-michael-hussey-chennai-super-kings-jersey", src: "/images/gallery/p-senthilbalaji-michael-hussey-chennai-super-kings-jersey.jpg", alt: "P. SenthilBalaji with Michael Hussey in Chennai Super Kings jersey", width: 1080, height: 828 },
  { id: "g-123", slug: "p-senthilbalaji-speaking-tamil-literary-forum", src: "/images/gallery/p-senthilbalaji-speaking-tamil-literary-forum.jpg", alt: "P. SenthilBalaji speaking at Tamil literary forum", width: 1080, height: 810 },
  { id: "g-124", slug: "senthilbalaji-p-outdoors-local-elder", src: "/images/gallery/senthilbalaji-p-outdoors-local-elder.jpg", alt: "P. SenthilBalaji outdoors with local elder", width: 1080, height: 1440 },
  { id: "g-125", slug: "p-senthilbalaji-cricketer-laxmipathy-balaji-hotel-lobby", src: "/images/gallery/p-senthilbalaji-cricketer-laxmipathy-balaji-hotel-lobby.jpg", alt: "P. SenthilBalaji with cricketer Laxmipathy Balaji at hotel lobby", width: 1080, height: 1440 },
  { id: "g-126", slug: "p-senthilbalaji-agricultural-farm-windmills-background", src: "/images/gallery/p-senthilbalaji-agricultural-farm-windmills-background.jpg", alt: "P. SenthilBalaji at agricultural farm with windmills in background", width: 1080, height: 1440 },
  { id: "g-127", slug: "p-senthilbalaji-speaking-tamil-literary-gathering", src: "/images/gallery/p-senthilbalaji-speaking-tamil-literary-gathering.jpg", alt: "P. SenthilBalaji speaking at Tamil literary gathering", width: 1080, height: 810 },
  { id: "g-128", slug: "senthilbalaji-p-cream-three-piece-suit", src: "/images/gallery/senthilbalaji-p-cream-three-piece-suit.jpg", alt: "P. SenthilBalaji in cream three-piece suit", width: 593, height: 1553 },
  { id: "g-129", slug: "p-senthilbalaji-receiving-certificate-official-office", src: "/images/gallery/p-senthilbalaji-receiving-certificate-official-office.jpg", alt: "P. SenthilBalaji receiving certificate at official office", width: 1080, height: 499 },
  { id: "g-130", slug: "p-senthilbalaji-working-office-computer-workstation", src: "/images/gallery/p-senthilbalaji-working-office-computer-workstation.jpg", alt: "P. SenthilBalaji working at office computer workstation", width: 1080, height: 963 },
  { id: "g-131", slug: "p-senthilbalaji-addressing-pollachi-literary-circle", src: "/images/gallery/p-senthilbalaji-addressing-pollachi-literary-circle.jpg", alt: "P. SenthilBalaji addressing Pollachi literary circle", width: 720, height: 481 },
  { id: "g-132", slug: "senthilbalaji-p-seated-senior-leader", src: "/images/gallery/senthilbalaji-p-seated-senior-leader.jpg", alt: "P. SenthilBalaji seated with senior leader", width: 1080, height: 1440 },
  { id: "g-133", slug: "p-senthilbalaji-greeting-actor-vijay-sethupathi-stage-2", src: "/images/gallery/p-senthilbalaji-greeting-actor-vijay-sethupathi-stage-2.jpg", alt: "P. SenthilBalaji greeting actor Vijay Sethupathi on stage", width: 720, height: 1080 },
  { id: "g-134", slug: "p-senthilbalaji-honoring-senior-leader-shawl-office", src: "/images/gallery/p-senthilbalaji-honoring-senior-leader-shawl-office.jpg", alt: "P. SenthilBalaji honoring senior leader with shawl in office", width: 1080, height: 1440 },
  { id: "g-135", slug: "p-senthilbalaji-orange-marine-safety-coveralls-shipyard-2", src: "/images/gallery/p-senthilbalaji-orange-marine-safety-coveralls-shipyard-2.jpg", alt: "P. SenthilBalaji in orange marine safety coveralls at shipyard", width: 576, height: 481 },
  { id: "g-136", slug: "senthilbalaji-p-associate-outdoors", src: "/images/gallery/senthilbalaji-p-associate-outdoors.jpg", alt: "P. SenthilBalaji with associate outdoors", width: 1080, height: 1440 },
  { id: "g-137", slug: "p-senthilbalaji-actor-vijay-sethupathi-birthday-event", src: "/images/gallery/p-senthilbalaji-actor-vijay-sethupathi-birthday-event.jpg", alt: "P. SenthilBalaji with actor Vijay Sethupathi at birthday event", width: 720, height: 1080 },
  { id: "g-138", slug: "p-senthilbalaji-senior-elder-residence-2", src: "/images/gallery/p-senthilbalaji-senior-elder-residence-2.jpg", alt: "P. SenthilBalaji with senior elder at residence", width: 720, height: 540 },
  { id: "g-139", slug: "p-senthilbalaji-c-p-radhakrishnan-wedding-ceremony", src: "/images/gallery/p-senthilbalaji-c-p-radhakrishnan-wedding-ceremony.jpg", alt: "P. SenthilBalaji with C. P. Radhakrishnan at wedding ceremony", width: 1080, height: 720 },
  { id: "g-140", slug: "senthilbalaji-p-executive-portrait-white-shirt", src: "/images/gallery/senthilbalaji-p-executive-portrait-white-shirt.jpg", alt: "P. SenthilBalaji executive portrait in white shirt", width: 528, height: 1152 },
  { id: "g-141", slug: "p-senthilbalaji-community-outreach-event", src: "/images/gallery/p-senthilbalaji-community-outreach-event.jpg", alt: "P. SenthilBalaji during community outreach event", width: 720, height: 1042 },
  { id: "g-142", slug: "p-senthilbalaji-family-senior-leader", src: "/images/gallery/p-senthilbalaji-family-senior-leader.jpg", alt: "P. SenthilBalaji with family and senior leader", width: 720, height: 593 },
  { id: "g-143", slug: "p-senthilbalaji-addressing-farmers-water-conservation-rally", src: "/images/gallery/p-senthilbalaji-addressing-farmers-water-conservation-rally.jpg", alt: "P. SenthilBalaji addressing farmers at water conservation rally", width: 1080, height: 720 },
  { id: "g-144", slug: "senthilbalaji-p-community-leaders-andiyur", src: "/images/gallery/senthilbalaji-p-community-leaders-andiyur.jpg", alt: "P. SenthilBalaji with community leaders at Andiyur", width: 1080, height: 810 },
  { id: "g-145", slug: "p-senthilbalaji-speaking-microphone-farmers-gathering", src: "/images/gallery/p-senthilbalaji-speaking-microphone-farmers-gathering.jpg", alt: "P. SenthilBalaji speaking on microphone at farmers gathering", width: 1080, height: 720 },
  { id: "g-146", slug: "p-senthilbalaji-presenting-book-water-project", src: "/images/gallery/p-senthilbalaji-presenting-book-water-project.jpg", alt: "P. SenthilBalaji presenting book on water project", width: 1080, height: 1440 },
  { id: "g-147", slug: "p-senthilbalaji-actor-vijay-sethupathi-stage", src: "/images/gallery/p-senthilbalaji-actor-vijay-sethupathi-stage.jpg", alt: "P. SenthilBalaji with actor Vijay Sethupathi on stage", width: 640, height: 960 },
  { id: "g-148", slug: "senthilbalaji-p-presenting-book-tejasvi-surya-2", src: "/images/gallery/senthilbalaji-p-presenting-book-tejasvi-surya-2.jpg", alt: "P. SenthilBalaji presenting book to Tejasvi Surya", width: 481, height: 471 },
  { id: "g-149", slug: "p-senthilbalaji-senior-leader-office", src: "/images/gallery/p-senthilbalaji-senior-leader-office.jpg", alt: "P. SenthilBalaji with senior leader in office", width: 720, height: 960 },
  { id: "g-150", slug: "p-senthilbalaji-being-honored-saffron-shawl", src: "/images/gallery/p-senthilbalaji-being-honored-saffron-shawl.jpg", alt: "P. SenthilBalaji being honored with saffron shawl", width: 1080, height: 810 },
  { id: "g-151", slug: "p-senthilbalaji-presenting-bouquet-edappadi-k-palaniswami", src: "/images/gallery/p-senthilbalaji-presenting-bouquet-edappadi-k-palaniswami.jpg", alt: "P. SenthilBalaji presenting bouquet to Edappadi K. Palaniswami", width: 1080, height: 720 },
  { id: "g-152", slug: "senthilbalaji-p-spiritual-acquaintance-indoors", src: "/images/gallery/senthilbalaji-p-spiritual-acquaintance-indoors.jpg", alt: "P. SenthilBalaji with spiritual acquaintance indoors", width: 481, height: 784 },
  { id: "g-153", slug: "p-senthilbalaji-senior-elder-corridor", src: "/images/gallery/p-senthilbalaji-senior-elder-corridor.jpg", alt: "P. SenthilBalaji with senior elder in corridor", width: 768, height: 1024 },
  { id: "g-154", slug: "p-senthilbalaji-holding-twimc-vasudhaiva-kutumbakam-eco-bag", src: "/images/gallery/p-senthilbalaji-holding-twimc-vasudhaiva-kutumbakam-eco-bag.jpg", alt: "P. SenthilBalaji holding TWIMC Vasudhaiva Kutumbakam eco bag", width: 768, height: 1024 },
  { id: "g-155", slug: "p-senthilbalaji-young-guest-hotel", src: "/images/gallery/p-senthilbalaji-young-guest-hotel.jpg", alt: "P. SenthilBalaji with young guest at hotel", width: 768, height: 1024 },
  { id: "g-156", slug: "senthilbalaji-p-auroraa-foot-relax-event", src: "/images/gallery/senthilbalaji-p-auroraa-foot-relax-event.jpg", alt: "P. SenthilBalaji at Auroraa Foot Relax event", width: 720, height: 1600 },
  { id: "g-157", slug: "p-senthilbalaji-senior-leader-outdoors", src: "/images/gallery/p-senthilbalaji-senior-leader-outdoors.jpg", alt: "P. SenthilBalaji with senior leader outdoors", width: 720, height: 957 },
  { id: "g-158", slug: "p-senthilbalaji-senior-elder-holding-2026-calendar-office", src: "/images/gallery/p-senthilbalaji-senior-elder-holding-2026-calendar-office.jpg", alt: "P. SenthilBalaji with senior elder holding 2026 calendar in office", width: 1080, height: 676 },
  { id: "g-159", slug: "p-senthilbalaji-dignitary-holding-2026-temple-calendar", src: "/images/gallery/p-senthilbalaji-dignitary-holding-2026-temple-calendar.jpg", alt: "P. SenthilBalaji with dignitary holding 2026 temple calendar", width: 1080, height: 961 },
  { id: "g-160", slug: "senthilbalaji-p-colleague-traditional-veshti", src: "/images/gallery/senthilbalaji-p-colleague-traditional-veshti.jpg", alt: "P. SenthilBalaji with colleague in traditional veshti", width: 1080, height: 1440 },
  { id: "g-161", slug: "p-senthilbalaji-speaking-jaya-plus-media", src: "/images/gallery/p-senthilbalaji-speaking-jaya-plus-media.jpg", alt: "P. SenthilBalaji speaking to Jaya Plus media", width: 1080, height: 810 },
  { id: "g-162", slug: "p-senthilbalaji-temple-visit-dignitary", src: "/images/gallery/p-senthilbalaji-temple-visit-dignitary.jpg", alt: "P. SenthilBalaji at temple visit with dignitary", width: 1080, height: 810 },
  { id: "g-163", slug: "p-senthilbalaji-traditional-veshti-greeting-namaste-airport", src: "/images/gallery/p-senthilbalaji-traditional-veshti-greeting-namaste-airport.jpg", alt: "P. SenthilBalaji in traditional veshti greeting with namaste at airport", width: 1080, height: 1440 },
  { id: "g-164", slug: "senthilbalaji-p-presenting-cricket-tournament-trophy", src: "/images/gallery/senthilbalaji-p-presenting-cricket-tournament-trophy.jpg", alt: "P. SenthilBalaji presenting cricket tournament trophy", width: 1080, height: 1080 },
  { id: "g-165", slug: "p-senthilbalaji-actor-vijay-sethupathi-birthday-event-2", src: "/images/gallery/p-senthilbalaji-actor-vijay-sethupathi-birthday-event-2.jpg", alt: "P. SenthilBalaji with actor Vijay Sethupathi at birthday event", width: 1080, height: 1080 },
  { id: "g-166", slug: "p-senthilbalaji-cricket-whites-batting-nets", src: "/images/gallery/p-senthilbalaji-cricket-whites-batting-nets.jpg", alt: "P. SenthilBalaji in cricket whites batting in nets", width: 1066, height: 1072 },
  { id: "g-167", slug: "p-senthilbalaji-speaking-podium-college-event", src: "/images/gallery/p-senthilbalaji-speaking-podium-college-event.jpg", alt: "P. SenthilBalaji speaking at podium during college event", width: 1080, height: 810 },
  { id: "g-168", slug: "senthilbalaji-p-white-sportswear-city-road", src: "/images/gallery/senthilbalaji-p-white-sportswear-city-road.jpg", alt: "P. SenthilBalaji in white sportswear on city road", width: 960, height: 720 },
  { id: "g-169", slug: "p-senthilbalaji-speaking-association-civil-engineers-pollachi", src: "/images/gallery/p-senthilbalaji-speaking-association-civil-engineers-pollachi.jpg", alt: "P. SenthilBalaji speaking at Association of Civil Engineers Pollachi", width: 960, height: 959 },
  { id: "g-170", slug: "p-senthilbalaji-addressing-pollachi-literary-circle-2", src: "/images/gallery/p-senthilbalaji-addressing-pollachi-literary-circle-2.jpg", alt: "P. SenthilBalaji addressing Pollachi literary circle", width: 693, height: 520 },
  { id: "g-171", slug: "p-senthilbalaji-presenting-book-tamil-literary-event", src: "/images/gallery/p-senthilbalaji-presenting-book-tamil-literary-event.jpg", alt: "P. SenthilBalaji presenting book at Tamil literary event", width: 1080, height: 608 },
  { id: "g-172", slug: "senthilbalaji-p-colleague-public-conference", src: "/images/gallery/senthilbalaji-p-colleague-public-conference.jpg", alt: "P. SenthilBalaji with colleague at public conference", width: 1080, height: 608 },
  { id: "g-173", slug: "p-senthilbalaji-associate-public-gathering", src: "/images/gallery/p-senthilbalaji-associate-public-gathering.jpg", alt: "P. SenthilBalaji with associate at public gathering", width: 1080, height: 608 },
  { id: "g-174", slug: "p-senthilbalaji-presenting-book-dignitary", src: "/images/gallery/p-senthilbalaji-presenting-book-dignitary.jpg", alt: "P. SenthilBalaji presenting book to dignitary", width: 1080, height: 1919 },
  { id: "g-175", slug: "p-senthilbalaji-senior-leader-public-event", src: "/images/gallery/p-senthilbalaji-senior-leader-public-event.jpg", alt: "P. SenthilBalaji with senior leader at public event", width: 719, height: 1013 },
  { id: "g-176", slug: "senthilbalaji-p-reviewing-documents-office-desk", src: "/images/gallery/senthilbalaji-p-reviewing-documents-office-desk.jpg", alt: "P. SenthilBalaji reviewing documents at office desk", width: 719, height: 531 },
  { id: "g-177", slug: "p-senthilbalaji-c-p-radhakrishnan-wedding-ceremony-2", src: "/images/gallery/p-senthilbalaji-c-p-radhakrishnan-wedding-ceremony-2.jpg", alt: "P. SenthilBalaji with C. P. Radhakrishnan at wedding ceremony", width: 719, height: 480 },
  { id: "g-178", slug: "p-senthilbalaji-presenting-book-tejasvi-surya", src: "/images/gallery/p-senthilbalaji-presenting-book-tejasvi-surya.jpg", alt: "P. SenthilBalaji presenting book to Tejasvi Surya", width: 1080, height: 1919 },
  { id: "g-179", slug: "p-senthilbalaji-presenting-book-public-meeting", src: "/images/gallery/p-senthilbalaji-presenting-book-public-meeting.jpg", alt: "P. SenthilBalaji presenting book at public meeting", width: 808, height: 589 },
  { id: "g-180", slug: "senthilbalaji-p-speaking-tejasvi-surya-public-gathering", src: "/images/gallery/senthilbalaji-p-speaking-tejasvi-surya-public-gathering.jpg", alt: "P. SenthilBalaji speaking with Tejasvi Surya at public gathering", width: 1080, height: 608 },
  { id: "g-181", slug: "p-senthilbalaji-c-p-radhakrishnan-2", src: "/images/gallery/p-senthilbalaji-c-p-radhakrishnan-2.jpg", alt: "P. SenthilBalaji with C. P. Radhakrishnan", width: 481, height: 598 },
  { id: "g-182", slug: "p-senthilbalaji-presenting-book-college-principal", src: "/images/gallery/p-senthilbalaji-presenting-book-college-principal.jpg", alt: "P. SenthilBalaji presenting book to college principal", width: 1080, height: 608 },
  { id: "g-183", slug: "p-senthilbalaji-presenting-thirukkural-book-public-event", src: "/images/gallery/p-senthilbalaji-presenting-thirukkural-book-public-event.jpg", alt: "P. SenthilBalaji presenting Thirukkural book at public event", width: 768, height: 1024 },
  { id: "g-184", slug: "senthilbalaji-p-presenting-book-senior-leader-rally", src: "/images/gallery/senthilbalaji-p-presenting-book-senior-leader-rally.jpg", alt: "P. SenthilBalaji presenting book to senior leader at rally", width: 481, height: 950 },
  { id: "g-185", slug: "p-senthilbalaji-greeting-colleague-public-gathering", src: "/images/gallery/p-senthilbalaji-greeting-colleague-public-gathering.jpg", alt: "P. SenthilBalaji greeting colleague at public gathering", width: 1080, height: 1440 },
  { id: "g-186", slug: "p-senthilbalaji-presenting-thirukkural-book-public-event-2", src: "/images/gallery/p-senthilbalaji-presenting-thirukkural-book-public-event-2.jpg", alt: "P. SenthilBalaji presenting Thirukkural book at public event", width: 768, height: 1024 },
  { id: "g-187", slug: "p-senthilbalaji-senior-leader", src: "/images/gallery/p-senthilbalaji-senior-leader.jpg", alt: "P. SenthilBalaji with senior leader", width: 481, height: 437 },
  { id: "g-188", slug: "senthilbalaji-p-fellow-passenger-aboard-flight", src: "/images/gallery/senthilbalaji-p-fellow-passenger-aboard-flight.jpg", alt: "P. SenthilBalaji with fellow passenger aboard flight", width: 1080, height: 810 },
  { id: "g-189", slug: "p-senthilbalaji-presenting-water-conservation-book-office-meeting", src: "/images/gallery/p-senthilbalaji-presenting-water-conservation-book-office-meeting.jpg", alt: "P. SenthilBalaji presenting water conservation book at office meeting", width: 1080, height: 1440 },
  { id: "g-190", slug: "p-senthilbalaji-speaking-udumalpet-chamber-commerce", src: "/images/gallery/p-senthilbalaji-speaking-udumalpet-chamber-commerce.jpg", alt: "P. SenthilBalaji speaking at Udumalpet Chamber of Commerce", width: 467, height: 876 },
  { id: "g-191", slug: "p-senthilbalaji-garlanding-statue-community-leaders", src: "/images/gallery/p-senthilbalaji-garlanding-statue-community-leaders.jpg", alt: "P. SenthilBalaji garlanding statue with community leaders", width: 1080, height: 1350 },
  { id: "g-192", slug: "senthilbalaji-p-presenting-book-public-gathering", src: "/images/gallery/senthilbalaji-p-presenting-book-public-gathering.jpg", alt: "P. SenthilBalaji presenting book at public gathering", width: 780, height: 1040 },
  { id: "g-193", slug: "p-senthilbalaji-traditional-shawl-temple", src: "/images/gallery/p-senthilbalaji-traditional-shawl-temple.jpg", alt: "P. SenthilBalaji in traditional shawl at temple", width: 960, height: 960 },
  { id: "g-194", slug: "p-senthilbalaji-senior-leader-office-2", src: "/images/gallery/p-senthilbalaji-senior-leader-office-2.jpg", alt: "P. SenthilBalaji with senior leader in office", width: 720, height: 960 },
  { id: "g-195", slug: "p-senthilbalaji-presenting-bouquet-edappadi-k-palaniswami-2", src: "/images/gallery/p-senthilbalaji-presenting-bouquet-edappadi-k-palaniswami-2.jpg", alt: "P. SenthilBalaji presenting bouquet to Edappadi K. Palaniswami", width: 1080, height: 720 },
  { id: "g-196", slug: "senthilbalaji-p-presenting-framed-portrait-actor-vijay-sethupathi", src: "/images/gallery/senthilbalaji-p-presenting-framed-portrait-actor-vijay-sethupathi.jpg", alt: "P. SenthilBalaji presenting framed portrait to actor Vijay Sethupathi", width: 823, height: 1416 },
  { id: "g-197", slug: "p-senthilbalaji-speaking-pollachi-literary-circle", src: "/images/gallery/p-senthilbalaji-speaking-pollachi-literary-circle.jpg", alt: "P. SenthilBalaji speaking at Pollachi literary circle", width: 960, height: 951 },
  { id: "g-198", slug: "p-senthilbalaji-scavex-sports-udumalpet-premier-league-jersey", src: "/images/gallery/p-senthilbalaji-scavex-sports-udumalpet-premier-league-jersey.jpg", alt: "P. SenthilBalaji in Scavex Sports Udumalpet Premier League jersey", width: 1080, height: 1092 },
  { id: "g-199", slug: "p-senthilbalaji-traditional-attire-cosmic-astrology-backdrop", src: "/images/gallery/p-senthilbalaji-traditional-attire-cosmic-astrology-backdrop.jpg", alt: "P. SenthilBalaji in traditional attire with cosmic astrology backdrop", width: 728, height: 1600 },
  { id: "g-200", slug: "senthilbalaji-p-young-cricketer-batting-nets", src: "/images/gallery/senthilbalaji-p-young-cricketer-batting-nets.jpg", alt: "Young cricketer batting in nets", width: 1000, height: 1500 },
  { id: "g-201", slug: "p-senthilbalaji-cricket-nets-batting-stance", src: "/images/gallery/p-senthilbalaji-cricket-nets-batting-stance.jpg", alt: "P. SenthilBalaji in cricket whites taking batting guard in nets", width: 1066, height: 1600 },
  { id: "g-202", slug: "p-senthilbalaji-cricket-nets-forward-drive", src: "/images/gallery/p-senthilbalaji-cricket-nets-forward-drive.jpg", alt: "P. SenthilBalaji playing forward drive during cricket nets practice", width: 1000, height: 1500 },
  { id: "g-203", slug: "senthilbalaji-p-cricket-nets-batting-stance-2", src: "/images/gallery/senthilbalaji-p-cricket-nets-batting-stance-2.jpg", alt: "SenthilBalaji P in cricket helmet and whites ready at crease", width: 1066, height: 1600 },
  { id: "g-204", slug: "p-senthilbalaji-cricket-nets-straight-drive", src: "/images/gallery/p-senthilbalaji-cricket-nets-straight-drive.jpg", alt: "P. SenthilBalaji timing straight drive with SG bat in nets", width: 1000, height: 1500 },
  { id: "g-205", slug: "p-senthilbalaji-cricket-nets-front-foot-shot", src: "/images/gallery/p-senthilbalaji-cricket-nets-front-foot-shot.jpg", alt: "P. SenthilBalaji playing front-foot cricket shot in practice nets", width: 1000, height: 1500 },
  { id: "g-206", slug: "p-senthilbalaji-cricket-nets-defensive-drive", src: "/images/gallery/p-senthilbalaji-cricket-nets-defensive-drive.jpg", alt: "P. SenthilBalaji playing compact defensive drive in cricket nets", width: 1000, height: 1500 },
  { id: "g-207", slug: "senthilbalaji-p-cricket-nets-defensive-stroke", src: "/images/gallery/senthilbalaji-p-cricket-nets-defensive-stroke.jpg", alt: "SenthilBalaji P executing front-foot defensive stroke in cricket nets", width: 1000, height: 1500 },
  { id: "g-208", slug: "p-senthilbalaji-cricket-nets-straight-bat-block", src: "/images/gallery/p-senthilbalaji-cricket-nets-straight-bat-block.jpg", alt: "P. SenthilBalaji playing straight-bat forward defense against red ball", width: 1066, height: 1600 },
  { id: "g-209", slug: "p-senthilbalaji-cricket-nets-lofted-shot", src: "/images/gallery/p-senthilbalaji-cricket-nets-lofted-shot.jpg", alt: "P. SenthilBalaji playing lofted cricket shot during nets session", width: 1000, height: 1500 },
  { id: "g-210", slug: "p-senthilbalaji-cricket-nets-backfoot-watch", src: "/images/gallery/p-senthilbalaji-cricket-nets-backfoot-watch.jpg", alt: "P. SenthilBalaji watching red cricket ball onto bat in nets", width: 1000, height: 1500 },
  { id: "g-211", slug: "senthilbalaji-p-cricket-nets-pull-shot", src: "/images/gallery/senthilbalaji-p-cricket-nets-pull-shot.jpg", alt: "SenthilBalaji P playing aggressive pull shot in cricket practice nets", width: 1000, height: 1500 },
  { id: "g-212", slug: "p-senthilbalaji-cricket-nets-hook-followthrough", src: "/images/gallery/p-senthilbalaji-cricket-nets-hook-followthrough.jpg", alt: "P. SenthilBalaji completing follow-through shot in cricket nets", width: 1000, height: 1500 },
];

const CATEGORY_RULES: { match: RegExp; category: MediaCategory; extraKeywords: string[] }[] = [
  {
    match: /shipyard|marine|vik-sandvik|cad|maritime|engineer/i,
    category: "Maritime & Engineering",
    extraKeywords: [
      "Naval Architect",
      "IIT Madras",
      "Marine Engineering",
      "Vik-Sandvik",
      "Wärtsilä",
      "Ship Design",
      "RV Sindhu Sadhana",
      "Mechanical Engineer",
    ],
  },
  {
    match: /astrology|temple|shrine|veshti|sacred|spiritual|cosmic|josiyar/i,
    category: "Vedic & Spiritual",
    extraKeywords: [
      "Josiyar.in",
      "Vedic Astrologer",
      "The Guru of Kaliyuga",
      "Siddhar Boghar",
      "Vasthu Shastra",
      "Vedic Numerology",
      "Spiritual Advisory",
    ],
  },
  {
    match: /scavex|office|conference|bse|chamber|government|documents|workstation|corporate|press|media|jaya plus|television/i,
    category: "Corporate & Scavex",
    extraKeywords: [
      "Scavex Ventures India Private Limited",
      "Founder and Managing Director",
      "Corporate Leadership",
      "CRM Business Solution & Traders",
      "U24290TZ2020PTC035201",
    ],
  },
  {
    match: /literary|book|thirukkural|thiruvalluvar|college|school|polytechnic|pollachi|writers|academic|bharathiyar|vivekanandar|ace/i,
    category: "Literature & Academia",
    extraKeywords: [
      "Tamil Literature",
      "Thirukkural",
      "Pollachi",
      "Academic Leadership",
      "Public Speaking",
    ],
  },
  {
    match: /cricket|sportswear|pool|poolside|rifle|tvs|motorcycle|premier league|hussey|laxmipathy/i,
    category: "Sports & Lifestyle",
    extraKeywords: [
      "Scavex Sports",
      "Udumalpet Premier League",
      "Cricket",
      "Sports & Wellness",
    ],
  },
  {
    match: /portrait|suit|blazer|white shirt/i,
    category: "Executive Portrait",
    extraKeywords: [
      "Official Portrait",
      "Founder and CEO",
      "Executive Profile",
      "Naval Architect",
      "Principal Astrologer",
    ],
  },
];

const NOTABLE_TERM_MATCHERS: [RegExp, string][] = [
  [/vijay sethupathi/i, "Vijay Sethupathi"],
  [/tejasvi surya/i, "Tejasvi Surya"],
  [/radhakrishnan/i, "C. P. Radhakrishnan"],
  [/edappadi|palaniswami/i, "Edappadi K. Palaniswami"],
  [/michael hussey/i, "Michael Hussey"],
  [/laxmipathy balaji/i, "Laxmipathy Balaji"],
  [/vik-sandvik/i, "Vik-Sandvik Ship Design"],
  [/pollachi/i, "Pollachi"],
  [/ngm college/i, "NGM College"],
  [/bse|bombay stock exchange/i, "Bombay Stock Exchange"],
  [/udumalpet/i, "Udumalpet"],
  [/jaya plus/i, "Jaya Plus"],
  [/cauvery/i, "Cauvery Water Conservation"],
  [/andiyur/i, "Andiyur"],
  [/thirukkural/i, "Thirukkural"],
  [/thiruvalluvar/i, "Thiruvalluvar"],
];

const ROLE_CONTEXT_BY_INDEX = [
  "Founder & MD of Scavex Ventures",
  "Naval Architect (IIT Madras) & Scavex CEO",
  "Principal Astrologer at josiyar.in & Scavex Founder",
  "Founder of Scavex Ventures India Pvt Ltd, Udumalpet",
];

function enrichGalleryItem(raw: RawGalleryItem, idx: number): MediaAsset {
  const matchedRule = CATEGORY_RULES.find((rule) => rule.match.test(raw.alt));
  const category: MediaCategory = matchedRule?.category ?? "Public & Community";
  const categoryKeywords = matchedRule?.extraKeywords ?? [
    "Public & Community Outreach",
    "Scavex Uplift India Foundation",
    "Tamil Nadu",
  ];

  const notableKeywords = NOTABLE_TERM_MATCHERS.filter(([re]) => re.test(raw.alt)).map(
    ([, label]) => label
  );

  const roleContext = ROLE_CONTEXT_BY_INDEX[idx % ROLE_CONTEXT_BY_INDEX.length];

  const baseDesc = raw.alt.trim();
  const alt = `${baseDesc} | ${NAME_VARIANTS_TAG} — ${roleContext}`;
  const title = `${baseDesc} | ${NAME_VARIANTS_TAG} — Scavex Ventures`;
  const caption = `${baseDesc}. Verified photograph of ${NAME_VARIANTS_TAG}, Founder & Managing Director of Scavex Ventures India Private Limited, Naval Architect, and Principal Astrologer at josiyar.in in Udumalpet, Tamil Nadu.`;

  const keywords = Array.from(
    new Set([
      ...BASE_ENTITY_KEYWORDS,
      ...categoryKeywords,
      ...notableKeywords,
      "P. SenthilBalaji Photos",
      "SenthilBalaji P Images",
    ])
  );

  return {
    id: raw.id,
    slug: raw.slug,
    src: raw.src,
    width: raw.width,
    height: raw.height,
    alt,
    title,
    caption,
    category,
    location: "Udumalpet, Tamil Nadu, India",
    keywords,
    representativeOfPage: idx < 6,
  };
}

export const CORE_IDENTITY_IMAGES: MediaAsset[] = RAW_CORE_IDENTITY_IMAGES.map((item) => ({
  ...item,
  alt: ensureAllNameVariants(item.alt),
  title: ensureAllNameVariants(item.title),
  caption: ensureAllNameVariants(item.caption),
}));

export const EXECUTIVE_GALLERY_ITEMS: MediaAsset[] = RAW_GALLERY_ITEMS.map(enrichGalleryItem);

/**
 * Complete deduplicated registry of all 210 verified site images
 * (10 core brand/portrait/engineering/astrology images + 200 gallery archive images).
 */
export const ALL_MEDIA_ASSETS: MediaAsset[] = [
  ...CORE_IDENTITY_IMAGES,
  ...EXECUTIVE_GALLERY_ITEMS,
];

export const MEDIA_MANIFEST: MediaAsset[] = ALL_MEDIA_ASSETS;

export function getMediaBySlug(slug: string): MediaAsset | undefined {
  return MEDIA_MANIFEST.find((item) => item.slug === slug);
}
