import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/content/site-config";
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
      locale: "en_IN",
      url: canonicalUrl,
      siteName: `${SITE_CONFIG.brandName} | Official Executive Portfolio`,
      title: page.seoTitle,
      description: page.metaDescription,
      images: [
        {
          url: ogImageUrl,
          width: 907,
          height: 920,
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

export function buildStructuredData(slug: string) {
  const page = getPageEntry(slug);
  const canonicalUrl = buildCanonicalUrl(slug);
  const personId = `${SITE_URL}/#person`;
  const orgId = "https://scavex.in/#organization";
  const websiteId = `${SITE_URL}/#website`;

  const breadcrumbItems =
    slug === "/"
      ? [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
        ]
      : [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.group,
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.shortLabel,
            item: canonicalUrl,
          },
        ];

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Person",
      "@id": personId,
      name: SITE_CONFIG.brandName,
      alternateName: SITE_CONFIG.alternateOfficialName,
      jobTitle: "Founder & Chief Executive Officer (Managing Director)",
      description: SITE_CONFIG.supportingStatement,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}${SITE_CONFIG.portraitPath}`,
      sameAs: [
        SITE_CONFIG.officialExternalLinks.scavexHome,
        SITE_CONFIG.officialExternalLinks.scavexFounder,
        SITE_CONFIG.officialExternalLinks.josiyar,
      ],
      worksFor: {
        "@id": orgId,
      },
      knowsAbout: [
        "Corporate Leadership",
        "Naval Architecture and Shipbuilding",
        "Mechanical Engineering",
        "Vedic Astrology",
        "Multi-Sector Business Administration",
      ],
    },
    {
      "@type": "Organization",
      "@id": orgId,
      name: SITE_CONFIG.verifiedContact.corporateName,
      alternateName: "Scavex",
      url: SITE_CONFIG.officialExternalLinks.scavexHome,
      logo: `${SITE_URL}${SITE_CONFIG.scavexLogoPath}`,
      foundingDate: SITE_CONFIG.corporateRecord.incorporationDate,
      founder: {
        "@id": personId,
      },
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
      name: `${SITE_CONFIG.brandName} | Official Website`,
      description: SITE_CONFIG.supportingStatement,
      publisher: {
        "@id": personId,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": page.isProfilePage ? "ProfilePage" : "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.seoTitle,
      description: page.metaDescription,
      isPartOf: {
        "@id": websiteId,
      },
      about: {
        "@id": personId,
      },
      mainEntity: {
        "@id": personId,
      },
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
      author: {
        "@id": personId,
      },
      publisher: {
        "@id": orgId,
      },
      mainEntityOfPage: {
        "@id": `${canonicalUrl}#webpage`,
      },
      inLanguage: "en-IN",
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
