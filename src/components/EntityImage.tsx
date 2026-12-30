import React from "react";
import Image from "next/image";
import { SITE_URL } from "@/content/site-config";

export interface EntityImageProps {
  src: string;
  alt: string;
  title?: string;
  caption?: string;
  width: number;
  height: number;
  keywords?: string[];
  representativeOfPage?: boolean;
  priority?: boolean;
  loading?: "eager" | "lazy";
  sizes?: string;
  className?: string;
  figureClassName?: string;
  captionClassName?: string;
  wrapperClassName?: string;
  injectSchema?: boolean;
  children?: React.ReactNode;
}

/**
 * SEO-locked image component for Google Images ownership:
 * - Bypasses /_next/image proxy URLs (`unoptimized`) so crawlers index direct canonical /images/... paths
 * - Wraps every photo in semantic <figure> + <figcaption> pairing P. SenthilBalaji (SenthilBalaji P) with scene context
 * - Emits standalone Schema.org ImageObject JSON-LD with creator, copyrightHolder, acquireLicensePage, and representativeOfPage
 */
export function EntityImage({
  src,
  alt,
  title,
  caption,
  width,
  height,
  keywords,
  representativeOfPage = false,
  priority = false,
  loading,
  sizes,
  className = "h-full w-full object-cover object-top",
  figureClassName = "",
  captionClassName = "sr-only",
  wrapperClassName = "relative overflow-hidden rounded-xl bg-[#F3F4F6]",
  injectSchema = true,
  children,
}: EntityImageProps) {
  const canonicalImageUrl = src.startsWith("http") ? src : `${SITE_URL}${src}`;
  const resolvedTitle = title || alt;
  const resolvedCaption =
    caption || `${alt} — P. SenthilBalaji (SenthilBalaji P), Scavex Ventures & Josiyar.in`;

  const imageObjectSchema = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    "@id": `${canonicalImageUrl}#entity-image`,
    url: canonicalImageUrl,
    contentUrl: canonicalImageUrl,
    thumbnailUrl: canonicalImageUrl,
    name: resolvedTitle,
    caption: resolvedCaption,
    description: alt,
    ...(keywords && keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
    width,
    height,
    encodingFormat: src.endsWith(".png") ? "image/png" : "image/jpeg",
    representativeOfPage,
    creator: { "@id": `${SITE_URL}/#person` },
    copyrightHolder: { "@id": `${SITE_URL}/#person` },
    about: { "@id": `${SITE_URL}/#person` },
    acquireLicensePage: `${SITE_URL}/media-profile`,
    creditText: "P. SenthilBalaji (SenthilBalaji P) — Scavex Ventures India Private Limited",
  };

  return (
    <figure
      itemScope
      itemType="https://schema.org/ImageObject"
      className={figureClassName}
    >
      {injectSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(imageObjectSchema) }}
        />
      )}
      <meta itemProp="contentUrl" content={canonicalImageUrl} />
      <meta itemProp="name" content={resolvedTitle} />
      <meta itemProp="description" content={resolvedCaption} />
      {keywords && keywords.length > 0 && (
        <meta itemProp="keywords" content={keywords.join(", ")} />
      )}
      <div className={wrapperClassName}>
        <Image
          src={src}
          alt={alt}
          title={resolvedTitle}
          width={width}
          height={height}
          unoptimized
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? undefined : loading}
          sizes={sizes}
          itemProp="thumbnail"
          className={className}
        />
        {children}
      </div>
      <figcaption itemProp="caption" className={captionClassName}>
        {alt}
      </figcaption>
    </figure>
  );
}
