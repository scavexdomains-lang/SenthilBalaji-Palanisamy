import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";
import { getPageEntry, getRelatedPages, PAGES_REGISTRY } from "@/content/pages-registry";

export function Breadcrumbs({ slug }: { slug: string }) {
  const page = getPageEntry(slug);
  if (slug === "/") return null;

  return (
    <div className="bento-meta-bar mb-8 flex flex-wrap items-center justify-between gap-4">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
        <Link href="/" className="font-bold text-[#0F172A] hover:text-[#0066FF]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <span>{page.group}</span>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <span aria-current="page" className="font-bold text-[#0066FF]">
          {page.shortLabel}
        </span>
      </nav>

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 text-[0.72rem] font-bold tracking-tight text-[#0F172A] transition-colors hover:border-[#0066FF]/40 hover:text-[#0066FF]"
      >
        <ArrowLeft className="h-3.5 w-3.5 text-[#0066FF]" aria-hidden="true" />
        <span>Executive Home</span>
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
        <h2 className="font-editorial text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
          {title}
        </h2>
        <span className="section-pill-badge">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{index}</span>
        </span>
      </div>
      {subtitle && (
        <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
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
    <figure className="relative rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-[0_16px_44px_-14px_rgba(0,102,255,0.14),0_10px_24px_-12px_rgba(15,23,42,0.08)]">
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-[#F1F5F9] ${
          aspect === "tall" ? "aspect-[4/4.35]" : "aspect-[907/920]"
        }`}
      >
        <Image
          src={SITE_CONFIG.portraitPath}
          alt={SITE_CONFIG.portraitAlt}
          width={907}
          height={920}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 42vw, 460px"
          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
        />
      </div>
      <figcaption className="mt-3 flex items-center justify-between gap-3 px-1.5 pt-1 pb-0.5">
        <div>
          <p className="font-editorial text-lg font-bold text-[#0F172A]">
            {SITE_CONFIG.brandName}
          </p>
          <p className="font-mono-tabular text-[0.68rem] font-bold tracking-[0.06em] uppercase text-[#0066FF]">
            {caption || "Founder & Chief Executive Officer · Scavex"}
          </p>
        </div>
        <span className="badge-pill badge-live !px-2.5 !py-1 !text-[0.65rem]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" aria-hidden="true" />
          Verified
        </span>
      </figcaption>
    </figure>
  );
}

export function PageTailCrossLinks({ slug }: { slug: string }) {
  const current = getPageEntry(slug);
  const related = getRelatedPages(slug);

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
      aria-label="Related Executive Pages"
      className="border-t border-[#E2E8F0] bg-[#FFFFFF] py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="section-pill-header">
          <div>
            <span className="font-mono-tabular text-[0.7rem] font-bold tracking-[0.12em] uppercase text-[#0066FF]">
              Continue Exploring
            </span>
            <h2 className="font-editorial mt-1 text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Related Executive Profiles &amp; Briefings
            </h2>
          </div>
          <a
            href={SITE_CONFIG.officialExternalLinks.scavexHome}
            target="_blank"
            rel="noopener noreferrer"
            className="section-pill-badge"
          >
            <span>Scavex.in Official</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Clean Modern Related Grid */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={item.slug}
              className="coral-card group flex items-center justify-between gap-4 p-5 hover:-translate-y-0.5"
            >
              <div className="min-w-0">
                <span className="font-mono-tabular text-[0.68rem] font-bold uppercase tracking-wider text-[#0066FF]">
                  {String(item.index).padStart(2, "0")} · {item.group}
                </span>
                <p className="font-editorial mt-1 text-lg font-bold text-[#0F172A] group-hover:text-[#0066FF]">
                  {item.shortLabel}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#64748B]">
                  {item.metaDescription}
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#0066FF] transition-colors group-hover:bg-[#0066FF] group-hover:text-white">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {/* Sequential Back / Forward Controls */}
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#E2E8F0] pt-6 sm:flex-row sm:items-center">
          {prevPage && (
            <Link href={prevPage.slug} className="btn-light-secondary !min-h-[42px] !text-xs">
              <ArrowLeft className="h-3.5 w-3.5 text-[#0066FF]" aria-hidden="true" />
              <span>Previous: {prevPage.shortLabel}</span>
            </Link>
          )}
          {nextPage && (
            <Link href={nextPage.slug} className="btn-light-primary !min-h-[42px] !text-xs">
              <span>Next: {nextPage.shortLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
