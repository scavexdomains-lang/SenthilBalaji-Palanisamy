import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { EditorialReveal, HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";
import {
  ExecutiveGalleryShowcase,
  SocialShareAndPrintBar,
} from "@/components/InteractiveExperiences";

export const dynamic = "force-static";

export const metadata = buildPageMetadata("/gallery");

export default function GalleryPage() {
  return (
    <>
      <StructuredData slug="/gallery" />

      {/* Gallery Masthead */}
      <section className="border-b border-[#E2E8F0] bg-[#F3F4F6]/65 pt-8 pb-12">

        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/gallery" />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <HeroStagger>
                <span className="badge-pill">Visual Archive &amp; Portraits</span>
                <h1 className="font-editorial mt-4 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                  Executive Photo Gallery
                </h1>
                <RuleReveal className="mt-6 w-24" />
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#475569]">
                  Verified photographs of <strong>{SITE_CONFIG.brandName}</strong>, official
                  corporate emblems of <strong>{SITE_CONFIG.verifiedContact.corporateName}</strong>{" "}
                  and <strong>Josiyar.in</strong>, alongside authentic engineering and heritage
                  imagery.
                </p>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link href="/media-profile" className="btn-light-primary">
                    <span>Executive Press Kit</span>
                    <ArrowRight className="h-4 w-4 text-[#D4BA8B]" aria-hidden="true" />
                  </Link>
                  <Link href="/contact-senthilbalaji" className="btn-light-secondary">
                    <span>Media Enquiries</span>
                  </Link>
                </div>
              </HeroStagger>
            </div>

            {/* Featured Primary Founder Portrait Spotlight */}
            <div className="lg:col-span-5">
              <EditorialReveal>
                <div className="coral-card overflow-hidden p-3.5">
                  <div className="relative aspect-[1080/1096] overflow-hidden rounded-xl bg-[#F3F4F6]">
                    <Image
                      src="/images/p-senthilbalaji-founder-scavex-ventures-naval-architect.jpg"
                      alt="P. SenthilBalaji (SenthilBalaji P / P Senthil Balaji) Founder of Scavex Ventures, Naval Architect, and Principal Astrologer at josiyar.in"
                      title="P. SenthilBalaji (SenthilBalaji P) — Official Executive Portrait | Scavex Ventures & Josiyar.in"
                      width={1080}
                      height={1096}
                      unoptimized
                      priority
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="mt-3.5 flex items-center justify-between gap-3 px-2 pb-1">
                    <div>
                      <p className="font-editorial text-lg font-bold text-[#0F172A]">
                        Senthilbalaji P.
                      </p>
                      <p className="font-mono-tabular text-[0.66rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                        Official Portrait · 1080×1096
                      </p>
                    </div>
                    <span className="badge-pill badge-live !text-[0.64rem]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Authentic
                    </span>
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filterable Gallery Archive */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="All Visuals"
            title="Verified Portraits, Emblems &amp; Domain Imagery"
            subtitle="Filter across Founder Portraits, Corporate Identity marks, and Maritime & Traditional advisory visuals. Click expand on any frame for full-screen preview."
          />

          <div className="mt-10">
            <ExecutiveGalleryShowcase includeCore />
          </div>

          <div className="mt-12 rounded-2xl border border-[#E7DEC8] bg-[#FAF7F2] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="font-editorial text-lg font-bold text-[#0F172A]">
                  Editorial Attribution &amp; Press Reproduction
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Every image published in this gallery is verified against{" "}
                  <strong>scavex.in</strong> and <strong>josiyar.in</strong>. No AI-synthesised
                  portraits or unverified stock claims are presented as documentary events.
                </p>
              </div>
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexFounder}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-light-secondary shrink-0 !min-h-[40px] !text-xs"
              >
                <span>Verify on Scavex.in</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8">
            <SocialShareAndPrintBar title="Executive Photo Gallery | Senthilbalaji P." />
          </div>

          <PageTailCrossLinks slug="/gallery" />
        </div>
      </section>
    </>
  );
}
