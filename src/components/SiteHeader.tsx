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

  useEffect(() => {
    if (typeof window !== "undefined" && !Object.hasOwn(HTMLElement.prototype, "popover")) {
      import("@oddbird/popover-polyfill").catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = megaRef.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      setMegaOpen((e as ToggleEvent).newState === "open");
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, []);

  const closeAllOverlays = () => {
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
    if (drawerRef.current?.open) {
      drawerRef.current.close();
      setDrawerOpen(false);
    }
  };

  useEffect(() => {
    closeAllOverlays();
  }, [pathname]);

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
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 backdrop-blur-xl backdrop-saturate-[180%] ${
          scrolled
            ? "border-[#CBD5E1]/95 bg-[#FFFFFF]/98 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.09)]"
            : "border-[#E2E8F0] bg-[#FFFFFF]/94"
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 ${
            scrolled ? "h-[64px]" : "h-[72px]"
          }`}
        >
          {/* Executive Brand Identity */}
          <Link
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
            className="group flex min-w-0 items-center gap-3 py-1"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#B89860]/40 bg-gradient-to-br from-[#0F172A] to-[#1E293B] font-editorial text-sm font-black tracking-tight text-[#FAF7F2] shadow-[0_4px_12px_rgba(15,23,42,0.18)] transition-transform group-hover:scale-105">
              SP
            </span>
            <span className="min-w-0">
              <span className="font-editorial block truncate text-[1.06rem] font-extrabold tracking-tight text-[#0F172A] sm:text-[1.12rem]">
                Senthilbalaji P.
              </span>
              <span className="font-mono-tabular block truncate text-[0.62rem] font-bold tracking-[0.08em] uppercase text-[#8A6D3B]">
                Founder &amp; CEO · Scavex
              </span>
            </span>
          </Link>

          {/* Horizontal Navigation Links */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {TOP_NAV_LINKS.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={`rounded-lg px-2.5 py-1.5 text-[0.8125rem] font-semibold tracking-tight transition-colors whitespace-nowrap ${
                    isCurrent
                      ? "bg-[#FAF7F2] text-[#0F172A] ring-1 ring-[#E7DEC8]"
                      : "text-[#475569] hover:bg-[#F3F4F6] hover:text-[#0F172A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="ms-2 flex items-center gap-2 border-s border-[#E2E8F0] ps-3">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Search published content"
                aria-controls={searchDialogId}
                className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F9FAFB] text-[#475569] transition-colors hover:border-[#B89860] hover:bg-[#FAF7F2] hover:text-[#0F172A]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                popoverTarget={megaId}
                aria-expanded={megaOpen}
                aria-controls={megaId}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#B89860]/35 bg-[#0F172A] px-4 text-xs font-bold tracking-tight text-white shadow-[0_4px_12px_rgba(15,23,42,0.18)] transition-all hover:bg-[#1E293B]"
              >
                <span>Directory</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#D4BA8B] transition-transform duration-200 ${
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
              className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-[#F9FAFB] text-[#0F172A]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={openDrawer}
              aria-expanded={drawerOpen}
              aria-controls={drawerId}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#B89860]/35 bg-[#0F172A] px-4 text-xs font-bold text-white shadow-sm"
            >
              <Menu className="h-4 w-4 text-[#D4BA8B]" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Glassmorphic Mega-Menu Popover */}
      <div
        ref={megaRef}
        id={megaId}
        popover="auto"
        className="exec-popover fixed inset-x-4 top-[78px] mx-auto max-h-[calc(100dvh-96px)] w-auto max-w-[1200px] overflow-y-auto rounded-[18px] border border-[#E2E8F0] bg-[#FFFFFF]/98 p-6 text-[#0F172A] shadow-[0_24px_48px_-12px_rgba(15,23,42,0.16)] backdrop-blur-xl md:p-8"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#F1F5F9] pb-4">
          <div>
            <span className="badge-pill">Complete Executive Portfolio Directory</span>
            <p className="font-editorial mt-2 text-lg font-bold text-[#0F172A]">
              Senthilbalaji P. — Founder &amp; Chief Executive Officer, Scavex
            </p>
          </div>
          <a
            href={SITE_CONFIG.officialExternalLinks.scavexHome}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-light-secondary !min-h-[38px] !rounded-full !px-4 !py-1.5 !text-xs"
          >
            <span>Visit Scavex.in</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.id}>
              <h2 className="font-mono-tabular border-b border-[#F1F5F9] pb-2 text-[0.68rem] font-bold tracking-[0.1em] uppercase text-[#8A6D3B]">
                {group.label}
              </h2>
              <ul className="mt-2.5 space-y-1">
                {group.items.map((item) => {
                  const isCurrent = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeAllOverlays}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`block rounded-lg px-2.5 py-2 transition-colors ${
                          isCurrent
                            ? "bg-[#FAF7F2] text-[#0F172A] ring-1 ring-[#E7DEC8]"
                            : "hover:bg-[#F9FAFB] hover:text-[#0F172A]"
                        }`}
                      >
                        <span className="font-mono-tabular block text-[0.62rem] text-[#8A6D3B]">
                          {item.kicker}
                        </span>
                        <span className="mt-0.5 block text-[0.8125rem] font-semibold leading-snug">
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

      {/* Search Modal (<dialog>) */}
      <dialog
        ref={searchDialogRef}
        id={searchDialogId}
        aria-label="Search published portfolio content"
        onClick={(e) => {
          if (e.target === searchDialogRef.current) searchDialogRef.current.close();
        }}
        className="mx-auto mt-16 w-[min(680px,calc(100dvw-2rem))] rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-0 shadow-2xl backdrop:bg-[#0F172A]/45"
      >
        <div className="flex items-center justify-between border-b border-[#F1F5F9] bg-[#F9FAFB] px-5 py-3.5">
          <span className="font-mono-tabular text-xs font-bold tracking-[0.08em] uppercase text-[#8A6D3B]">
            Search Executive Portfolio
          </span>
          <button
            type="button"
            onClick={() => searchDialogRef.current?.close()}
            aria-label="Close search"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="p-5">
          <search>
            <label htmlFor="global-portfolio-search" className="visually-hidden">
              Search across all executive portfolio pages
            </label>
            <input
              ref={searchInputRef}
              id="global-portfolio-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search gallery, founder profile, CEO mandate, Scavex divisions..."
              className="min-h-[46px] w-full rounded-xl border border-[#CBD5E1] bg-[#F9FAFB] px-4 py-2.5 text-sm text-[#0F172A]"
            />
          </search>
          <p className="mt-3 text-xs text-[#64748B]" aria-live="polite">
            {searchResults.length} matching {searchResults.length === 1 ? "page" : "pages"}
          </p>
          <ul className="mt-3 max-h-[52dvh] divide-y divide-[#F1F5F9] overflow-y-auto">
            {searchResults.map((p) => (
              <li key={p.slug}>
                <Link
                  href={p.slug}
                  onClick={() => searchDialogRef.current?.close()}
                  className="block rounded-lg px-2.5 py-3 transition-colors hover:bg-[#FAF7F2]"
                >
                  <span className="font-mono-tabular text-[0.65rem] font-bold uppercase tracking-wider text-[#8A6D3B]">
                    {String(p.index).padStart(2, "0")} · {p.group}
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-[#0F172A]">
                    {p.shortLabel}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#64748B] line-clamp-1">
                    {p.metaDescription}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>

      {/* Mobile Scroll-Snap Drawer */}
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
            <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F9FAFB] px-5 py-4">
              <div>
                <span className="font-editorial block text-lg font-extrabold text-[#0F172A]">
                  {SITE_CONFIG.brandName}
                </span>
                <span className="font-mono-tabular block text-[0.65rem] font-bold tracking-[0.1em] uppercase text-[#8A6D3B]">
                  Founder &amp; CEO · Scavex
                </span>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close navigation menu"
                autoFocus
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 px-5 py-5">
              {NAV_GROUPS.map((group) => (
                <div key={group.id}>
                  <p className="font-mono-tabular mb-2 text-[0.68rem] font-bold tracking-[0.1em] uppercase text-[#8A6D3B]">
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
                            className={`flex min-h-[42px] items-center justify-between rounded-xl px-3 py-2 text-sm ${
                              isCurrent
                                ? "bg-[#FAF7F2] font-bold text-[#0F172A] ring-1 ring-[#E7DEC8]"
                                : "text-[#334155] hover:bg-[#F9FAFB]"
                            }`}
                          >
                            <span>{item.title}</span>
                            <span className="font-mono-tabular text-[0.68rem] text-[#8A6D3B]">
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

            <div className="border-t border-[#E2E8F0] bg-[#F9FAFB] px-5 py-4 text-xs">
              <a
                href={SITE_CONFIG.officialExternalLinks.scavexHome}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 font-bold text-[#0F172A]"
              >
                <span>Official Website: Scavex.in</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8A6D3B]" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
