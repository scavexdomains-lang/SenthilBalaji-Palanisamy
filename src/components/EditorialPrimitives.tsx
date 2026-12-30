import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Layers } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";
import { getPageEntry, getRelatedPages, PAGES_REGISTRY } from "@/content/pages-registry";
import { EntityImage } from "@/components/EntityImage";
import { RelatedDossiers } from "@/components/RelatedDossiers";
import { WikiInfobox } from "@/components/WikiInfobox";

export function Breadcrumbs({ slug }: { slug: string }) {
  const page = getPageEntry(slug);
  if (slug === "/") return null;

  return (
    <div className="bento-meta-bar mb-6 flex flex-wrap items-center justify-between gap-4">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
        <Link href="/" className="font-bold text-[#0F172A] hover:text-[#8A6D3B]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <span>{page.group}</span>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <span aria-current="page" className="font-bold text-[#8A6D3B]">
          {page.shortLabel}
        </span>
      </nav>

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-[0.72rem] font-bold tracking-tight text-[#0F172A] transition-colors hover:border-[#B89860] hover:text-[#8A6D3B]"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
        <span>Back to Overview</span>
      </Link>
    </div>
  );
}

export function ExecutiveSectionHeader({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <div className="section-pill-header">
        <h2 className="font-editorial text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
          {title}
        </h2>
        <span className="section-pill-badge">
          <Layers className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
          <span>{index}</span>
        </span>
      </div>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function ExecutivePortrait({
  priority = false,
  caption,
  aspect = "portrait",
}: {
  priority?: boolean;
  caption?: string;
  aspect?: "portrait" | "tall";
}) {
  return (
    <div className="relative rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0_18px_46px_-14px_rgba(15,23,42,0.12)]">
      <EntityImage
        src={SITE_CONFIG.portraitPath}
        alt={SITE_CONFIG.portraitAlt}
        title={SITE_CONFIG.portraitAlt}
        caption={SITE_CONFIG.disambiguatingDescription}
        width={1080}
        height={1096}
        representativeOfPage
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 42vw, 460px"
        wrapperClassName={`relative w-full overflow-hidden rounded-xl bg-[#F3F4F6] ${
          aspect === "tall" ? "aspect-[4/4.35]" : "aspect-[1080/1096]"
        }`}
        className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
        captionClassName="sr-only"
      />
      <div className="mt-3 flex items-center justify-between gap-3 px-1.5 pt-1 pb-0.5">
        <div>
          <p className="font-editorial text-lg font-bold text-[#0F172A]">
            {SITE_CONFIG.brandName}
          </p>
          <p className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.06em] uppercase text-[#8A6D3B]">
            {caption || "Founder & Chief Executive Officer · Scavex"}
          </p>
        </div>
        <span className="badge-pill badge-live !px-2.5 !py-1 !text-[0.65rem]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
          Verified
        </span>
      </div>
    </div>
  );
}

/* Streamlined Page Navigation Footer — concise & non-repetitive */
export function PageTailCrossLinks({ slug }: { slug: string }) {
  const current = getPageEntry(slug);
  const related = getRelatedPages(slug).slice(0, 3);

  const prevPage =
    current.index > 1
      ? PAGES_REGISTRY.find((p) => p.index === current.index - 1)
      : PAGES_REGISTRY[PAGES_REGISTRY.length - 1];
  const nextPage =
    current.index < PAGES_REGISTRY.length
      ? PAGES_REGISTRY.find((p) => p.index === current.index + 1)
      : PAGES_REGISTRY[0];

  return (
    <section
      aria-label="Page Navigation"
      className="mt-12 border-t border-[#E2E8F0] bg-white py-12"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <WikiInfobox />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#F1F5F9] pb-5">
          <div>
            <span className="font-mono-tabular text-[0.68rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
              Related Sections
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={item.slug}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F9FAFB] px-3.5 py-1.5 text-xs font-bold text-[#0F172A] transition-colors hover:border-[#B89860] hover:bg-[#FAF7F2]"
                >
                  <span>{item.shortLabel}</span>
                  <ArrowRight className="h-3 w-3 text-[#8A6D3B]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <a
            href={SITE_CONFIG.officialExternalLinks.scavexHome}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-light-secondary !min-h-[38px] !rounded-full !px-4 !py-1.5 !text-xs"
          >
            <span>Scavex.in Official</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          {prevPage && (
            <Link href={prevPage.slug} className="btn-light-secondary !min-h-[40px] !text-xs">
              <ArrowLeft className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
              <span>Previous: {prevPage.shortLabel}</span>
            </Link>
          )}
          {nextPage && (
            <Link href={nextPage.slug} className="btn-light-primary !min-h-[40px] !text-xs">
              <span>Next: {nextPage.shortLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
            </Link>
          )}
        </div>

        <RelatedDossiers currentSlug={slug} />
      </div>
    </section>
  );
}
