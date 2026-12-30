import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import {
  getMediaBySlug,
  MEDIA_MANIFEST,
  type MediaCategory,
} from "@/data/mediaManifest";
import { SITE_CONFIG, SITE_URL } from "@/content/site-config";
import { EntityImage } from "@/components/EntityImage";
import { RelatedDossiers } from "@/components/RelatedDossiers";
import { WikiInfobox } from "@/components/WikiInfobox";

export const dynamic = "force-static";
export const dynamicParams = false;

const CATEGORY_DOSSIER_CONTEXT: Record<
  MediaCategory,
  { heading: string; summary: string; relatedRoute: string; relatedLabel: string }
> = {
  "Executive Portrait": {
    heading: "Official Executive Identity & Portrait Record",
    summary:
      "Verified executive portrait of P. SenthilBalaji (SenthilBalaji P / P Senthil Balaji / Senthil Balaji P), Founder & Managing Director (CEO) of Scavex Ventures India Private Limited (CIN: U24290TZ2020PTC035201) and Principal Astrologer at josiyar.in in Udumalpet, Tamil Nadu. Published as an authoritative visual reference distinct from Tamil Nadu politician V. Senthil Balaji.",
    relatedRoute: "/about-senthilbalaji",
    relatedLabel: "Read Executive Biography",
  },
  "Maritime & Engineering": {
    heading: "Mechanical Engineering, IIT Madras & Maritime Verification",
    summary:
      "Documented engineering record of P. SenthilBalaji (SenthilBalaji P): Mechanical Engineering graduate with specialised Shipbuilding and Naval Architecture coursework associated with IIT Madras, Design Engineer tenure at Vik-Sandvik Ship Design Consultant (Wärtsilä), and Owner's Representative supervision on the Government of India CSIR–NIO Goa oceanographic research vessel RV Sindhu Sadhana (IMO 9608855).",
    relatedRoute: "/story-behind-scavex",
    relatedLabel: "Explore Maritime & Scavex History",
  },
  "Corporate & Scavex": {
    heading: "Scavex Ventures Corporate Governance & Institutional Record",
    summary:
      "Visual record connected to Scavex Ventures India Private Limited, incorporated on December 16, 2020 in Udumalpet, Tiruppur District, Tamil Nadu (ROC Coimbatore). Under Managing Director P. SenthilBalaji (SenthilBalaji P), Scavex operates 26 commercial divisions spanning 312 specialised services and 11 statutory Memorandum of Association pillars.",
    relatedRoute: "/about-scavex",
    relatedLabel: "Explore Scavex Corporate Overview",
  },
  "Vedic & Spiritual": {
    heading: "Josiyar.in & Siddhar Boghar Vedic Advisory Lineage",
    summary:
      "Traditional spiritual and advisory visual archive of P. SenthilBalaji (SenthilBalaji P), Principal Vedic Scientific Astrologer at josiyar.in ('The Guru of Kaliyuga') in the Siddhar Boghar lineage—guiding Vedic Numerology, Prasanna Astrology, non-demolition Vasthu Shastra, and Gemology.",
    relatedRoute: "/founder-and-ceo",
    relatedLabel: "View Dual Executive & Advisory Mandate",
  },
  "Literature & Academia": {
    heading: "Tamil Literary Forums, Academic Outreach & Public Speaking",
    summary:
      "Verified public speaking, book-release, and institutional academic participation by P. SenthilBalaji (SenthilBalaji P) across Tamil Nadu, including Pollachi literary circles, Thirukkural cultural programmes, and college addresses.",
    relatedRoute: "/leadership-philosophy",
    relatedLabel: "Read Leadership Philosophy",
  },
  "Sports & Lifestyle": {
    heading: "Scavex Sports, Cricket Initiatives & Personal Discipline",
    summary:
      "Visual documentation of P. SenthilBalaji (SenthilBalaji P) across Scavex Sports initiatives, Udumalpet Premier League cricket engagements, athletic discipline, and regional sporting partnerships.",
    relatedRoute: "/scavex-business-activities",
    relatedLabel: "Explore All 26 Business Divisions",
  },
  "Public & Community": {
    heading: "Community Outreach & Public Engagement Archive",
    summary:
      "Public engagement and community outreach photography of P. SenthilBalaji (SenthilBalaji P / P Senthil Balaji) across Tamil Nadu, aligned with civic awareness, farmer interactions, and entrepreneurship outreach.",
    relatedRoute: "/scavex-company-association",
    relatedLabel: "Verify Official Company Association",
  },
};

