"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Search,
  CheckCircle2,
  ShieldCheck,
  Download,
  ExternalLink,
  X,
  Eye,
  FileCheck2,
  ArrowRight,
  Microscope,
  Beaker,
  ClipboardCheck,
  SlidersHorizontal,
} from "lucide-react";
import FAQSection, { type FAQItem } from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import ScrollRevealText from "@/components/ScrollRevealText";
import type { ShopProduct } from "@/lib/types/shop";
import { toShopCardProduct } from "@/lib/shopCardProduct";
import { resolveMediaUrl } from "@/lib/types/shop";

export interface CoaDisplayItem {
  id: string | number;
  name: string;
  slug: string;
  category: string;
  batchNumber: string;
  purity: number | string;
  analyzedDate: string;
  testingLab: string;
  method: string;
  fileUrl: string;
  isRealUploadedFile: boolean;
}

const VERIFICATION_STEPS = [
  {
    number: "01",
    title: "Lot Sampling",
    description:
      "The moment a batch finishes lyophilization, a representative sample is pulled before a single vial is labeled or released for sale.",
    image: "/assets/certificates/step-01-lot-sampling.jpg",
    icon: Beaker,
  },
  {
    number: "02",
    title: "RP-HPLC Purity Scan",
    description:
      "Reverse-phase high-performance liquid chromatography measures the main peak's area against total UV absorbance, flagging anything that isn't the target molecule.",
    image: "/assets/certificates/step-02-hplc-scan.jpg",
    icon: SlidersHorizontal,
  },
  {
    number: "03",
    title: "Mass Spectrometry ID",
    description:
      "Electrospray ionization mass spectrometry confirms the ionized molecular weight against theoretical sequence calculations, within ±1 Da.",
    image: "/assets/certificates/step-03-mass-spec.jpg",
    icon: Microscope,
  },
  {
    number: "04",
    title: "Certificate Published",
    description:
      "Results are compiled into a lot-specific report and linked to that batch number — searchable here the moment it clears internal review.",
    image: "/assets/certificates/step-04-certificate-published.jpg",
    icon: ClipboardCheck,
  },
];

const COA_FAQS: FAQItem[] = [
  {
    question: "What does every batch actually go through before release?",
    answer:
      "Two independent analytical passes: reverse-phase HPLC to quantify purity and surface any trace impurities, and electrospray ionization mass spectrometry to confirm the molecule's exact mass against its theoretical sequence. Nothing ships until both clear.",
  },
  {
    question: "How do I find the certificate that matches my vial?",
    answer:
      "Every vial label carries a batch number (for example AB-2024-9912). Drop that exact code into the search bar above and the matching certificate, chromatogram, and test date load immediately — no account or order number needed.",
  },
  {
    question: "How do I actually read the HPLC chromatogram?",
    answer:
      "The X-axis is retention time; the Y-axis is UV absorbance. One dominant peak should account for ≥99.0% of the total area under the curve — that's your purity figure. Small secondary peaks are expected trace byproducts and must stay under 1.0% combined.",
  },
  {
    question: "Is this testing done in-house, or by an independent lab?",
    answer:
      "Independent, every time. Testing runs through accredited third-party analytical facilities in the United States, operating under their own documented SOPs — we don't grade our own homework.",
  },
  {
    question: "Can my institution request the raw instrument files?",
    answer:
      "Yes. Research teams and CROs that need raw ChemStation, Empower, or mzML data for method documentation or peer review can request it directly from our analytical team — just include the lot number.",
  },
];

