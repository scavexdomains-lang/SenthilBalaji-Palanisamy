import type { Metadata } from "next";
import { ENTITY_FAQ_ITEMS, SITE_CONFIG, SITE_URL } from "@/content/site-config";
import { getPageEntry } from "@/content/pages-registry";

export function buildCanonicalUrl(slug: string): string {
  if (slug === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${slug}`;
}

export function buildPageMetadata(slug: string): Metadata {
  const page = getPageEntry(slug);
  const canonicalUrl = buildCanonicalUrl(slug);
  const ogImageUrl = `${SITE_URL}${SITE_CONFIG.portraitPath}`;

  return {
    title: page.seoTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    authors: [{ name: SITE_CONFIG.brandName, url: SITE_URL }],
    creator: SITE_CONFIG.brandName,
    publisher: SITE_CONFIG.verifiedContact.corporateName,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "en-IN": canonicalUrl,
        "x-default": canonicalUrl,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: page.isArticle ? "article" : "profile",
      ...(page.isArticle
        ? {}
        : {
            firstName: "SenthilBalaji",
            lastName: "Palanisamy",
            username: "senthilbalajip",
          }),
      locale: "en_IN",
      url: canonicalUrl,
      siteName: "P. SenthilBalaji (SenthilBalaji P) | Official Executive Portfolio",
      title: page.seoTitle,
      description: page.metaDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1080,
          height: 1096,
          alt: SITE_CONFIG.portraitAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: page.seoTitle,
      description: page.metaDescription,
      images: [ogImageUrl],
    },
  };
}

/**
 * Global Entity Disambiguation & FAQPage Schema injected into <head>.
 * Clearly distinguishes P. SenthilBalaji (Founder & MD of Scavex Ventures,
 * Naval Architect associated with IIT Madras, and Principal Astrologer at josiyar.in)
 * from politician V. Senthil Balaji.
 */
export function buildRootHeadSchema() {
  const personId = `${SITE_URL}/#person`;
  const orgId = "https://www.scavex.in/#organization";
  const websiteId = `${SITE_URL}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "P. SenthilBalaji",
        givenName: "SenthilBalaji",
        familyName: "Palanisamy",
        alternateName: SITE_CONFIG.alternateNames,
        jobTitle:
          "Founder & Managing Director (CEO) · Naval Architect · Principal Vedic Astrologer",
        description: SITE_CONFIG.supportingStatement,
        disambiguatingDescription: SITE_CONFIG.disambiguatingDescription,
        url: `${SITE_URL}/`,
        mainEntityOfPage: `${SITE_URL}/`,
        image: {
          "@type": "ImageObject",
          url: `${SITE_URL}${SITE_CONFIG.portraitPath}`,
          width: 1080,
          height: 1096,
          caption: SITE_CONFIG.portraitAlt,
        },
        worksFor: { "@id": orgId },
        affiliation: [
          { "@id": orgId },
          {
            "@type": "Organization",
            name: "Josiyar.in — The Guru of Kaliyuga",
            url: SITE_CONFIG.officialExternalLinks.josiyar,
          },
          {
            "@type": "Organization",
            name: "Scavex Uplift India Foundation",
            url: SITE_CONFIG.officialExternalLinks.scavexInitiatives,
          },
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Indian Institute of Technology Madras (IIT Madras)",
          sameAs: "https://www.iitm.ac.in/",
        },
        hasOccupation: [
          {
            "@type": "Occupation",
            name: "Founder & Managing Director (CEO)",
            occupationLocation: {
              "@type": "City",
              name: "Udumalpet, Tamil Nadu",
            },
          },
          {
            "@type": "Occupation",
            name: "Naval Architect & Mechanical Engineer",
          },
          {
            "@type": "Occupation",
            name: "Principal Vedic Scientific Astrologer (josiyar.in)",
          },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: "1/272 B, Vijaya Nagar, Erippalayam",
          addressLocality: SITE_CONFIG.verifiedContact.locality,
          addressRegion: SITE_CONFIG.verifiedContact.region,
          postalCode: SITE_CONFIG.verifiedContact.postalCode,
          addressCountry: SITE_CONFIG.verifiedContact.country,
        },
        sameAs: [
          SITE_CONFIG.officialExternalLinks.scavexFounder,
          SITE_CONFIG.officialExternalLinks.scavexHome,
          SITE_CONFIG.officialExternalLinks.josiyarAbout,
          SITE_CONFIG.officialExternalLinks.josiyar,
          SITE_CONFIG.officialExternalLinks.scavexInitiatives,
          SITE_CONFIG.officialExternalLinks.github,
        ],
        knowsAbout: [
          "Scavex Ventures India Private Limited",
          "Mechanical Engineering",
          "Shipbuilding and Naval Architecture",
          "IIT Madras Naval Architecture",
          "Vik-Sandvik Ship Design (Wärtsilä)",
          "RV Sindhu Sadhana (IMO 9608855)",
          "CSIR–National Institute of Oceanography (NIO Goa)",
          "Vedic Scientific Astrology (josiyar.in)",
          "Siddhar Boghar & Sukrachariyar Lineage",
          "Vedic Numerology, Prasanna Astrology, Vasthu Shastra & Gemology",
        ],
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: SITE_CONFIG.verifiedContact.corporateName,
        legalName: SITE_CONFIG.verifiedContact.corporateName,
        alternateName: ["Scavex", "Scavex Ventures", "Scavex Ventures India Pvt Ltd"],
        identifier: SITE_CONFIG.corporateRecord.cin,
        url: SITE_CONFIG.officialExternalLinks.scavexHome,
        logo: `${SITE_URL}${SITE_CONFIG.scavexLogoPath}`,
        foundingDate: SITE_CONFIG.corporateRecord.incorporationDate,
        founder: { "@id": personId },
        address: {
          "@type": "PostalAddress",
          streetAddress: "1/272 B, Vijaya Nagar, Erippalayam",
          addressLocality: SITE_CONFIG.verifiedContact.locality,
          addressRegion: SITE_CONFIG.verifiedContact.region,
          postalCode: SITE_CONFIG.verifiedContact.postalCode,
          addressCountry: SITE_CONFIG.verifiedContact.country,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE_CONFIG.verifiedContact.phoneDisplay,
            email: SITE_CONFIG.verifiedContact.primaryEmail,
            contactType: "corporate enquiries",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: "P. SenthilBalaji (SenthilBalaji P) | Official Website",
        description: SITE_CONFIG.supportingStatement,
        publisher: { "@id": personId },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: ENTITY_FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildStructuredData(slug: string) {
  const page = getPageEntry(slug);
  const canonicalUrl = buildCanonicalUrl(slug);
  const personId = `${SITE_URL}/#person`;
  const orgId = "https://www.scavex.in/#organization";
  const websiteId = `${SITE_URL}/#website`;

  const breadcrumbItems =
    slug === "/"
      ? [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }]
      : [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: page.group, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 3, name: page.shortLabel, item: canonicalUrl },
        ];

  const graph: Record<string, unknown>[] = [
    {
      "@type": page.isProfilePage ? "ProfilePage" : "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.seoTitle,
      description: page.metaDescription,
      isPartOf: { "@id": websiteId },
      about: { "@id": personId },
      mainEntity: { "@id": personId },
      inLanguage: "en-IN",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbItems,
    },
  ];

  if (page.isArticle) {
    graph.push({
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      headline: page.h1,
      description: page.metaDescription,
      author: { "@id": personId },
      publisher: { "@id": orgId },
      mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
      inLanguage: "en-IN",
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
