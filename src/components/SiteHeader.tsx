"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { NAV_GROUPS, SITE_CONFIG, TOP_NAV_LINKS } from "@/content/site-config";
import { PAGES_REGISTRY } from "@/content/pages-registry";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const megaId = useId();
  const drawerId = useId();
  const searchDialogId = useId();

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const megaRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Conditional Popover polyfill
  useEffect(() => {
    if (typeof window !== "undefined" && !Object.hasOwn(HTMLElement.prototype, "popover")) {
      import("@oddbird/popover-polyfill").catch(() => {});
    }
  }, []);

  // Subtle shrinking sticky scroll state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sync popover toggle state
  useEffect(() => {
    const el = megaRef.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      setMegaOpen((e as ToggleEvent).newState === "open");
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, []);

  // Close overlays on navigation
  useEffect(() => {
    const el = megaRef.current as (HTMLDivElement & { hidePopover?: () => void }) | null;
    if (el && typeof el.hidePopover === "function" && el.matches(":popover-open")) {
      try {
        el.hidePopover();
      } catch {
        // ignore
      }
    }
    if (searchDialogRef.current?.open) {
      searchDialogRef.current.close();
    }
  }, [pathname]);

  // Mobile drawer IntersectionObserver + fallback
  useEffect(() => {
    const dialog = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold && dialog.open) {
          dialog.close();
          setDrawerOpen(false);
        }
        if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: dialog, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    const onScrollFallback = () => {
      if (!CSS.supports("animation-timeline: scroll()") && sheet.offsetWidth > 0) {
        const ratio = Math.min(1, Math.max(0, scroller.scrollLeft / sheet.offsetWidth));
        dialog.style.setProperty("--drawer-backdrop", String(ratio));
      }
    };
    if (!CSS.supports("animation-timeline: scroll()")) {
      scroller.addEventListener("scroll", onScrollFallback, { passive: true });
    }
    return () => {
      observer.disconnect();
      scroller.removeEventListener("scroll", onScrollFallback);
    };
  }, []);

  const openDrawer = async () => {
    const dialog = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;
    if (!dialog.open) dialog.showModal();
    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: 0, behavior: "instant" as ScrollBehavior });
      await new Promise((r) =>
        requestAnimationFrame(() => requestAnimationFrame(r))
      );
    }
    scroller.scrollTo({ left: sheet.offsetWidth, behavior: "auto" });
  };

  const closeDrawer = () => {
    scrollerRef.current?.scrollTo({ left: 0, behavior: "auto" });
  };

  const openSearch = () => {
    searchDialogRef.current?.showModal();
    requestAnimationFrame(() => searchInputRef.current?.focus());
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PAGES_REGISTRY.slice(0, 8);
    return PAGES_REGISTRY.filter(
      (p) =>
        p.shortLabel.toLowerCase().includes(q) ||
        p.h1.toLowerCase().includes(q) ||
        p.metaDescription.toLowerCase().includes(q) ||
        p.group.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  return (
    <>
      {/* Subtle Top Institutional Line */}
      <div className="hidden border-b border-[#E7E3DB] bg-[#F0EEE8] lg:block">
        <div className="mx-auto flex h-8 max-w-[1280px] items-center justify-between px-6 text-[0.7rem] tracking-[0.12em] uppercase text-[#666A70]">
          <span className="font-mono-tabular">
            SENTHILBALAJI P. · OFFICIAL EXECUTIVE PORTFOLIO
          </span>
          <div className="flex items-center gap-6">
            <Link href="/senthilbalaji-profile" className="hover:text-[#172B45]">
              Executive Monograph
            </Link>
            <a
              href={SITE_CONFIG.officialExternalLinks.scavexHome}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#172B45] hover:text-[#7D6435]"
            >
              <span>Scavex.in</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Executive Header */}
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-[#D4CEC2] bg-[#FFFFFF]/95 shadow-[0_6px_24px_-12px_rgba(23,43,69,0.12)] backdrop-blur-md"
            : "border-[#E7E3DB] bg-[#F8F7F3]/95 backdrop-blur-sm"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 ${
            scrolled ? "h-[64px]" : "h-[76px]"
          }`}
        >
          {/* Formal Name Treatment */}
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="group flex min-w-0 items-center gap-3.5 py-1"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#172B45] bg-[#172B45] font-editorial text-lg font-semibold tracking-wider text-[#F8F7F3] transition-colors group-hover:bg-[#0F1F34]">
              SP
            </span>
            <span className="min-w-0">
              <span className="font-editorial block truncate text-[1.15rem] font-semibold tracking-tight text-[#202329] sm:text-[1.22rem]">
                Senthilbalaji P.
              </span>
              <span className="font-mono-tabular block truncate text-[0.63rem] font-medium tracking-[0.16em] uppercase text-[#7D6435]">
                Founder &amp; CEO · Scavex
              </span>
            </span>
          </Link>

          {/* Horizontal Executive Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {TOP_NAV_LINKS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`relative px-2.5 py-2 text-[0.74rem] font-semibold tracking-[0.12em] uppercase transition-colors whitespace-nowrap ${
                    isCurrent
                      ? "text-[#172B45]"
                      : "text-[#666A70] hover:text-[#202329]"
                  }`}
                >
                  {item.label}
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 bottom-0.5 h-[1.5px] bg-[#B69A65]"
                    />
                  )}
                </Link>
              );
            })}

            <div className="ms-2 flex items-center gap-1.5 border-s border-[#E7E3DB] ps-3">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search published content"
                aria-controls={searchDialogId}
                className="flex h-9 w-9 items-center justify-center border border-[#E7E3DB] bg-white text-[#202329] transition-colors hover:border-[#172B45] hover:text-[#172B45]"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                popoverTarget={megaId}
                aria-expanded={megaOpen}
                aria-controls={megaId}
                className="inline-flex h-9 items-center gap-1.5 border border-[#172B45] bg-[#172B45] px-3 text-[0.71rem] font-semibold tracking-[0.11em] uppercase text-white transition-colors hover:bg-[#0F1F34]"
              >
                <span>Directory</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#B69A65] transition-transform duration-200 ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search published content"
              className="flex h-11 w-11 items-center justify-center border border-[#E7E3DB] bg-white text-[#202329]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={openDrawer}
              aria-expanded={drawerOpen}
              aria-controls={drawerId}
              className="inline-flex h-11 items-center gap-2 border border-[#172B45] bg-[#172B45] px-3.5 text-xs font-semibold tracking-[0.12em] uppercase text-white"
            >
              <Menu className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Sophisticated Mega-Menu Popover */}
      <div
        ref={megaRef}
        id={megaId}
        popover="auto"
        className="exec-popover fixed inset-x-4 top-[84px] mx-auto max-h-[calc(100dvh-104px)] w-auto max-w-[1240px] overflow-y-auto border border-[#D4CEC2] border-t-2 border-t-[#172B45] bg-[#FFFFFF] p-6 text-[#202329] shadow-2xl md:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E3DB] pb-4">
          <div>
            <p className="font-mono-tabular text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-[#7D6435]">
              Executive Architecture · Complete 20-Page Portfolio
            </p>
            <p className="font-editorial mt-0.5 text-xl font-medium text-[#172B45]">
              Senthilbalaji P. — Founder &amp; Chief Executive Officer, Scavex
            </p>
          </div>
          <a
            href={SITE_CONFIG.officialExternalLinks.scavexHome}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link text-xs"
          >
            <span>Visit Official Scavex.in</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.id}>
              <h2 className="font-mono-tabular border-b border-[#E7E3DB] pb-2 text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#7D6435]">
                {group.label}
              </h2>
              <ul className="mt-3 space-y-1">
                {group.items.map((item) => {
                  const isCurrent = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`block border-s-2 px-2.5 py-2 transition-colors ${
                          isCurrent
                            ? "border-[#172B45] bg-[#F8F7F3] text-[#172B45]"
                            : "border-transparent hover:border-[#B69A65] hover:bg-[#F8F7F3]"
                        }`}
                      >
                        <span className="font-mono-tabular block text-[0.63rem] text-[#666A70]">
                          {item.kicker}
                        </span>
                        <span className="mt-0.5 block text-[0.83rem] font-semibold leading-snug text-[#202329]">
                          {item.title}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Global Content Search Modal (<dialog>) */}
      <dialog
        ref={searchDialogRef}
        id={searchDialogId}
        aria-label="Search published portfolio content"
        onClick={(e) => {
          if (e.target === searchDialogRef.current) searchDialogRef.current.close();
        }}
        className="mx-auto mt-16 w-[min(680px,calc(100dvw-2rem))] border border-[#D4CEC2] bg-[#FFFFFF] p-0 shadow-2xl backdrop:bg-[#172B45]/40"
      >
        <div className="flex items-center justify-between border-b border-[#E7E3DB] bg-[#F8F7F3] px-5 py-3.5">
          <span className="font-mono-tabular text-xs font-semibold tracking-[0.14em] uppercase text-[#172B45]">
            Search Executive Portfolio
          </span>
          <button
            type="button"
            onClick={() => searchDialogRef.current?.close()}
            aria-label="Close search"
            className="flex h-9 w-9 items-center justify-center border border-[#E7E3DB] bg-white text-[#202329]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="p-5">
          <search>
            <label htmlFor="global-portfolio-search" className="visually-hidden">
              Search across all 20 executive portfolio pages
            </label>
            <input
              ref={searchInputRef}
              id="global-portfolio-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pages, founder profile, CEO mandate, Scavex divisions..."
              className="min-h-[48px] w-full border border-[#D4CEC2] bg-[#F8F7F3] px-4 py-2.5 text-sm text-[#202329]"
            />
          </search>
          <p className="mt-3 text-xs text-[#666A70]" aria-live="polite">
            {searchResults.length} matching {searchResults.length === 1 ? "page" : "pages"}
          </p>
          <ul className="mt-3 max-h-[52dvh] divide-y divide-[#E7E3DB] overflow-y-auto">
            {searchResults.map((p) => (
              <li key={p.slug}>
                <Link
                  href={p.slug}
                  onClick={() => searchDialogRef.current?.close()}
                  className="block py-3 transition-colors hover:bg-[#F8F7F3] px-2"
                >
                  <span className="font-mono-tabular text-[0.66rem] uppercase tracking-wider text-[#7D6435]">
                    {String(p.index).padStart(2, "0")} · {p.group}
                  </span>
                  <span className="mt-0.5 block font-semibold text-sm text-[#172B45]">
                    {p.shortLabel}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#666A70] line-clamp-1">
                    {p.metaDescription}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>

      {/* Mobile Scroll-Snap Top-Layer Drawer */}
      <dialog
        ref={drawerRef}
        id={drawerId}
        className="exec-drawer"
        aria-label="Mobile Navigation Drawer"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
            closeDrawer();
          }
        }}
        onCancel={(e) => {
          if (e.cancelable) {
            e.preventDefault();
            closeDrawer();
          }
        }}
      >
        <div ref={scrollerRef} className="exec-drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label="Mobile Executive Navigation"
            className="exec-drawer-sheet"
          >
            <div className="flex items-center justify-between border-b border-[#E7E3DB] bg-[#F8F7F3] px-5 py-4">
              <div>
                <span className="font-editorial block text-lg font-semibold text-[#172B45]">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="font-mono-tabular block text-[0.65rem] tracking-[0.14em] uppercase text-[#7D6435]">
                  Executive Portfolio
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="flex h-11 w-11 items-center justify-center border border-[#E7E3DB] bg-white text-[#202329]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 px-5 py-5">
              {NAV_GROUPS.map((group) => (
                <div key={group.id}>
                  <p className="font-mono-tabular mb-2 text-[0.68rem] font-bold tracking-[0.14em] uppercase text-[#7D6435]">
                    {group.label}
                  </p>
                  <ul className="space-y-1">
                    {group.items.map((item) => {
                      const isCurrent = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={closeDrawer}
                            aria-current={isCurrent ? "page" : undefined}
                            className={`flex min-h-[44px] items-center justify-between border-s-2 px-3 py-2 text-sm ${
                              isCurrent
                                ? "border-[#172B45] bg-[#F8F7F3] font-semibold text-[#172B45]"
                                : "border-transparent text-[#202329] hover:bg-[#F8F7F3]"
                            }`}
                          >
                            <span>{item.title}</span>
                            <span className="font-mono-tabular text-[0.68rem] text-[#666A70]">
                              {item.kicker.split("·")[0].trim()}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t border-[#E7E3DB] bg-[#F0EEE8] px-5 py-4 text-xs">
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#172B45]"
              >
                <span>Official Website: Scavex.in</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