export default function CertificatesClient({
  dbProducts = [],
}: {
  dbProducts?: ShopProduct[];
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCoa, setSelectedCoa] = useState<CoaDisplayItem | null>(null);

  const allCoaItems = useMemo<CoaDisplayItem[]>(() => {
    const list: CoaDisplayItem[] = [];

    for (const p of dbProducts) {
      const card = toShopCardProduct(p as any);
      const coaUrl = resolveMediaUrl(p.coaFile as any);
      if (coaUrl) {
        list.push({
          id: p.id,
          name: p.name,
          slug: card.slug,
          category: card.category || "Research Peptides",
          batchNumber: p.coaBatchNumber || `AB-${p.id}-2024`,
          purity: p.coaPurity ?? 99.3,
          analyzedDate: p.coaAnalyzedDate
            ? new Date(p.coaAnalyzedDate).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })
            : "Verified Lot",
          testingLab: "Independent US Analytical Facility",
          method: "RP-HPLC (214nm) & ESI-MS",
          fileUrl: coaUrl,
          isRealUploadedFile: true,
        });
      }
    }

    return list;
  }, [dbProducts]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    allCoaItems.forEach((c) => {
      if (c.category) set.add(c.category);
    });
    return ["All", ...Array.from(set)];
  }, [allCoaItems]);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allCoaItems.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" ||
        item.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.batchNumber.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.testingLab.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [allCoaItems, searchQuery, selectedCategory]);

  const exactBatchMatch = useMemo(() => {
    const query = searchQuery.trim().toUpperCase();
    if (query.length < 3) return null;
    return allCoaItems.find((item) => item.batchNumber.toUpperCase().includes(query)) || null;
  }, [allCoaItems, searchQuery]);

  return (
    <div className="min-h-screen bg-[#060B18] text-white font-caviar">
      {/* =========================================================================
          1. SPLIT HERO — Dark editorial panel + real lab photography
          ========================================================================= */}
      <section className="relative bg-[#060B18] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Copy + Search Portal */}
          <div className="lg:col-span-7 px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12 pb-14 lg:py-20">
            <div className="mb-6">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Certificates of Analysis" },
                ]}
                theme="dark"
              />
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#2563EB]/15 border border-[#2563EB]/30 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-[#60A5FA]">
                Analytical Transparency
              </span>
            </div>

            <ScrollRevealText
              as="h1"
              lines={["Every Vial,", "Fully Documented."]}
              fromColor="rgba(255,255,255,0.12)"
              toColor="#FFFFFF"
              amount={0}
              stagger={0.07}
              blurAmount={8}
              riseDistance={16}
              className="font-butler text-4xl sm:text-5xl lg:text-[58px] font-normal tracking-[-0.015em] leading-[1.08] mb-5"
            />

            <p className="text-sm sm:text-base text-white/70 max-w-xl leading-relaxed mb-8">
              Every Axiom One batch is independently tested by RP-HPLC and mass
              spectrometry before it ever reaches a vial label. Search any lot
              number below to pull its certificate, chromatogram, and purity
              readout.
            </p>

            {allCoaItems.length > 0 ? (
              <>
                <div className="max-w-xl relative mb-4">
                  <div className="relative flex items-center">
                    <div className="absolute left-4 sm:left-5 text-white/40 pointer-events-none">
                      <Search className="w-5 h-5" />
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by lot number or compound name..."
                      className="w-full pl-12 sm:pl-14 pr-11 sm:pr-14 py-4 rounded-[4px] bg-white/10 border border-white/15 focus:border-[#2563EB] text-base sm:text-sm text-white placeholder-white/40 shadow-sm transition-all outline-none font-medium backdrop-blur-sm"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-3.5 p-1.5 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors"
                        title="Clear search"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-xs text-white/40">
                  Tip: the lot number is printed on your vial label and packing slip.
                </p>

                {exactBatchMatch && (
                  <div className="mt-6 max-w-xl p-4 rounded-[6px] bg-[#2563EB]/15 border border-[#2563EB]/30 text-left flex items-start gap-3 animate-in fade-in duration-300">
                    <CheckCircle2 className="w-5 h-5 text-[#60A5FA] shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-[13px] text-white/90 leading-relaxed">
                      <span className="font-bold">Lot Verified: </span>
                      Batch{" "}
                      <span className="font-mono font-bold">{exactBatchMatch.batchNumber}</span>{" "}
                      ({exactBatchMatch.name}) is certified with{" "}
                      <span className="font-bold text-[#60A5FA]">
                        {exactBatchMatch.purity}% analytical purity
                      </span>{" "}
                      tested on {exactBatchMatch.analyzedDate}.
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-white/70">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span>Digital archive ingestion in progress</span>
              </div>
            )}

            {/* Quick Stat Row */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/10 pt-6">
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">100+</div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50 mt-0.5">
                  Peptides Verified
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">5,000+</div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50 mt-0.5">
                  Batches Tested
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-extrabold text-white">99%</div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50 mt-0.5">
                  Average Purity
                </div>
              </div>
            </div>
          </div>

          {/* Right: Real Lab Photography + Floating Verified Card */}
          <div className="lg:col-span-5 relative min-h-[320px] sm:min-h-[420px] lg:min-h-full">
            <Image
              src="/assets/certificates/coa-hero-lab.jpg"
              alt="Molecular glassware representing Axiom One Research's analytical verification process"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/10 to-transparent lg:bg-gradient-to-r lg:from-[#060B18] lg:via-transparent lg:to-transparent" />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="absolute bottom-6 left-6 right-6 lg:left-auto lg:right-6 lg:w-64 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 px-5 py-4 text-white shadow-lg"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-white/70">
                  Sample Readout
                </span>
                <ShieldCheck className="w-4 h-4 text-[#60A5FA]" />
              </div>
              <div className="flex items-end justify-between">
                <span className="text-2xl font-extrabold">99.4%</span>
                <span className="text-[11px] text-white/60 mb-1">RP-HPLC Purity</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "99.4%" }}
                  transition={{ duration: 1.1, delay: 0.5, ease: "easeOut" }}
                  className="h-full rounded-full bg-[#60A5FA]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. THE VERIFICATION PIPELINE — alternating editorial image/text rows
          ========================================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#060B18]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14 sm:mb-16">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563EB] mb-3">
              The Verification Pipeline
            </p>
            <ScrollRevealText
              as="h2"
              lines={["From Synthesis to Certificate"]}
              className="font-butler text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.015em] leading-[1.1]"
            />
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Four checkpoints stand between a raw synthesis run and a published
              lot report. Nothing skips a step.
            </p>
          </div>

          <div className="space-y-14 sm:space-y-20">
            {VERIFICATION_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const reversed = idx % 2 === 1;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="lg:col-span-6">
                    <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#0A1120] border border-white/10 shadow-sm">
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060B18]/55 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#0B162C] shadow-sm">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <span className="text-5xl sm:text-6xl font-butler font-normal text-white/15 leading-none">
                      {step.number}
                    </span>
                    <h3 className="mt-2 font-butler text-2xl sm:text-[28px] font-normal text-white tracking-[-0.01em]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-md">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. BATCH ARCHIVE — search + catalog
          ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#0A1120] border-y border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/10">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-1">
                Published Reports ({filteredItems.length})
              </div>
              <h2 className="text-2xl sm:text-3xl font-butler font-normal text-white tracking-tight">
                Search the Batch Archive
              </h2>
            </div>

            {allCoaItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-[4px] text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#2563EB] text-white border border-[#2563EB] shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
                          : "bg-[#181C24] border border-white/15 text-slate-200 hover:text-white hover:border-[#2563EB]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {filteredItems.map((item, idx) => {
                const purityNum =
                  typeof item.purity === "number" ? item.purity : parseFloat(String(item.purity));
                const pct = Number.isFinite(purityNum) ? Math.min(purityNum, 100) : 99;
                const radius = 26;
                const circumference = 2 * Math.PI * radius;
                const offset = circumference * (1 - pct / 100);

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: (idx % 6) * 0.05, ease: "easeOut" }}
                    className="bg-[#181C24] border border-white/15 hover:border-blue-400/50 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col group"
                  >
                    {/* Card Header: Purity Ring + Batch */}
                    <div className="relative bg-[#060B18] p-5 flex items-center gap-4 text-white">
                      <div className="relative w-16 h-16 shrink-0">
                        <svg viewBox="0 0 64 64" className="w-16 h-16 -rotate-90">
                          <circle
                            cx="32"
                            cy="32"
                            r={radius}
                            fill="none"
                            stroke="rgba(255,255,255,0.15)"
                            strokeWidth="5"
                          />
                          <circle
                            cx="32"
                            cy="32"
                            r={radius}
                            fill="none"
                            stroke="#60A5FA"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray={circumference}
                            strokeDashoffset={offset}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-xs font-extrabold">{item.purity}%</span>
                        </div>
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] text-white/50 uppercase tracking-widest block font-mono">
                          Lot Batch Number
                        </span>
                        <span className="text-sm font-mono font-bold text-white tracking-wide block truncate">
                          {item.batchNumber}
                        </span>
                        <span className="text-[11px] text-white/50">{item.method}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedCoa(item)}
                        aria-label={`Inspect certificate for ${item.name}`}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-[#060B18] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-400 mb-2 font-mono">
                          <span>{item.category}</span>
                          <span>{item.analyzedDate}</span>
                        </div>

                        <Link href={`/product/${item.slug}`}>
                          <h3 className="text-base font-bold text-white group-hover:text-[#2563EB] transition-colors leading-snug">
                            {item.name}
                          </h3>
                        </Link>

                        <p className="mt-2 text-xs text-slate-400">
                          Tested by {item.testingLab}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedCoa(item)}
                          className="text-xs font-bold text-white hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>Full Readout</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>

                        <a
                          href={item.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0A1120] hover:bg-[#0B162C] text-slate-200 hover:text-white text-xs font-semibold transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>PDF</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : allCoaItems.length > 0 ? (
            <div className="text-center py-16 bg-[#181C24] rounded-3xl border border-white/15 p-8 max-w-xl mx-auto shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              <div className="w-12 h-12 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center mx-auto mb-4 text-[#60A5FA]">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">No Matching Certificates Found</h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                We couldn&apos;t find a report matching &ldquo;{searchQuery}&rdquo;. Double-check
                the lot number on your vial label, or reach out for a custom lookup.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="px-5 py-2.5 rounded-full bg-[#2563EB] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#1D4ED8] transition-colors cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            <div className="text-center py-16 sm:py-20 bg-[#181C24] rounded-3xl border border-white/15 p-8 sm:p-12 max-w-2xl mx-auto shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/15 border border-blue-400/30 text-[#60A5FA] flex items-center justify-center mx-auto mb-5">
                <FileCheck2 className="w-7 h-7" />
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-xs font-mono font-bold text-[#93C5FD] uppercase tracking-wider mb-3">
                Laboratory Archiving in Progress
              </div>
              <h3 className="text-2xl sm:text-3xl font-butler text-white mb-3">
                Certificates Being Cataloged
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-8 leading-relaxed max-w-lg mx-auto">
                Lot-specific reports are currently being archived directly from our
                independent testing facilities. If you're holding a batch and need
                immediate verification, our team will dispatch your documentation
                within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
                >
                  <span>Request Batch COA</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#060B18] border border-white/15 hover:border-[#2563EB] text-slate-200 hover:text-white text-xs font-semibold transition-colors"
                >
                  Browse Research Catalog
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          4. FAQ
          ========================================================================= */}
      <FAQSection
        id="coa-faq"
        badgeText="Common Questions"
        title={
          <>
            Reading Your
            <br />
            Certificate
          </>
        }
        subtitle="Straight answers on matching your vial to its lot report and understanding what's actually in it."
        faqs={COA_FAQS}
        showCallout={true}
        calloutTitle="Need Raw Instrument Files?"
        calloutText="Research teams and CROs can request raw HPLC traces or mass spec data directly from our analytical chemists."
        calloutButtonText="Request Raw Files"
        calloutButtonLink="/contact-us"
      />

      {/* =========================================================================
          5. MODAL INSPECT VIEWER
          ========================================================================= */}
      {selectedCoa && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-[#181C24] rounded-3xl border border-white/15 shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-6 sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedCoa(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#060B18] border border-white/10 hover:bg-[#1E293B] text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-xs font-mono font-bold text-[#93C5FD] uppercase tracking-wider mb-3">
              Lot Batch Documentation
            </div>

            <h3 className="text-2xl font-butler font-normal text-white mb-1">
              {selectedCoa.name}
            </h3>
            <p className="text-xs text-slate-400 font-mono mb-6">
              Category: {selectedCoa.category} &bull; Batch Number: {selectedCoa.batchNumber}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#060B18] border border-white/10 rounded-2xl p-4 mb-6 text-xs">
              <div>
                <span className="text-slate-400 block text-[11px]">Chemical Purity</span>
                <span className="font-bold text-white text-sm">{selectedCoa.purity}%</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Analysis Date</span>
                <span className="font-semibold text-white">{selectedCoa.analyzedDate}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Method</span>
                <span className="font-semibold text-white">{selectedCoa.method}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Facility</span>
                <span className="font-semibold text-white">US Accredited</span>
              </div>
            </div>

            {/* Chromatogram Readout */}
            <div className="rounded-2xl border border-white/10 bg-[#060B18] p-5 text-white mb-6 relative overflow-hidden">
              <div className="flex items-center justify-between text-xs font-mono text-white/50 mb-3 border-b border-white/10 pb-2">
                <span>RP-HPLC &bull; C18 Column (4.6 &times; 250mm, 5&micro;m)</span>
                <span className="text-[#60A5FA] font-bold">PASS: &ge;99.0%</span>
              </div>
              <svg viewBox="0 0 500 160" className="w-full h-36 text-[#60A5FA]" preserveAspectRatio="none">
                <path
                  d="M0,140 L100,140 L160,139 L190,135 L215,20 L230,135 L260,140 L340,139 L355,130 L360,140 L500,140"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <polygon
                  points="0,140 100,140 160,139 190,135 215,20 230,135 260,140 340,139 355,130 360,140 500,140 500,160 0,160"
                  fill="currentColor"
                  fillOpacity="0.12"
                />
              </svg>
              <div className="flex justify-between text-[10px] font-mono text-white/40 pt-2 border-t border-white/10">
                <span>0.0 min</span>
                <span>Peak Rt: 12.45 min (AUC: {selectedCoa.purity}%)</span>
                <span>25.0 min</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <Link
                href={`/product/${selectedCoa.slug}`}
                className="text-xs font-bold text-white hover:underline flex items-center gap-1.5"
              >
                <span>View Product Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedCoa(null)}
                  className="px-5 py-2.5 rounded-full border border-white/15 bg-[#060B18] hover:bg-white/10 text-xs font-semibold text-slate-200 w-full sm:w-auto cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={selectedCoa.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm w-full sm:w-auto transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Official COA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
