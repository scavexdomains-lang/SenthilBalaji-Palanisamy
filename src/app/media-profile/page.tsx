import Link from "next/link";
import { ArrowRight, Camera, Mail, Phone } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/StructuredData";
import { SITE_CONFIG } from "@/content/site-config";
import {
  Breadcrumbs,
  ExecutiveSectionHeader,
  PageTailCrossLinks,
} from "@/components/EditorialPrimitives";
import {
  PressBioCopyKit,
  SocialShareAndPrintBar,
} from "@/components/InteractiveExperiences";

export const dynamic = "force-static";

export const metadata = buildPageMetadata("/media-profile");

export default function MediaProfilePage() {
  return (
    <>
      <StructuredData slug="/media-profile" />

      {/* Press Kit Banner */}
      <section className="border-b border-[#E2E8F0] bg-[#F3F4F6]/65 pt-8 pb-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Breadcrumbs slug="/media-profile" />
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="badge-pill">Page 18 · Official Executive Press Kit</span>
              <h1 className="font-editorial mt-3 text-3xl font-black tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
                Media &amp; Public Profile
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
                Approved biographical copy, official naming verification, and direct editorial press
                enquiry channels for <strong>Senthilbalaji P.</strong>
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="coral-card p-5">
                <p className="font-mono-tabular text-[0.65rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                  Press &amp; Media Desk
                </p>
                <div className="mt-2.5 space-y-1.5 text-sm text-[#0F172A]">
                  <p className="flex items-center gap-2 font-semibold">
                    <Mail className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
                    <a
                      href={`mailto:${SITE_CONFIG.verifiedContact.primaryEmail}?subject=Media%20Enquiry%20-%20Senthilbalaji%20P.`}
                      className="hover:text-[#8A6D3B] hover:underline"
                    >
                      {SITE_CONFIG.verifiedContact.primaryEmail}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 font-semibold">
                    <Phone className="h-4 w-4 text-[#8A6D3B]" aria-hidden="true" />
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

      {/* Approved Biographies & Visual Kit Link */}
      <section className="py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <ExecutiveSectionHeader
            index="Approved Press Copy"
            title="Fact-Checked Executive Biographies"
            subtitle="One-click copyable biographical statements for publications, conference programmes, and media directories."
          />

          <div className="mt-8">
            <PressBioCopyKit />
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="coral-card p-7">
              <p className="font-mono-tabular text-[0.65rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                Attribution Standards
              </p>
              <h3 className="font-editorial mt-2 text-xl font-bold text-[#0F172A]">
                Verified Name Variations
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                <li>• Executive Portfolio: <strong>Senthilbalaji P.</strong></li>
                <li>• Expanded Name: <strong>Senthilbalaji Palanisamy</strong></li>
                <li>• Scavex Corporate Record: <strong>Mr. P. SenthilBalaji</strong></li>
                <li>• Josiyar.in Attribution: <strong>Senthilbalaji.P</strong></li>
              </ul>
            </div>

            <div className="coral-card flex flex-col justify-between p-7">
              <div>
                <p className="font-mono-tabular text-[0.65rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                  Visual Assets
                </p>
                <h3 className="font-editorial mt-2 text-xl font-bold text-[#0F172A]">
                  Official Executive Portraits &amp; Emblems
                </h3>
                <p className="mt-2 text-sm text-[#475569]">
                  Browse high-resolution founder portraits and official Scavex / Josiyar brand
                  assets in the standalone Visual Gallery.
                </p>
              </div>
              <div className="mt-5">
                <Link href="/gallery" className="btn-light-primary !text-xs">
                  <Camera className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
                  <span>Open Executive Photo Gallery</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#E7DEC8] bg-[#FAF7F2] p-6 text-sm text-[#475569]">
            Editorial Integrity Policy: Only confirmed biography statements and official references
            are published here. Third-party press mentions or interviews are added only after
            public verification.
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <SocialShareAndPrintBar title="Media & Public Profile | Senthilbalaji P." />
            <Link href="/contact-senthilbalaji" className="editorial-link text-sm">
              <span>Submit Media or Speaking Request</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <PageTailCrossLinks slug="/media-profile" />
    </>
  );
}
