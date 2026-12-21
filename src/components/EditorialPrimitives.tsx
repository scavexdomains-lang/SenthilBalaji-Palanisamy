import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";
import { getPageEntry, getRelatedPages, PAGES_REGISTRY } from "@/content/pages-registry";

export function Breadcrumbs({ slug }: { slug: string }) {
  const page = getPageEntry(slug);
  if (slug === "/") return null;

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E3DB] pb-4">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#666A70]">
        <Link href="/" className="font-semibold text-[#172B45] hover:underline">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <span>{page.group}</span>
        <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
        <span aria-current="page" className="font-semibold text-[#7D6435]">
          {page.shortLabel}
        </span>
      </nav>

      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold tracking-[0.12em] uppercase text-[#172B45] hover:text-[#7D6435]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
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
    <div className="border-b border-[#E7E3DB] pb-5">
      <span className="font-mono-tabular block text-[0.69rem] font-semibold tracking-[0.18em] uppercase text-[#7D6435]">
        {index}
      </span>
      <h2 className="font-editorial mt-2 text-3xl font-medium tracking-tight text-[#172B45] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#666A70] sm:text-base">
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
    <figure className="relative border border-[#E7E3DB] bg-white p-3 shadow-[0_24px_60px_-24px_rgba(23,43,69,0.16)]">
      <div
        className={`relative w-full overflow-hidden bg-[#F0EEE8] ${
          aspect === "tall" ? "aspect-[4/4.4]" : "aspect-[907/920]"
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
      <figcaption className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#E7E3DB] px-1 pt-3">
        <div>
          <p className="font-editorial text-lg font-semibold text-[#172B45]">
            {SITE_CONFIG.brandName}
          </p>
          <p className="font-mono-tabular text-[0.66rem] font-medium tracking-[0.12em] uppercase text-[#7D6435]">
            {caption || "Founder & Chief Executive Officer · Scavex"}
          </p>
        </div>
        <span className="font-mono-tabular text-[0.65rem] text-[#666A70]">IN-TN</span>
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
      className="border-t border-[#E7E3DB] bg-[#FFFFFF] py-16"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E7E3DB] pb-5">
          <div>
            <p className="font-mono-tabular text-[0.68rem] font-semibold tracking-[0.18em] uppercase text-[#7D6435]">
              Further Reading
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-medium text-[#172B45] sm:text-3xl">
              Related Executive Profiles &amp; Institutional Notes
            </h2>
          </div>
          <a
            href={SITE_CONFIG.officialExternalLinks.scavexHome}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-xs"
          >
            <span>Scavex Official Website</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Clean Horizontal Ruled Index (Non-Repetitive Cards) */}
        <div className="divide-y divide-[#E7E3DB]">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={item.slug}
              className="group grid items-center gap-3 py-5 transition-colors hover:bg-[#F8F7F3] sm:grid-cols-12 sm:px-3"
            >
              <span className="font-mono-tabular text-xs font-semibold text-[#7D6435] sm:col-span-2">
                {String(item.index).padStart(2, "0")} · {item.group}
              </span>
              <span className="font-editorial text-xl font-medium text-[#172B45] group-hover:underline sm:col-span-4">
                {item.shortLabel}
              </span>
              <span className="text-sm text-[#666A70] sm:col-span-5">
                {item.metaDescription}
              </span>
              <span className="flex justify-end text-[#172B45] sm:col-span-1">
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>

        {/* Sequential Back / Forward Controls */}
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#E7E3DB] pt-6 sm:flex-row sm:items-center">
          {prevPage && (
            <Link
              href={prevPage.slug}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#E7E3DB] bg-[#F8F7F3] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#202329] transition-colors hover:border-[#172B45] hover:text-[#172B45]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Previous: {prevPage.shortLabel}</span>
            </Link>
          )}
          {nextPage && (
            <Link
              href={nextPage.slug}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#172B45] bg-[#172B45] px-5 py-2 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-[#0F1F34]"
            >
              <span>Next: {nextPage.shortLabel}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
