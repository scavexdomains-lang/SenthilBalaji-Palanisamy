"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Maximize2,
  Printer,
  Search,
  Share2,
  X,
} from "lucide-react";
import { PRESS_BIOS, VERIFIED_MILESTONES } from "@/content/biography";
import { SCAVEX_DIVISIONS, type ScavexDivision } from "@/content/scavex-facts";
import { SITE_CONFIG } from "@/content/site-config";

const PERSPECTIVES = [
  {
    roman: "01",
    title: "Engineering Rigour in Enterprise Building",
    href: "/leadership-philosophy",
    kicker: "Operational Discipline",
    excerpt:
      "Drawn from Mechanical Engineering, Shipbuilding and Naval Architecture, and Owner's Representative oversight on the Government of India research vessel RV Sindhu Sadhana (IMO 9608855), Senthilbalaji P. treats organisational design as an exercise in structural tolerances and verifiable accountability.",
    points: [
      "Technical feasibility and statutory documentation precede public expansion.",
      "Commercial delivery units remain cleanly separated from corporate governance.",
      "Long-horizon durability outweighs short-term speculative publicity.",
    ],
  },
  {
    roman: "02",
    title: "Unified Vision Across Traditional & Modern Sectors",
    href: "/business-vision",
    kicker: "Strategic Outlook",
    excerpt:
      "Through Scavex Ventures India Private Limited, he bridges heritage knowledge systems—most visibly through Vedic advisory platform Josiyar.in—with contemporary technical consulting, industrial trade, and digital enterprise workflows.",
    points: [
      "26 commercial verticals structured across 116 subcategories.",
      "11 Memorandum of Association institutional capabilities (Sections 27–37).",
      "Clear separation between commercial operations and Scavex Uplift India Foundation.",
    ],
  },
  {
    roman: "03",
    title: "Calm Decision-Making & Advisory Clarity",
    href: "/corporate-leadership",
    kicker: "Executive Temperament",
    excerpt:
      "Decades of engagement with both technical engineering and classical Vedic consultation inform an executive leadership style marked by attentive listening, measured risk assessment, and transparent stakeholder communication.",
    points: [
      "Board accountability alongside Managing Director Varadaraj Sinduja.",
      "Explicit non-government disclaimers on public-welfare initiatives.",
      "Consistent compliance under Registrar of Companies, Coimbatore.",
    ],
  },
  {
    roman: "04",
    title: "Institutional Integrity & Regional Empowerment",
    href: "/professional-principles",
    kicker: "Ethical Standards",
    excerpt:
      "Anchored in Udumalpet, Tamil Nadu, Scavex's stated mission centres on broadening economic participation and contributing toward higher per capita income through structured, lawful enterprise development.",
    points: [
      "Zero unverified claims regarding ownership percentages, awards, or revenue.",
      "Strict protection of private residential information.",
      "Accessible corporate desk routing during standard business hours.",
    ],
  },
];

