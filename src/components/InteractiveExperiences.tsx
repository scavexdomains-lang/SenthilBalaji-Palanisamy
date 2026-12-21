"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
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
    roman: "I",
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
    roman: "II",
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
    roman: "III",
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
    roman: "IV",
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
    <div className="grid gap-8 border-t border-b border-[#E7E3DB] py-10 lg:grid-cols-12">
      <div className="divide-y divide-[#E7E3DB] border-y border-[#E7E3DB] lg:col-span-5">
        {PERSPECTIVES.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.roman}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isSelected}
              className={`flex w-full items-baseline justify-between gap-4 px-4 py-5 text-left transition-colors ${
                isSelected ? "bg-[#172B45] text-white" : "bg-transparent text-[#202329] hover:bg-[#F0EEE8]"
              }`}
            >
              <div className="flex items-baseline gap-4">
                <span
                  className={`font-editorial text-xl italic ${
                    isSelected ? "text-[#B69A65]" : "text-[#7D6435]"
                  }`}
                >
                  {item.roman}.
                </span>
                <span className="font-corporate text-sm font-semibold sm:text-base">
                  {item.title}
                </span>
              </div>
              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform ${
                  isSelected ? "translate-x-0.5 text-[#B69A65]" : "text-[#666A70]"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between bg-white p-7 border border-[#E7E3DB] sm:p-10 lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.roman}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="font-mono-tabular text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-[#7D6435]">
              Perspective {active.roman} · {active.kicker}
            </span>
            <h3 className="font-editorial mt-2 text-2xl font-medium text-[#172B45] sm:text-3xl">
              {active.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#202329] sm:text-base">
              {active.excerpt}
            </p>
            <ul className="mt-6 space-y-2 border-t border-[#E7E3DB] pt-5 text-sm text-[#666A70]">
              {active.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B69A65]" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Link href={active.href} className="editorial-link text-sm">
                <span>Read full editorial treatise</span>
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
        className="mb-8 flex flex-wrap gap-2 border-b border-[#E7E3DB] pb-5"
      >
        {cats.map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(c)}
              className={`min-h-[40px] border px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-colors ${
                active
                  ? "border-[#172B45] bg-[#172B45] text-white"
                  : "border-[#E7E3DB] bg-white text-[#202329] hover:border-[#172B45]"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="relative space-y-8 border-s border-[#B69A65] ps-6 sm:ps-10">
        {visible.map((m) => (
          <article key={m.id} className="relative border border-[#E7E3DB] bg-white p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-8 h-3 w-3 border-2 border-[#172B45] bg-[#B69A65] sm:-left-[47px]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tabular text-xs font-semibold tracking-wider uppercase text-[#7D6435]">
                {m.period}
              </span>
              <span className="font-mono-tabular text-[0.68rem] uppercase tracking-wider text-[#666A70]">
                {m.category}
              </span>
            </div>
            <h3 className="font-editorial mt-2 text-2xl font-medium text-[#172B45]">
              {m.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#202329]">{m.organisation}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#666A70]">{m.details}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

const GALLERY_ASSETS = [
  {
    src: "/images/founder-senthilbalaji.jpg",
    title: "Official Executive Portrait — Senthilbalaji P.",
    caption: "Verified official portrait of Founder & Chief Executive Officer Senthilbalaji P.",
    width: 907,
    height: 920,
  },
  {
    src: "/images/corporate-office.jpg",
    title: "Corporate Architecture & Governance",
    caption: "Institutional representation of Scavex Ventures corporate administration.",
    width: 920,
    height: 612,
  },
  {
    src: "/images/maritime-domain.jpg",
    title: "Maritime & Naval Engineering Heritage",
    caption: "Representing Vik-Sandvik ship design and RV Sindhu Sadhana vessel supervision.",
    width: 860,
    height: 484,
  },
  {
    src: "/images/executive-consulting.jpg",
    title: "Executive Advisory & Strategic Planning",
    caption: "Multi-sector business consultancy and corporate leadership perspective.",
    width: 860,
    height: 574,
  },
];

export function ExecutiveMediaGallery() {
  const [selected, setSelected] = useState<(typeof GALLERY_ASSETS)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = (item: (typeof GALLERY_ASSETS)[number]) => {
    setSelected(item);
    dialogRef.current?.showModal();
  };

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-2">
        {GALLERY_ASSETS.map((item) => (
          <figure key={item.src} className="group border border-[#E7E3DB] bg-white p-3">
            <div className="relative aspect-[16/10] overflow-hidden bg-[#F0EEE8]">
              <Image
                src={item.src}
                alt={item.caption}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <button
                type="button"
                onClick={() => openModal(item)}
                aria-label={`Inspect ${item.title}`}
                className="absolute right-3 bottom-3 flex h-10 w-10 items-center justify-center border border-[#E7E3DB] bg-white/95 text-[#172B45] shadow-sm transition-colors hover:bg-[#172B45] hover:text-white"
              >
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <figcaption className="mt-3 px-1 pb-1">
              <p className="font-editorial text-lg font-medium text-[#172B45]">{item.title}</p>
              <p className="mt-0.5 text-xs text-[#666A70]">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={selected?.title || "Image Preview"}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current.close();
        }}
        className="mx-auto my-auto w-[min(860px,calc(100dvw-2rem))] border border-[#D4CEC2] bg-white p-4 shadow-2xl backdrop:bg-[#172B45]/55"
      >
        {selected && (
          <div>
            <div className="mb-3 flex items-center justify-between border-b border-[#E7E3DB] pb-2">
              <p className="font-editorial text-lg font-semibold text-[#172B45]">
                {selected.title}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close image preview"
                className="flex h-10 w-10 items-center justify-center border border-[#E7E3DB] bg-[#F8F7F3] text-[#202329]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <Image
              src={selected.src}
              alt={selected.caption}
              width={selected.width}
              height={selected.height}
              className="max-h-[70dvh] w-full object-contain bg-[#F8F7F3]"
            />
            <p className="mt-3 text-xs text-[#666A70]">{selected.caption}</p>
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
      <div className="mb-8 flex flex-col gap-4 border border-[#E7E3DB] bg-white p-5 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter divisions by sector" className="flex flex-wrap gap-2">
          {CLUSTERS.map((c) => {
            const active = cluster === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCluster(c)}
                className={`min-h-[38px] border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#172B45] bg-[#172B45] text-white"
                    : "border-[#E7E3DB] bg-[#F8F7F3] text-[#202329] hover:border-[#172B45]"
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
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#666A70]"
            aria-hidden="true"
          />
          <input
            id="div-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter 26 divisions..."
            className="min-h-[42px] w-full border border-[#D4CEC2] bg-[#F8F7F3] py-2 pr-3 pl-9 text-sm text-[#202329]"
          />
        </search>
      </div>

      <p className="mb-4 text-xs font-medium text-[#666A70]" aria-live="polite">
        Displaying {filtered.length} of {SCAVEX_DIVISIONS.length} verified commercial divisions
      </p>

      <div className="divide-y divide-[#E7E3DB] border-y border-[#E7E3DB] bg-white">
        {filtered.map((d) => (
          <div
            key={d.number}
            className="grid gap-3 p-5 transition-colors hover:bg-[#F8F7F3] md:grid-cols-12 md:items-center"
          >
            <div className="font-mono-tabular text-xs font-semibold text-[#7D6435] md:col-span-2">
              DIV {d.number} · {d.cluster}
            </div>
            <div className="font-editorial text-xl font-medium text-[#172B45] md:col-span-3">
              {d.name}
            </div>
            <div className="text-sm text-[#666A70] md:col-span-5">{d.summary}</div>
            <div className="md:col-span-2 md:text-right">
              <a
                href={d.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#172B45] hover:underline"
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
        <article key={item.key} className="border border-[#E7E3DB] bg-white p-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E7E3DB] pb-4">
            <div>
              <h3 className="font-editorial text-2xl font-medium text-[#172B45]">{item.label}</h3>
              <p className="mt-1 text-xs text-[#666A70]">{item.usage}</p>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(item.key, item.text)}
              className="inline-flex min-h-[40px] items-center gap-2 border border-[#172B45] bg-[#172B45] px-4 py-2 text-xs font-semibold tracking-wider uppercase text-white hover:bg-[#0F1F34]"
            >
              {copiedKey === item.key ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
                  <span>Copy Biography</span>
                </>
              )}
            </button>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#202329] sm:text-base">{item.text}</p>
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
        className="inline-flex min-h-[42px] items-center gap-2 border border-[#E7E3DB] bg-white px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#172B45] hover:border-[#172B45]"
      >
        <Share2 className="h-3.5 w-3.5 text-[#7D6435]" aria-hidden="true" />
        <span>Share Profile</span>
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex min-h-[42px] items-center gap-2 border border-[#E7E3DB] bg-white px-4 py-2 text-xs font-semibold tracking-wider uppercase text-[#172B45] hover:border-[#172B45]"
      >
        <Printer className="h-3.5 w-3.5 text-[#7D6435]" aria-hidden="true" />
        <span>Print / Save PDF</span>
      </button>
      <span role="status" aria-live="polite" className="text-xs text-[#7D6435]">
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
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#E7E3DB] bg-white p-7 sm:p-10"
    >
      <div className="border-b border-[#E7E3DB] pb-5">
        <span className="font-mono-tabular text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-[#7D6435]">
          Client-Side Validated Interface · Integration Ready
        </span>
        <h2 className="font-editorial mt-1.5 text-2xl font-medium text-[#172B45]">
          Prepare Executive Correspondence
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-[#666A70]">
          This frontend interface validates your enquiry and prepares a structured dispatch for your
          email client addressed to <strong>{SITE_CONFIG.verifiedContact.primaryEmail}</strong> (no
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
          <label htmlFor="c-name" className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[#202329]">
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
            className="exec-field min-h-[48px] w-full border border-[#D4CEC2] bg-[#F8F7F3] px-4 py-2.5 text-base text-[#202329]"
          />
          {errors.name && (
            <p id="c-name-err" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#991b1b]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="c-org" className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[#202329]">
              Organisation / Publication
            </label>
            <input
              id="c-org"
              name="organization"
              type="text"
              autoComplete="organization"
              value={org}
              onChange={(e) => setOrg(e.target.value)}
              className="min-h-[48px] w-full border border-[#D4CEC2] bg-[#F8F7F3] px-4 py-2.5 text-base text-[#202329]"
            />
          </div>
          <div>
            <label htmlFor="c-email" className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[#202329]">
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
              className="exec-field min-h-[48px] w-full border border-[#D4CEC2] bg-[#F8F7F3] px-4 py-2.5 text-base text-[#202329]"
            />
            {errors.email && (
              <p id="c-email-err" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#991b1b]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="c-cat" className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[#202329]">
            Enquiry Classification
          </label>
          <select
            id="c-cat"
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="min-h-[48px] w-full border border-[#D4CEC2] bg-[#F8F7F3] px-4 py-2.5 text-base text-[#202329]"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="c-msg" className="mb-1.5 block text-xs font-bold tracking-wider uppercase text-[#202329]">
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
            className="exec-field w-full border border-[#D4CEC2] bg-[#F8F7F3] px-4 py-2.5 text-base text-[#202329]"
          />
          {errors.message && (
            <p id="c-msg-err" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#991b1b]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#172B45] bg-[#172B45] px-7 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#0F1F34]"
        >
          <span>Prepare Correspondence Draft</span>
          <ArrowRight className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
        </button>

        <div role="status" aria-live="polite">
          {preparedMailto && (
            <div className="mt-4 border border-[#172B45] bg-[#F8F7F3] p-5 text-sm text-[#202329]">
              <p className="font-semibold text-[#172B45]">
                Correspondence Draft Validated &amp; Prepared
              </p>
              <p className="mt-1 text-xs text-[#666A70]">
                Open your default email application below to transmit directly to{" "}
                <strong>{SITE_CONFIG.verifiedContact.primaryEmail}</strong>.
              </p>
              <div className="mt-3">
                <a
                  href={preparedMailto}
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#172B45] bg-[#172B45] px-5 py-2 text-xs font-semibold tracking-wider uppercase text-white"
                >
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
