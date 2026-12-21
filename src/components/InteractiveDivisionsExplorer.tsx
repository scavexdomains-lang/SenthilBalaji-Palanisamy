"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { SCAVEX_DIVISIONS, type ScavexDivision } from "@/content/scavex-facts";

const CLUSTERS: Array<"All" | ScavexDivision["cluster"]> = [
  "All",
  "Advisory & Governance",
  "Engineering & Infrastructure",
  "Culture, Media & Spiritual",
  "Technology & Commerce",
  "Industry, Agri & Health",
];

export function InteractiveDivisionsExplorer() {
  const [selectedCluster, setSelectedCluster] =
    useState<"All" | ScavexDivision["cluster"]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCAVEX_DIVISIONS.filter((d) => {
      const matchCluster =
        selectedCluster === "All" || d.cluster === selectedCluster;
      const matchQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.summary.toLowerCase().includes(q) ||
        d.cluster.toLowerCase().includes(q);
      return matchCluster && matchQuery;
    });
  }, [selectedCluster, query]);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-[#d8d2c5] bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter Scavex divisions by sector cluster"
          className="flex flex-wrap gap-2"
        >
          {CLUSTERS.map((cluster) => {
            const active = selectedCluster === cluster;
            return (
              <button
                key={cluster}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCluster(cluster)}
                className={`min-h-[38px] rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-[#121519] bg-[#121519] text-[#d4ad4e]"
                    : "border-[#d8d2c5] bg-[#f8f7f4] text-[#2e343d] hover:border-[#856114]"
                }`}
              >
                {cluster}
              </button>
            );
          })}
        </div>

        <search className="relative w-full lg:w-72">
          <label htmlFor="division-search" className="visually-hidden">
            Search Scavex business divisions
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#555e6b]"
            aria-hidden="true"
          />
          <input
            id="division-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter 26 divisions..."
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            className="min-h-[42px] w-full rounded-md border border-[#767676]/50 bg-[#f8f7f4] py-2 pr-3 pl-9 text-sm text-[#111418] placeholder:text-[#555e6b]"
          />
        </search>
      </div>

      <p className="mb-4 text-xs font-medium text-[#555e6b]" aria-live="polite">
        Showing {filtered.length} of {SCAVEX_DIVISIONS.length} verified commercial divisions
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((div) => (
          <article
            key={div.number}
            className="flex flex-col justify-between rounded-xl border border-[#d8d2c5] bg-white p-6 transition-all hover:border-[#b88c2e] hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tabular rounded bg-[#121519] px-2.5 py-1 text-xs font-bold text-[#d4ad4e]">
                  DIV {div.number}
                </span>
                <span className="text-[0.7rem] font-semibold tracking-wider uppercase text-[#135d47]">
                  {div.cluster}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#111418]">
                {div.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {div.summary}
              </p>
            </div>
            <div className="mt-5 border-t border-[#efeae0] pt-3">
              <a
                href={div.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#135d47] hover:text-[#856114]"
              >
                <span>View on Scavex.in</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