export function HomePerspectivesExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = PERSPECTIVES[activeIndex];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-5">
        {PERSPECTIVES.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.roman}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isSelected}
              className={`flex w-full items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all ${
                isSelected
                  ? "border-[#0F172A] bg-[#0F172A] text-white shadow-[0_12px_28px_-8px_rgba(15,23,42,0.35)]"
                  : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#B89860] hover:bg-[#FAF7F2]"
              }`}
            >
              <div className="flex items-center gap-3.5">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono-tabular text-xs font-bold ${
                    isSelected ? "bg-white/15 text-[#D4BA8B]" : "bg-[#FAF7F2] text-[#8A6D3B] ring-1 ring-[#E7DEC8]"
                  }`}
                >
                  {item.roman}
                </span>
                <span className="font-corporate text-sm font-bold sm:text-[0.95rem]">
                  {item.title}
                </span>
              </div>
              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform ${
                  isSelected ? "translate-x-0.5 text-[#D4BA8B]" : "text-[#64748B]"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div className="coral-card flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.roman}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="badge-pill">
              Pillar {active.roman} · {active.kicker}
            </span>
            <h3 className="font-editorial mt-4 text-2xl font-bold text-[#0F172A] sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              {active.excerpt}
            </p>
            <ul className="mt-6 space-y-2.5 border-t border-[#F1F5F9] pt-5 text-sm text-[#334155]">
              {active.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#8A6D3B]"
                    aria-hidden="true"
                  />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Link href={active.href} className="editorial-link text-sm">
                <span>Read full perspective</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function InteractiveMilestoneTimeline() {
  const [filter, setFilter] = useState<string>("All");
  const cats = ["All", "Academic & Maritime", "Traditional Advisory", "Corporate Leadership"];

  const visible = useMemo(
    () =>
      filter === "All"
        ? VERIFIED_MILESTONES
        : VERIFIED_MILESTONES.filter((m) => m.category === filter),
    [filter]
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Filter verified career milestones"
        className="mb-8 flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-5"
      >
        {cats.map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-bold transition-all ${
                active
                  ? "border-[#0F172A] bg-[#0F172A] text-white shadow-sm"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#B89860] hover:text-[#0F172A]"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="relative space-y-6 border-s-2 border-[#E7DEC8] ps-6 sm:ps-10">
        {visible.map((m) => (
          <article key={m.id} className="coral-card relative p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="absolute -left-[33px] top-8 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#8A6D3B] shadow-[0_0_0_3px_#FAF7F2] sm:-left-[49px]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="badge-pill">{m.period}</span>
              <span className="font-mono-tabular text-[0.7rem] font-semibold uppercase tracking-wider text-[#64748B]">
                {m.category}
              </span>
            </div>
            <h3 className="font-editorial mt-3 text-2xl font-bold text-[#0F172A]">
              {m.title}
            </h3>
            <p className="mt-1 text-sm font-semibold text-[#8A6D3B]">{m.organisation}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">{m.details}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export interface GalleryPhotoItem {
  id: string;
  src: string;
  category: "Founder Portrait" | "Corporate Identity" | "Domain Heritage";
  title: string;
  caption: string;
  sourceLabel: string;
  width: number;
  height: number;
  isPortrait?: boolean;
}

export const EXECUTIVE_GALLERY_ITEMS: GalleryPhotoItem[] = [
  {
    id: "portrait-highres",
    src: "/images/p-senthilbalaji-founder-scavex-ventures-naval-architect.jpg",
    category: "Founder Portrait",
    title: "P. SenthilBalaji (SenthilBalaji P) — Official Executive Portrait",
    caption:
      "P. SenthilBalaji Founder of Scavex Ventures, Naval Architect (IIT Madras), and Principal Astrologer at josiyar.in",
    sourceLabel: "Official Studio Release (1080×1096)",
    width: 1080,
    height: 1096,
    isPortrait: true,
  },
  {
    id: "portrait-scavex",
    src: "/images/senthilbalaji-p-scavex-ceo-official-portrait.jpg",
    category: "Founder Portrait",
    title: "SenthilBalaji P (P Senthil Balaji) — Scavex Founder Portrait",
    caption:
      "SenthilBalaji P Managing Director and Founder of Scavex Ventures India Private Limited in Udumalpet",
    sourceLabel: "Scavex Official Archive (907×920)",
    width: 907,
    height: 920,
    isPortrait: true,
  },
  {
    id: "scavex-emblem",
    src: "/images/scavex-emblem.jpg",
    category: "Corporate Identity",
    title: "Scavex Ventures Corporate Emblem — P. SenthilBalaji",
    caption:
      "Scavex Ventures India Private Limited institutional emblem led by Founder & CEO P. SenthilBalaji",
    sourceLabel: "Scavex Corporate Identity (920×920)",
    width: 920,
    height: 920,
  },
  {
    id: "scavex-wordmark",
    src: "/images/scavex-logo.png",
    category: "Corporate Identity",
    title: "Scavex Ventures India Pvt Ltd Official Wordmark",
    caption:
      "Scavex Ventures India Private Limited official brand mark (CIN U24290TZ2020PTC035201)",
    sourceLabel: "Scavex Brand Registry (640×200)",
    width: 640,
    height: 200,
  },
  {
    id: "josiyar-brand",
    src: "/images/josiyar-logo.png",
    category: "Corporate Identity",
    title: "Josiyar.in — The Guru of Kaliyuga Ecosystem Identity",
    caption:
      "Josiyar.in digital Vedic Scientific Astrology logo led by Principal Astrologer Senthilbalaji.P",
    sourceLabel: "Josiyar.in Official Identity (1703×667)",
    width: 1703,
    height: 667,
  },
  {
    id: "corporate-hq",
    src: "/images/scavex-ventures-p-senthilbalaji-corporate-hq.jpg",
    category: "Corporate Identity",
    title: "Scavex Ventures Corporate Administration — Udumalpet",
    caption:
      "Scavex Ventures multi-division corporate architecture guided by P. SenthilBalaji",
    sourceLabel: "Corporate Visual Archive (920×612)",
    width: 920,
    height: 612,
  },
  {
    id: "maritime-vessel",
    src: "/images/p-senthilbalaji-rv-sindhu-sadhana-maritime-engineering.jpg",
    category: "Domain Heritage",
    title: "Naval Architecture — Vik-Sandvik & RV Sindhu Sadhana",
    caption:
      "P. SenthilBalaji marine engineering heritage: Vik-Sandvik (Wärtsilä) and CSIR–NIO RV Sindhu Sadhana (IMO 9608855)",
    sourceLabel: "Domain Visual Reference (860×484)",
    width: 860,
    height: 484,
  },
  {
    id: "executive-advisory",
    src: "/images/senthilbalaji-p-executive-consulting-scavex.jpg",
    category: "Domain Heritage",
    title: "Executive Consulting & Corporate Structuring — Scavex",
    caption:
      "SenthilBalaji P strategic advisory across 26 commercial divisions and institutional planning",
    sourceLabel: "Executive Visual Archive (860×574)",
    width: 860,
    height: 574,
  },
  {
    id: "vedic-lotus",
    src: "/images/p-senthilbalaji-vedic-astrology-josiyar-heritage.jpg",
    category: "Domain Heritage",
    title: "Siddhar Boghar Vedic Astrology & Vasthu Shastra",
    caption:
      "Classical Siddhar Boghar lineage Vedic Astrology, Numerology, Prasanna and Vasthu guidance by P. SenthilBalaji",
    sourceLabel: "Traditional Visual Archive (860×688)",
    width: 860,
    height: 688,
  },
];

export function ExecutiveMediaGallery() {
  return <ExecutiveGalleryShowcase compact />;
}

export function ExecutiveGalleryShowcase({ compact = false }: { compact?: boolean }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const categories = ["All", "Founder Portrait", "Corporate Identity", "Domain Heritage"];

  const itemsToDisplay = useMemo(() => {
    const base = compact ? EXECUTIVE_GALLERY_ITEMS.slice(0, 4) : EXECUTIVE_GALLERY_ITEMS;
    if (activeCategory === "All") return base;
    return base.filter((i) => i.category === activeCategory);
  }, [activeCategory, compact]);

  const openModal = (item: GalleryPhotoItem) => {
    const idx = EXECUTIVE_GALLERY_ITEMS.findIndex((i) => i.id === item.id);
    setSelectedIndex(idx >= 0 ? idx : 0);
    dialogRef.current?.showModal();
  };

  const selected = selectedIndex !== null ? EXECUTIVE_GALLERY_ITEMS[selectedIndex] : null;

  const stepImage = (delta: number) => {
    if (selectedIndex === null) return;
    const len = EXECUTIVE_GALLERY_ITEMS.length;
    setSelectedIndex((selectedIndex + delta + len) % len);
  };

  return (
    <div>
      {!compact && (
        <div
          role="group"
          aria-label="Filter gallery by category"
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] pb-5"
        >
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-bold transition-all ${
                    active
                      ? "border-[#0F172A] bg-[#0F172A] text-white shadow-sm"
                      : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#B89860] hover:text-[#0F172A]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <span className="font-mono-tabular text-xs font-semibold text-[#64748B]">
            Showing {itemsToDisplay.length} of {EXECUTIVE_GALLERY_ITEMS.length} verified visuals
          </span>
        </div>
      )}

      <div className={`grid gap-6 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {itemsToDisplay.map((item) => (
          <figure key={item.id} className="coral-card group overflow-hidden p-3">
            <div
              className={`relative overflow-hidden rounded-xl bg-[#F3F4F6] ${
                item.isPortrait ? "aspect-[4/4.2]" : "aspect-[16/10]"
              }`}
            >
              <Image
                src={item.src}
                alt={item.caption}
                width={item.width}
                height={item.height}
                loading="lazy"
                className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                  item.src.endsWith(".png") ? "object-contain p-6 bg-white" : "object-cover object-top"
                }`}
              />
              <button
                type="button"
                onClick={() => openModal(item)}
                aria-label={`Inspect ${item.title}`}
                className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/95 text-[#0F172A] shadow-md transition-colors hover:bg-[#0F172A] hover:text-white"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <figcaption className="mt-3.5 px-2 pb-1">
              <div className="flex items-center justify-between gap-2">
                <span className="badge-pill !px-2.5 !py-0.5 !text-[0.62rem]">
                  {item.category}
                </span>
                <span className="font-mono-tabular text-[0.62rem] text-[#64748B]">
                  {item.width}×{item.height}
                </span>
              </div>
              <p className="font-editorial mt-2 text-lg font-bold text-[#0F172A]">
                {item.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Interactive Lightbox Dialog with Prev/Next */}
      <dialog
        ref={dialogRef}
        aria-label={selected?.title || "Image Preview"}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        className="mx-auto my-auto w-[min(900px,calc(100dvw-2rem))] rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-2xl backdrop:bg-[#0F172A]/65"
      >
        {selected && (
          <div>
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-[#F1F5F9] pb-3">
              <div>
                <span className="badge-pill !text-[0.62rem]">{selected.sourceLabel}</span>
                <p className="font-editorial mt-1.5 text-lg font-bold text-[#0F172A]">
                  {selected.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close image preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F9FAFB] text-[#0F172A] hover:bg-[#0F172A] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative flex items-center justify-center rounded-xl bg-[#F3F4F6] p-2">
              <Image
                src={selected.src}
                alt={selected.caption}
                width={selected.width}
                height={selected.height}
                className="max-h-[65dvh] w-full rounded-lg object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-lg text-xs text-[#475569]">{selected.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepImage(-1)}
                  aria-label="Previous image"
                  className="btn-light-secondary !min-h-[38px] !rounded-full !px-4 !py-1.5 !text-xs"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepImage(1)}
                  aria-label="Next image"
                  className="btn-light-primary !min-h-[38px] !rounded-full !px-4 !py-1.5 !text-xs"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

const CLUSTERS: Array<"All" | ScavexDivision["cluster"]> = [
  "All",
  "Advisory & Governance",
  "Engineering & Infrastructure",
  "Culture, Media & Spiritual",
  "Technology & Commerce",
  "Industry, Agri & Health",
];

export function InteractiveDivisionsDirectory() {
  const [cluster, setCluster] = useState<"All" | ScavexDivision["cluster"]>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return SCAVEX_DIVISIONS.filter((d) => {
      const mC = cluster === "All" || d.cluster === cluster;
      const mQ =
        !query ||
        d.name.toLowerCase().includes(query) ||
        d.summary.toLowerCase().includes(query) ||
        d.cluster.toLowerCase().includes(query);
      return mC && mQ;
    });
  }, [cluster, q]);

  return (
    <div>
      <div className="coral-card mb-8 flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter divisions by sector" className="flex flex-wrap gap-2">
          {CLUSTERS.map((c) => {
            const active = cluster === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCluster(c)}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? "border-[#0F172A] bg-[#0F172A] text-white shadow-sm"
                    : "border-[#E2E8F0] bg-[#F9FAFB] text-[#475569] hover:border-[#B89860] hover:text-[#0F172A]"
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
        <search className="relative w-full lg:w-72">
          <label htmlFor="div-search" className="visually-hidden">
            Search Scavex business divisions
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            id="div-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter 26 divisions..."
            className="min-h-[42px] w-full rounded-xl border border-[#CBD5E1] bg-[#F9FAFB] py-2 pr-3 pl-10 text-sm text-[#0F172A]"
          />
        </search>
      </div>

      <p className="mb-4 text-xs font-semibold text-[#64748B]" aria-live="polite">
        Displaying {filtered.length} of {SCAVEX_DIVISIONS.length} verified commercial divisions
      </p>

      <div className="space-y-3">
        {filtered.map((d) => (
          <div
            key={d.number}
            className="coral-card grid gap-3 p-5 md:grid-cols-12 md:items-center"
          >
            <div className="md:col-span-3">
              <span className="badge-pill !text-[0.65rem]">DIV {d.number}</span>
              <p className="mt-1 text-xs font-medium text-[#64748B]">{d.cluster}</p>
            </div>
            <div className="font-editorial text-lg font-bold text-[#0F172A] md:col-span-3">
              {d.name}
            </div>
            <div className="text-sm text-[#475569] md:col-span-4">{d.summary}</div>
            <div className="md:col-span-2 md:text-right">
              <a
                href={d.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[#E7DEC8] bg-[#FAF7F2] px-3 py-1.5 text-xs font-bold text-[#0F172A] hover:bg-[#0F172A] hover:text-white"
              >
                <span>Scavex.in</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PressBioCopyKit() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2500);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <div className="space-y-6">
      <div aria-live="polite" className="visually-hidden">
        {copiedKey ? "Biography copied to clipboard." : ""}
      </div>

      {[
        {
          key: "short50",
          label: "Short Executive Bio (Approx. 50 Words)",
          usage: "For speaker introductions, programmes, and concise editorial references.",
          text: PRESS_BIOS.short50,
        },
        {
          key: "standard120",
          label: "Standard Official Bio (Approx. 120 Words)",
          usage: "For corporate profiles, conference dossiers, and media fact-checking.",
          text: PRESS_BIOS.standard120,
        },
      ].map((item) => (
        <article key={item.key} className="coral-card p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F1F5F9] pb-4">
            <div>
              <h3 className="font-editorial text-xl font-bold text-[#0F172A] sm:text-2xl">
                {item.label}
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">{item.usage}</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(item.key, item.text)}
              className="btn-light-primary !min-h-[40px] !rounded-full !px-5 !py-2 !text-xs"
            >
              {copiedKey === item.key ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#D4BA8B]" aria-hidden="true" />
                  <span>Copy Biography</span>
                </>
              )}
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-base">{item.text}</p>
        </article>
      ))}
    </div>
  );
}

export function SocialShareAndPrintBar({ title }: { title: string }) {
  const [status, setStatus] = useState("");

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        setStatus("Shared successfully.");
        return;
      } catch {
        // fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Canonical link copied to clipboard.");
      setTimeout(() => setStatus(""), 2500);
    } catch {
      setStatus("Copy the page URL from the browser bar.");
    }
  };

  return (
    <div className="no-print flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleShare}
        className="btn-light-secondary !min-h-[40px] !rounded-full !px-4 !py-2 !text-xs"
      >
        <Share2 className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
        <span>Share Profile</span>
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="btn-light-secondary !min-h-[40px] !rounded-full !px-4 !py-2 !text-xs"
      >
        <Printer className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
        <span>Print / Save PDF</span>
      </button>
      <span role="status" aria-live="polite" className="text-xs font-semibold text-[#8A6D3B]">
        {status}
      </span>
    </div>
  );
}

const ENQUIRY_TYPES = [
  "Executive & Corporate Collaboration",
  "Institutional Communication",
  "Media & Press Enquiry",
  "Speaking & Leadership Invitation",
  "Scavex Official Association Verification",
] as const;

export function ExecutiveContactForm() {
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<string>(ENQUIRY_TYPES[0]);
  const [message, setMessage] = useState("");
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const validateField = (f: string, v: string) => {
    if (f === "name" && v.trim().length < 2) return "Please enter your full name (at least 2 characters).";
    if (f === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()))
      return "Please enter a valid professional email address.";
    if (f === "message" && v.trim().length < 15)
      return "Please outline your enquiry (at least 15 characters).";
    return "";
  };

  const handleBlur = (f: string, v: string) => {
    const err = validateField(f, v);
    setErrors((prev) => {
      const next = { ...prev };
      if (err) next[f] = err;
      else delete next[f];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hp) return;

    const next: Record<string, string> = {};
    const ne = validateField("name", name);
    const ee = validateField("email", email);
    const me = validateField("message", message);
    if (ne) next.name = ne;
    if (ee) next.email = ee;
    if (me) next.message = me;
    setErrors(next);

    if (Object.keys(next).length > 0) {
      if (next.name) nameRef.current?.focus();
      else if (next.email) emailRef.current?.focus();
      else if (next.message) msgRef.current?.focus();
      return;
    }

    const subject = `[Executive Enquiry] ${category} — ${name.trim()}`;
    const body = [
      `Name: ${name.trim()}`,
      `Organisation: ${org.trim() || "Not specified"}`,
      `Email: ${email.trim()}`,
      `Category: ${category}`,
      "",
      message.trim(),
    ].join("\n");

    setPreparedMailto(
      `mailto:${SITE_CONFIG.verifiedContact.primaryEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="coral-card p-7 sm:p-10">
      <div className="border-b border-[#F1F5F9] pb-5">
        <span className="badge-pill">Client-Side Validated · Integration Ready</span>
        <h2 className="font-editorial mt-3 text-2xl font-bold text-[#0F172A]">
          Prepare Executive Correspondence
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
          Validates your enquiry and prepares a structured dispatch addressed to{" "}
          <strong className="text-[#0F172A]">{SITE_CONFIG.verifiedContact.primaryEmail}</strong> (no
          automated server delivery is performed directly by this static frontend).
        </p>
      </div>

      <div aria-hidden="true" className="visually-hidden">
        <label htmlFor="hp-field">Leave empty</label>
        <input
          id="hp-field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
        />
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            ref={nameRef}
            id="c-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name && !validateField("name", e.target.value)) handleBlur("name", e.target.value);
            }}
            onBlur={(e) => handleBlur("name", e.target.value)}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "c-name-err" : undefined}
            className="min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#0F172A]"
          />
          {errors.name && (
            <p id="c-name-err" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#dc2626]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="c-org" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Organisation / Publication
            </label>
            <input
              id="c-org"
              name="organization"
              type="text"
              autoComplete="organization"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              className="min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#0F172A]"
            />
          </div>
          <div>
            <label htmlFor="c-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
              Professional Email <span aria-hidden="true">*</span>
            </label>
            <input
              ref={emailRef}
              id="c-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email && !validateField("email", e.target.value)) handleBlur("email", e.target.value);
              }}
              onBlur={(e) => handleBlur("email", e.target.value)}
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "c-email-err" : undefined}
              className="min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#0F172A]"
            />
            {errors.email && (
              <p id="c-email-err" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#dc2626]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="c-cat" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
            Enquiry Classification
          </label>
          <select
            id="c-cat"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#0F172A]"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="c-msg" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0F172A]">
            Message Brief <span aria-hidden="true">*</span>
          </label>
          <textarea
            ref={msgRef}
            id="c-msg"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message && !validateField("message", e.target.value)) handleBlur("message", e.target.value);
            }}
            onBlur={(e) => handleBlur("message", e.target.value)}
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "c-msg-err" : undefined}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#0F172A]"
          />
          {errors.message && (
            <p id="c-msg-err" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#dc2626]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <button type="submit" className="btn-light-primary">
          <span>Prepare Correspondence Draft</span>
          <ArrowRight className="h-4 w-4 text-[#D4BA8B]" aria-hidden="true" />
        </button>

        <div role="status" aria-live="polite">
          {preparedMailto && (
            <div className="mt-4 rounded-2xl border border-[#E7DEC8] bg-[#FAF7F2] p-5 text-sm text-[#0F172A]">
              <p className="font-bold text-[#0F172A]">
                Correspondence Draft Validated &amp; Prepared
              </p>
              <p className="mt-1 text-xs text-[#475569]">
                Open your default email application below to transmit directly to{" "}
                <strong>{SITE_CONFIG.verifiedContact.primaryEmail}</strong>.
              </p>
              <div className="mt-3">
                <a href={preparedMailto} className="btn-light-primary !min-h-[40px] !text-xs">
                  Open Email Client
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