export function generateStaticParams() {
  return MEDIA_MANIFEST.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getMediaBySlug(slug);
  if (!item) return {};

  const canonicalUrl = `${SITE_URL}/gallery/${item.slug}`;
  const imageUrl = `${SITE_URL}${item.src}`;

  return {
    title: item.title,
    description: item.caption,
    keywords: item.keywords,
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
      type: "article",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: "P. SenthilBalaji (SenthilBalaji P) | Official Executive Portfolio",
      title: item.title,
      description: item.caption,
      images: [
        {
          url: imageUrl,
          width: item.width,
          height: item.height,
          alt: item.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: item.title,
      description: item.caption,
      images: [imageUrl],
    },
  };
}

export default async function GalleryPhotoDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getMediaBySlug(slug);
  if (!item) notFound();

  const currentIdx = MEDIA_MANIFEST.findIndex((m) => m.slug === item.slug);
  const prevItem =
    currentIdx > 0 ? MEDIA_MANIFEST[currentIdx - 1] : MEDIA_MANIFEST[MEDIA_MANIFEST.length - 1];
  const nextItem =
    currentIdx < MEDIA_MANIFEST.length - 1 ? MEDIA_MANIFEST[currentIdx + 1] : MEDIA_MANIFEST[0];

  const relatedInCategory = MEDIA_MANIFEST.filter(
    (m) => m.category === item.category && m.slug !== item.slug
  ).slice(0, 6);

  const categoryContext = CATEGORY_DOSSIER_CONTEXT[item.category];
  const canonicalUrl = `${SITE_URL}/gallery/${item.slug}`;
  const imageUrl = `${SITE_URL}${item.src}`;
  const personId = `${SITE_URL}/#person`;
  const mimeType = item.src.endsWith(".png") ? "image/png" : "image/jpeg";
  const orientation =
    item.width === item.height ? "Square" : item.width > item.height ? "Landscape" : "Portrait";

  const pageSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: item.title,
        description: item.caption,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": personId },
        mainEntity: { "@id": `${imageUrl}#primary-image` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          "@id": `${imageUrl}#primary-image`,
          url: imageUrl,
          contentUrl: imageUrl,
          thumbnailUrl: imageUrl,
          name: item.title,
          caption: item.caption,
          description: item.alt,
          keywords: item.keywords.join(", "),
          width: item.width,
          height: item.height,
          encodingFormat: mimeType,
          representativeOfPage: true,
          creator: { "@id": personId },
          copyrightHolder: { "@id": personId },
          about: { "@id": personId },
          contentLocation: {
            "@type": "Place",
            name: item.location,
          },
          acquireLicensePage: `${SITE_URL}/media-profile`,
        },
        inLanguage: "en-IN",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Executive Gallery", item: `${SITE_URL}/gallery` },
          { "@type": "ListItem", position: 3, name: item.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <section className="border-b border-[#E2E8F0] bg-[#F3F4F6]/65 pt-8 pb-12">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#64748B]"
          >
            <Link href="/" className="font-bold text-[#0F172A] hover:text-[#8A6D3B]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/gallery" className="font-bold text-[#0F172A] hover:text-[#8A6D3B]">
              Gallery
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="truncate font-semibold text-[#8A6D3B]">
              {item.category}
            </span>
          </nav>

          <span className="badge-pill">{item.category}</span>
          <h1 className="font-editorial mt-3 text-2xl font-black tracking-[-0.02em] text-[#0F172A] sm:text-4xl">
            {item.alt}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#475569] sm:text-base">
            {item.caption}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6">
          <div className="coral-card overflow-hidden p-3 sm:p-5">
            <EntityImage
              src={item.src}
              alt={item.alt}
              title={item.title}
              caption={item.caption}
              width={item.width}
              height={item.height}
              keywords={item.keywords}
              representativeOfPage
              priority
              injectSchema={false}
              wrapperClassName="relative flex justify-center overflow-hidden rounded-xl bg-[#0F172A]/5"
              className="max-h-[75vh] w-auto max-w-full rounded-xl object-contain"
              captionClassName="sr-only"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-4 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0F172A]">
                <MapPin className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                {item.location}
              </span>
              <span className="font-mono-tabular">
                {item.width} × {item.height} px · {orientation} · {mimeType} · ID: {item.id}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-medium text-[#475569]"
                >
                  {kw}
                </span>
              ))}
            </div>
          </div>

          {/* Wikimedia Commons-style Structured File & Context Record */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 lg:col-span-7">
              <h2 className="font-editorial text-xl font-bold text-[#0F172A]">
                {categoryContext.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                {categoryContext.summary}
              </p>
              <Link
                href={categoryContext.relatedRoute}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#8A6D3B] underline decoration-[#D4BA8B] underline-offset-4 hover:text-[#0F172A]"
              >
                <span>{categoryContext.relatedLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F9FAFB] p-6 lg:col-span-5">
              <h2 className="font-editorial text-lg font-bold text-[#0F172A]">
                File Metadata Record
              </h2>
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between gap-2 border-b border-[#E2E8F0] pb-1.5">
                  <dt className="font-semibold text-[#64748B]">Canonical File</dt>
                  <dd className="truncate font-mono-tabular text-[#0F172A]">{item.src}</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#E2E8F0] pb-1.5">
                  <dt className="font-semibold text-[#64748B]">Subject Entity</dt>
                  <dd className="text-right font-medium text-[#0F172A]">P. SenthilBalaji</dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-[#E2E8F0] pb-1.5">
                  <dt className="font-semibold text-[#64748B]">Resolution</dt>
                  <dd className="font-mono-tabular text-[#0F172A]">
                    {item.width} × {item.height} ({orientation})
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="font-semibold text-[#64748B]">Publisher</dt>
                  <dd className="text-right font-medium text-[#0F172A]">
                    Scavex Ventures India Pvt Ltd
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <Link href="/gallery" className="btn-light-secondary !min-h-[42px] !text-xs">
              <ArrowLeft className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
              <span>All Gallery Photos</span>
            </Link>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/gallery/${prevItem.slug}`}
                className="btn-light-secondary !min-h-[42px] !text-xs"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                <span>Previous Photo</span>
              </Link>
              <Link
                href={`/gallery/${nextItem.slug}`}
                className="btn-light-primary !min-h-[42px] !text-xs"
              >
                <span>Next Photo</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {relatedInCategory.length > 0 && (
            <div className="mt-10">
              <h2 className="font-editorial text-xl font-bold text-[#0F172A]">
                More {item.category} Photos of P. SenthilBalaji
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {relatedInCategory.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/gallery/${rel.slug}`}
                    className="coral-card group overflow-hidden p-1.5"
                    aria-label={rel.alt}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#F3F4F6]">
                      <Image
                        src={rel.src}
                        alt={rel.alt}
                        title={rel.title}
                        width={rel.width}
                        height={rel.height}
                        unoptimized
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 rounded-2xl border border-[#E7DEC8] bg-[#FAF7F2] p-5 text-xs leading-relaxed text-[#475569]">
            <strong className="text-[#0F172A]">Entity Disambiguation:</strong>{" "}
            {SITE_CONFIG.disambiguatingDescription}{" "}
            <a
              href={SITE_CONFIG.officialExternalLinks.scavexFounder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-bold text-[#0F172A] underline"
            >
              <span>scavex.in/founder</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8">
            <WikiInfobox />
            <RelatedDossiers currentSlug="/gallery" />
          </div>
        </div>
      </section>
    </>
  );
}
