import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/content/site-config";
import { getPageEntry, getRelatedPages, PAGES_REGISTRY } from "@/content/pages-registry";

export function Breadcrumbs({
  slug,
  dark = false,
}: {
  slug: string;
  dark?: boolean;
}) {
  const page = getPageEntry(slug);
  if (slug === "/") return null;

  const textMuted = dark ? "text-[#9ca3af]" : "text-[#555e6b]";
  const textStrong = dark ? "text-[#f8f7f4]" : "text-[#111418]";

  return (
    <nav aria-label="Breadcrumb" className={`mb-5 flex flex-wrap items-center gap-2 text-xs ${textMuted}`}>
      <Link href="/" className={`font-medium transition-colors hover:underline ${textStrong}`}>
        Home
      </Link>
      <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
      <span>{page.group}</span>
      <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
      <span aria-current="page" className={`font-semibold ${dark ? "text-[#d4ad4e]" : "text-[#856114]"}`}>
        {page.shortLabel}
      </span>
    </nav>
  );
}

export function ExecutivePortrait({
  priority = false,
  variant = "framed",
  caption,
}: {
  priority?: boolean;
  variant?: "framed" | "minimal" | "dark";
  caption?: string;
}) {
  const frameClass =
    variant === "dark"
      ? "border-[#d4ad4e]/40 bg-[#1c2026] text-[#e5e7eb]"
      : variant === "minimal"
      ? "border-[#d8d2c5] bg-white text-[#2e343d]"
      : "border-[#b88c2e]/45 bg-[#121519] text-[#f8f7f4]";

  return (
    <figure className={`overflow-hidden rounded-xl border shadow-xl ${frameClass}`}>
      <div className="relative aspect-[907/920] w-full bg-[#f8f7f4]">
        <Image
          src={SITE_CONFIG.portraitPath}
          alt={SITE_CONFIG.portraitAlt}
          width={907}
          height={920}
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 42vw, 440px"
          className="h-full w-full object-cover object-top"
        />
      </div>
      <figcaption className="border-t border-white/10 px-5 py-3.5">
        <p className="font-display text-sm font-bold tracking-tight">
          {SITE_CONFIG.brandName}
        </p>
        <p className={`mt-0.5 text-xs ${variant === "minimal" ? "text-[#555e6b]" : "text-[#d4ad4e]"}`}>
          {caption || SITE_CONFIG.officialCorporateTitle}
        </p>
      </figcaption>
    </figure>
  );
}

export function VerifiedEntityPill({
  label = "Verified Corporate Record · Scavex Ventures India Pvt. Ltd.",
  dark = false,
}: {
  label?: string;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
        dark
          ? "border-[#d4ad4e]/40 bg-[#1c2026] text-[#f3e6c3]"
          : "border-[#b88c2e]/40 bg-[#fbf6ea] text-[#5e440c]"
      }`}
    >
      <CheckCircle2
        className={`h-3.5 w-3.5 shrink-0 ${dark ? "text-[#d4ad4e]" : "text-[#135d47]"}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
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
      className="border-t border-[#e3dfd6] bg-[#f1eee7] py-14"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-tabular text-xs font-bold tracking-[0.16em] uppercase text-[#856114]">
              Continue Exploring
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#111418]">
              Connected Executive &amp; Organisational Profiles
            </h2>
          </div>
          <a
            href={SITE_CONFIG.officialExternalLinks.scavexHome}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#121519]/20 bg-white px-4 py-2 text-xs font-semibold text-[#111418] transition-colors hover:border-[#856114] hover:text-[#856114]"
          >
            <span>Scavex Official Website</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={item.slug}
              className="group flex flex-col justify-between rounded-lg border border-[#d8d2c5] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#b88c2e] hover:shadow-md"
            >
              <div>
                <span className="font-mono-tabular text-[0.7rem] font-semibold uppercase tracking-wider text-[#856114]">
                  Page {String(item.index).padStart(2, "0")} · {item.group}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-[#111418] group-hover:text-[#135d47]">
                  {item.shortLabel}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#555e6b]">
                  {item.metaDescription}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#135d47]">
                <span>Read profile</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>

        {/* Sequential Back / Forward Navigation */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#d8d2c5] pt-6 sm:flex-row sm:items-center">
          {prevPage && (
            <Link
              href={prevPage.slug}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#d8d2c5] bg-white px-4 py-2 text-xs font-semibold text-[#2e343d] transition-colors hover:border-[#121519] hover:text-[#111418]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Previous: {prevPage.shortLabel}
              </span>
            </Link>
          )}
          {nextPage && (
            <Link
              href={nextPage.slug}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#121519] bg-[#121519] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1c2026]"
            >
              <span>
                Next: {nextPage.shortLabel}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#d4ad4e]" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
