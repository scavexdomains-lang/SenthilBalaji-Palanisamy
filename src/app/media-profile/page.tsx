import Link from "next/link";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import { HeroStagger, RuleReveal } from "@/components/ExecutiveMotion";
import {
  ExecutiveMediaGallery,
  PressBioCopyKit,
  SocialShareAndPrintBar,
} from "@/components/InteractiveExperiences";

export const metadata = buildPageMetadata("/media-profile");

export default function MediaProfilePage() {
  return (
    <>
      <StructuredData slug="/media-profile" />

      {/* Press Kit Masthead */}
      <section className="hero-light-modern pt-10 pb-16">
        <div className="hero-light-bg">
          <div className="hero-light-glow" />
          <div className="hero-light-grid" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/media-profile" />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <HeroStagger>
                <span className="badge-pill">
                  18 · Official Executive Press Kit
                </span>
                <h1 className="font-editorial mt-3 text-4xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-6xl">
                  Media &amp; Public Profile
                </h1>
                <RuleReveal className="mt-6 w-28" />
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#0F172A]">
                  Verified executive biographical copy, approved photography, naming attribution
                  guidance, and direct editorial press enquiry channels for{" "}
                  <strong>Senthilbalaji P.</strong>, Founder &amp; Chief Executive Officer of{" "}
                  <strong>Scavex</strong>.
                </p>
              </HeroStagger>
            </div>
            <div className="lg:col-span-4">
              <div className="coral-card p-6">
                <p className="badge-pill !text-[0.65rem]">
                  Official Media &amp; Press Desk
                </p>
                <div className="mt-3 space-y-2 text-sm text-[#0F172A]">
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
                    <a
                      href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}?subject=Media%20Enquiry%20-%20Senthilbalaji%20P.`}
                      className="underline decoration-[#B89860] underline-offset-4"
                    >
                      {SITE_CONFIG.verifiedContact.primaryEmail}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#0F172A]" aria-hidden="true" />
                    <a href={SITE_CONFIG.verifiedContact.phoneHref}>
                      {SITE_CONFIG.verifiedContact.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approved Visual Gallery & Press Bio Kit */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Executive Visual Repository"
            title="Verified Portrait &amp; Documentary Imagery"
            subtitle="Inspect approved photography and domain visuals associated with Senthilbalaji P. and Scavex Ventures."
          />

          <div className="mt-10">
            <ExecutiveMediaGallery />
          </div>

          <div className="mt-20">
            <ExecutiveSectionHeader
              index="Approved Press Biographies"
              title="Fact-Grounded Executive Copy &amp; Printable Profile"
              subtitle="Copy standard editorial attributions verbatim or print/save the executive brief via your browser print menu."
            />
            <div className="mt-10">
              <PressBioCopyKit />
            </div>
          </div>

          <div className="mt-12 border border-[#E2E8F0] bg-[#F9FAFB] p-6 text-sm text-[#475569]">
            Editorial Integrity Notice: Only confirmed biography statements and official references
            are published here. Third-party press mentions or interviews are listed only after
            public verification.
          </div>

          <SocialShareAndPrintBar title="Media & Public Profile | Senthilbalaji P." />

          <div className="mt-8 flex flex-wrap gap-6">
            <Link href="/contact-senthilbalaji" className="editorial-link text-sm">
              <span>Submit Media or Speaking Enquiry</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/senthilbalaji-profile" className="editorial-link text-sm">
              <span>Read Full 9-Chapter Biography</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <PageTailCrossLinks slug="/media-profile" />
        </div>
      </section>
    </>
  );
}
