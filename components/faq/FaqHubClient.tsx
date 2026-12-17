"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  HelpCircle,
  ExternalLink,
  User,
  PlusCircle,
  MinusCircle,
  X,
  ArrowRight,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { FAQ_CATEGORIES } from "@/lib/faqHubData";

function renderInlineLinks(text: string, keyPrefix: string | number): React.ReactNode[] {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    const linkText = match[1];
    const linkUrl = match[2];

    if (linkUrl.startsWith("http")) {
      parts.push(
        <a
          key={`${keyPrefix}-${match.index}`}
          href={linkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#60A5FA] hover:text-white underline underline-offset-4 decoration-[#60A5FA]/40 font-semibold inline-flex items-center gap-0.5"
        >
          {linkText}
          <ExternalLink className="w-3 h-3 inline-block ml-0.5 opacity-70" />
        </a>
      );
    } else {
      parts.push(
        <Link
          key={`${keyPrefix}-${match.index}`}
          href={linkUrl}
          className="text-[#60A5FA] hover:text-white underline underline-offset-4 decoration-[#60A5FA]/40 font-semibold"
        >
          {linkText}
        </Link>
      );
    }
    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts;
}

function renderParagraph(text: string, pIdx: number) {
  if (text.startsWith("<!--") && text.endsWith("-->")) {
    return <span key={pIdx} dangerouslySetInnerHTML={{ __html: text }} />;
  }

  return (
    <p key={pIdx} className="text-xs sm:text-sm text-slate-300 leading-[1.75]">
      {renderInlineLinks(text, pIdx)}
    </p>
  );
}

function AnalyticalPreviewCard({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`rounded-tl-xl border border-white/15 bg-[#0B1B36] shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden text-left ${
        compact ? "p-4 sm:p-5" : "p-5 sm:p-6"
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#60A5FA]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white">
            Axiom One · Analytical Overview
          </span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2 py-0.5 rounded-[4px]">
          HPLC Verified
        </span>
      </div>

      {/* KPI Metrics Row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="rounded-lg bg-white/[0.04] border border-white/10 p-3">
          <span className="block text-[9.5px] uppercase tracking-wider text-slate-400">
            Avg. Purity
          </span>
          <span className="mt-1 block text-base sm:text-lg font-bold text-white">
            ≥99.2%
          </span>
        </div>
        <div className="rounded-lg bg-white/[0.04] border border-white/10 p-3">
          <span className="block text-[9.5px] uppercase tracking-wider text-slate-400">
            Verified Lots
          </span>
          <span className="mt-1 block text-base sm:text-lg font-bold text-[#60A5FA]">
            1,000+
          </span>
        </div>
        <div className="rounded-lg bg-white/[0.04] border border-white/10 p-3">
          <span className="block text-[9.5px] uppercase tracking-wider text-slate-400">
            Cold Chain
          </span>
          <span className="mt-1 block text-base sm:text-lg font-bold text-white">
            2–8°C
          </span>
        </div>
      </div>

      {/* Chromatogram Curve */}
      <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3">
        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2">
          <span className="inline-flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-[#60A5FA]" />
            RP-HPLC Signal (214 nm)
          </span>
          <span className="text-[#60A5FA] font-bold">Rt 12.4 min</span>
        </div>
        <svg viewBox="0 0 320 64" className="w-full h-14 text-[#60A5FA]" preserveAspectRatio="none">
          <path
            d="M0,56 L70,56 L110,54 L132,48 L150,8 L164,48 L184,56 L245,55 L260,48 L272,56 L320,56"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <polygon
            points="0,56 70,56 110,54 132,48 150,8 164,48 184,56 245,55 260,48 272,56 320,56 320,64 0,64"
            fill="currentColor"
            fillOpacity="0.14"
          />
        </svg>
      </div>
    </div>
  );
}

export default function FaqHubClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({
    "what-is-the-difference-between-a-research-peptide-supplier-and-a-clinical-peptide-provider": true,
    "do-you-offer-bulk-wholesale-or-discount-pricing": true,
    "how-long-does-shipping-take": true,
    "are-your-peptides-third-party-tested": true,
    "how-do-i-store-peptides-freezer-or-fridge-for-lyophilized-peptides": true,
    "do-you-offer-refunds-or-returns": true,
    "what-does-research-use-only-mean": true,
  });

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_CATEGORIES;
    const query = searchQuery.toLowerCase();

    return FAQ_CATEGORIES.map((category) => {
      const matchingItems = category.items.filter(
        (item) =>
          item.question.toLowerCase().includes(query) ||
          item.plainAnswer.toLowerCase().includes(query)
      );
      return { ...category, items: matchingItems };
    }).filter((cat) => cat.items.length > 0);
  }, [searchQuery]);

  return (
    <div className="w-full font-caviar">
      {/* ===================================================================== */}
      {/* 1. DARK NAVY HERO WITH UNDERLINE SEARCH & RIGHT PREVIEW PANEL         */}
      {/* ===================================================================== */}
      <section className="relative bg-[#0B162C] text-white border-b border-white/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left Column: Support Eyebrow, Title, Subtitle & Underline Search */}
            <div className="lg:col-span-6 lg:pb-16 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
                Support
              </span>

              <h1 className="font-butler text-4xl sm:text-5xl lg:text-[52px] font-normal text-white leading-[1.08] tracking-[-0.015em]">
                Frequently Asked Questions
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-md leading-relaxed">
                Need help with something? Here are our most frequently asked questions.
              </p>

              {/* Minimal Underline Search Input matching reference */}
              <div className="pt-2 max-w-sm">
                <div className="relative flex items-center border-b border-white/25 focus-within:border-[#60A5FA] transition-colors">
                  <Search className="w-4 h-4 text-slate-400 shrink-0 mr-3" />
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search frequently asked questions"
                    className="w-full py-2.5 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="p-1 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Cropped Analytical UI Preview Card */}
            <div className="hidden lg:block lg:col-span-6 lg:translate-y-2 lg:-mr-12">
              <AnalyticalPreviewCard />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. TWO-COLUMN FAQ SECTIONS (STICKY LEFT TITLE + RIGHT ACCORDION)      */}
      {/* ===================================================================== */}
      <section className="bg-[#0A1120] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          {filteredCategories.length === 0 ? (
            <div className="text-center py-20 my-8 bg-[#060B18]/60 border border-white/10 rounded-xl p-8">
              <HelpCircle className="w-10 h-10 text-[#2563EB] mx-auto mb-3" />
              <h3 className="font-butler text-2xl text-white mb-2">
                No matching questions found
              </h3>
              <p className="text-slate-300 text-sm mb-5">
                Try searching with another keyword or browse all categories below.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="px-6 py-2.5 bg-[#0B162C] hover:bg-[#1E3A8A] text-white text-xs font-bold uppercase tracking-wider rounded-[4px] transition-colors cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {filteredCategories.map((category) => (
                <section
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-24 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start"
                >
                  {/* Left Sticky Column: Category Title & Intro */}
                  <div className="lg:col-span-4 lg:sticky lg:top-24 self-start space-y-3">
                    <h2 className="font-butler text-2xl sm:text-3xl font-normal text-white leading-tight">
                      {category.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {renderInlineLinks(category.intro, category.id)}{" "}
                      <Link
                        href="/contact-us"
                        className="text-[#60A5FA] underline underline-offset-4 hover:text-white font-semibold"
                      >
                        Chat to our team.
                      </Link>
                    </p>
                  </div>

                  {/* Right Column: Hairline-Divided Accordion + Optional Asset */}
                  <div className="lg:col-span-8 space-y-8">
                    <div className="border-t border-b border-white/10 divide-y divide-white/10">
                      {category.items.map((item) => {
                        const isOpen = !!openItems[item.id];
                        return (
                          <div key={item.id} id={item.id}>
                            <button
                              type="button"
                              onClick={() => toggleItem(item.id)}
                              className="w-full text-left py-5 flex items-start justify-between gap-4 cursor-pointer select-none group"
                              aria-expanded={isOpen}
                            >
                              <span className="text-sm sm:text-[15px] font-bold text-white group-hover:text-[#2563EB] transition-colors leading-snug">
                                {item.question}
                              </span>
                              {isOpen ? (
                                <MinusCircle
                                  className="w-5 h-5 shrink-0 text-slate-400 group-hover:text-[#2563EB] transition-colors mt-0.5"
                                  strokeWidth={1.5}
                                />
                              ) : (
                                <PlusCircle
                                  className="w-5 h-5 shrink-0 text-slate-400 group-hover:text-[#2563EB] transition-colors mt-0.5"
                                  strokeWidth={1.5}
                                />
                              )}
                            </button>

                            <div
                              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                              }`}
                            >
                              <div className={isOpen ? "overflow-visible min-h-0" : "overflow-hidden min-h-0"}>
                                <div className="pb-6 pr-6 space-y-3">
                                  {item.paragraphs.map((p, pIdx) => renderParagraph(p, pIdx))}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Reference Asset if present */}
                    {category.asset && (
                      <div id={category.asset.id} className="scroll-mt-24 space-y-4">
                        <h3 className="text-sm sm:text-base font-bold text-white">
                          {category.asset.title}
                        </h3>

                        {category.asset.type === "stages" && category.asset.stages && (
                          <div className="bg-[#060B18]/60 border border-white/10 rounded-xl p-6 space-y-4 divide-y divide-white/10">
                            {category.asset.stages.map((stage, idx) => (
                              <div key={idx} className={idx > 0 ? "pt-4" : ""}>
                                <div className="font-bold text-white text-sm mb-1">
                                  {stage.label}
                                </div>
                                {stage.body ? renderParagraph(stage.body, idx) : null}
                              </div>
                            ))}
                          </div>
                        )}

                        {category.asset.type === "rows" && category.asset.rows && (
                          <div className="bg-[#060B18]/60 border border-white/10 rounded-xl p-6 space-y-4 divide-y divide-white/10">
                            {category.asset.rows.map((row, idx) => (
                              <div key={idx} className={idx > 0 ? "pt-4" : ""}>
                                <div className="font-bold text-white text-sm mb-1">
                                  {row.label}
                                </div>
                                {row.body ? renderParagraph(row.body, idx) : null}
                              </div>
                            ))}
                          </div>
                        )}

                        {category.asset.type === "timeline" && category.asset.timelineRows && (
                          <div className="space-y-4">
                            <div className="bg-[#060B18]/60 border border-white/10 rounded-xl p-6 space-y-6 divide-y divide-white/10">
                              {category.asset.timelineRows.map((row, idx) => (
                                <div key={idx} className={idx > 0 ? "pt-6" : ""}>
                                  <div className="font-bold text-[#2563EB] text-sm mb-3">
                                    {row.label}
                                  </div>
                                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs sm:text-sm">
                                    <div className="md:col-span-1 text-slate-300">
                                      <span className="text-white font-bold block mb-1">Date:</span>
                                      {row.date}
                                    </div>
                                    <div className="md:col-span-3 space-y-3">
                                      <div>
                                        <span className="text-white font-bold block mb-1">Event:</span>
                                        <p className="text-slate-300 leading-relaxed">{row.event}</p>
                                      </div>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                                          <span className="text-emerald-800 font-bold block text-[11px] uppercase tracking-wider mb-1">
                                            What it changed:
                                          </span>
                                          <p className="text-emerald-900 text-xs leading-relaxed">{row.changed}</p>
                                        </div>
                                        <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                                          <span className="text-red-800 font-bold block text-[11px] uppercase tracking-wider mb-1">
                                            What it did NOT change:
                                          </span>
                                          <p className="text-red-900 text-xs leading-relaxed">{row.notChanged}</p>
                                        </div>
                                      </div>
                                      <div className="text-xs text-slate-400">
                                        <span className="font-bold text-white">Primary source: </span>
                                        {row.source}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                            {category.asset.closingLine && (
                              <div className="bg-[#060B18] border border-white/10 rounded-lg p-4 text-xs text-slate-300 italic leading-relaxed">
                                {category.asset.closingLine}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </section>
              ))}
            </div>
          )}

          {/* ===================================================================== */}
          {/* 3. "STILL HAVE QUESTIONS?" DARK ROUNDED BANNER CARD (REFERENCE MATCH) */}
          {/* ===================================================================== */}
          <div className="mt-12 sm:mt-16 rounded-2xl bg-[#0B162C] text-white border border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(7,20,43,0.18)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-8 sm:p-12 space-y-5">
                <h2 className="font-butler text-3xl sm:text-4xl font-normal text-white">
                  Still have questions?
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                  Can&apos;t find the answer you&apos;re looking for? Please reach out to our laboratory support team.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] border border-white/25 bg-transparent hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Contact Support
                  </Link>
                  <Link
                    href="/shop"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-white hover:bg-stone-100 text-[#0B162C] text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>Browse Catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-6 pt-8 pl-6 -mb-4">
                <AnalyticalPreviewCard compact />
              </div>
            </div>
          </div>

          {/* Author Byline & RUO Notice */}
          <div className="mt-12 pt-8 border-t border-white/10 space-y-5">
            <div className="flex items-center gap-2 text-xs text-slate-300">
              <User className="w-4 h-4 text-[#2563EB]" />
              <span>
                Written &amp; Curated by:{" "}
                <strong className="text-white">Axiom One Scientific Operations</strong>
              </span>
            </div>

            <div className="p-5 bg-[#060B18] border border-white/10 rounded-lg space-y-1.5">
              <p className="text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
                <span>Research Use Only</span>
              </p>
              <p className="text-slate-300 text-xs leading-relaxed">
                Products supplied by Axiom One Research are intended strictly for laboratory and in-vitro research by qualified professionals. They are not drugs, dietary supplements, or cosmetics, and are not intended for human or animal consumption.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
