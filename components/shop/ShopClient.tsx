"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  FlaskConical,
  ShieldCheck,
  FileCheck2,
  Snowflake,
  Truck,
  RotateCcw,
  ArrowRight,
  Layers,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Footer from "@/components/Footer";
import ShopProductCard from "@/components/shop/ShopProductCard";
import FAQSection from "@/components/FAQSection";
import { DEFAULT_SHOP_FAQS } from "@/components/shop/ShopFaqSection";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import { MASTER_CATEGORIES } from "@/lib/masterCatalogData";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const DEFAULT_SHOP_CATEGORIES = MASTER_CATEGORIES;


const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "≥99% HPLC Verified",
    desc: "Analytical reverse-phase purity standard",
  },
  {
    icon: FileCheck2,
    title: "Lot-Specific COA",
    desc: "Matching report included with each vial",
  },
  {
    icon: Snowflake,
    title: "Cold-Chain Lyophilized",
    desc: "Solid lyophilized powder sealed under vacuum",
  },
  {
    icon: Truck,
    title: "US Lab Direct",
    desc: "Same-day temperature-regulated dispatch",
  },
];

function formatCategoryTab(cat: string): string {
  return cat
    .replace(/\s*Research Compounds\s*/i, "")
    .replace(/\s*Secretagogue\s*/i, "")
    .replace(/\s*Supplies\s*/i, "")
    .trim()
    .toUpperCase();
}

function ShopClientInner({
  products,
  categories,
  loadError = false,
}: {
  products: ShopMockProduct[];
  categories: string[];
  /** True only when the Payload query threw. An empty catalog is NOT an error. */
  loadError?: boolean;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const sectionRef = useRef<HTMLDivElement>(null);
  const categoryNavRef = useRef<HTMLElement>(null);

  const scrollCategories = (dir: -1 | 1) => {
    categoryNavRef.current?.scrollBy({ left: dir * 240, behavior: "smooth" });
  };

  // No static fallback. Showing the 98-entry master catalog here advertised products that do
  // not exist in the database and cannot be bought — checkout resolves every line against
  // Payload and throws for anything it cannot find. An empty catalog renders the empty state;
  // a failed query renders the error state below. The two are never conflated.
  // `products` is a required array prop supplied by app/shop/page.tsx; no fallback, and no
  // logical expression that would churn the useMemo dependencies below.
  const activeProducts = products;
  const activeCategoryList =
    categories && categories.length > 0 ? categories : DEFAULT_SHOP_CATEGORIES;

  const slugify = (v: string) =>
    v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  const categoryParam = searchParams.get("category");
  const activeCategory = categoryParam
    ? activeCategoryList.find((c) => {
        const cSlug = slugify(c);
        const pSlug = slugify(categoryParam);
        return cSlug === pSlug || cSlug.startsWith(pSlug) || pSlug.startsWith(cSlug);
      }) ?? null
    : null;

  const sort = (searchParams.get("sort") as SortKey | null) ?? "featured";
  const queryParam = searchParams.get("q") ?? "";
  const [searchText, setSearchText] = useState(queryParam);

  const updateParams = (changes: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const setActiveCategory = (category: string | null) =>
    updateParams({ category: category ? slugify(category) : null });

  // Debounce search query
  useEffect(() => {
    if (searchText === queryParam) return;
    const t = setTimeout(() => updateParams({ q: searchText.trim() || null }), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchText]);

  // Compute live counts per category for the UI
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of activeCategoryList) {
      const catSlug = slugify(cat);
      counts[cat] = activeProducts.filter(
        (p) => slugify(p.category || "") === catSlug || slugify(p.type || "") === catSlug
      ).length;
    }
    return counts;
  }, [activeProducts, activeCategoryList]);

  const filteredProducts = useMemo(() => {
    let list = activeCategory
      ? activeProducts.filter(
          (p) =>
            slugify(p.category || "") === slugify(activeCategory) ||
            slugify(p.type || "") === slugify(activeCategory)
        )
      : activeProducts;

    const q = queryParam.trim().toLowerCase();
    if (q) {
      list = list.filter((p) =>
        `${p.name} ${p.category} ${p.type} ${p.description}`.toLowerCase().includes(q)
      );
    }

    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));

    return sorted;
  }, [activeProducts, activeCategory, queryParam, sort]);

  return (
    <main ref={sectionRef} className="min-h-screen bg-[#060B18] text-white font-caviar">
      <div className="shop-laptop-zoom">
      
      {/* ========================================================================= */}
      {/* 1. SHOP HERO BANNER & AXIOM ONE BRANDING                                  */}
      {/* ========================================================================= */}
      <section className="pt-6 sm:pt-8 pb-6 bg-[#060B18]">
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Wayfinding Breadcrumbs */}
          <div className="mb-4">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Catalog", href: activeCategory ? "/shop" : undefined },
                ...(activeCategory ? [{ label: activeCategory }] : []),
              ]}
            />
          </div>

          {/* Axiom One Catalog Hero Banner */}
          <div className="relative w-full rounded-xl bg-[#060B18] border border-white/10 overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.35)] min-h-[290px] sm:min-h-[350px] lg:min-h-[380px] flex items-center">
            {/* Branded Vials Backdrop — object-contain on desktop so vial caps & bases fit cleanly */}
            <Image
              src="/assets/axiom-shop-banner-v2.jpg"
              alt="Axiom One Research Peptide Vials Catalog"
              fill
              priority
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-cover object-[75%_center] md:object-contain md:object-right md:[mask-image:linear-gradient(to_right,transparent_28%,#000_48%)] md:[-webkit-mask-image:linear-gradient(to_right,transparent_28%,#000_48%)]"
            />
            {/* Smooth Left-to-Right Editorial Scrim for Crisp Typography */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#060B18] via-[#060B18]/80 md:via-[#060B18]/45 to-transparent pointer-events-none"
            />

            {/* Foreground Left Branding */}
            <div className="relative z-10 w-full md:w-[58%] px-6 sm:px-10 md:px-14 py-9 sm:py-12 flex flex-col justify-center gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-white/10 backdrop-blur-sm border border-white/15 text-[#C8DEC9] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
                  Axiom One Catalog · {activeProducts.length} Compounds
                </span>

                <span className="px-3 py-1.5 rounded-[4px] bg-white/8 backdrop-blur-sm border border-white/15 text-white text-[10px] font-bold uppercase tracking-[0.14em]">
                  ≥99% HPLC Verified
                </span>

                <span className="hidden sm:inline-flex px-3 py-1.5 rounded-[4px] bg-white/8 backdrop-blur-sm border border-white/15 text-white/80 text-[10px] font-bold uppercase tracking-[0.14em]">
                  Research Use Only
                </span>
              </div>

              <div className="max-w-xl">
                <h1 className="font-butler text-3xl sm:text-5xl lg:text-[52px] font-normal leading-[1.06] tracking-[-0.015em] text-white">
                  <span className="block">
                    {activeCategory ? formatCategoryTab(activeCategory) : "Research-Grade"}
                  </span>
                  <span className="block italic text-[#60A5FA]">
                    Compound Catalog
                  </span>
                </h1>
                <p className="mt-3.5 text-xs sm:text-sm leading-[1.65] max-w-md font-normal text-white/80">
                  US-synthesised lyophilized peptides and analytical compounds, independently verified for identity and purity with lot-matched Certificates of Analysis.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CATEGORY NAVIGATION & FILTER TOOLBAR                                   */}
      {/* ========================================================================= */}
      <div className="sticky top-16 sm:top-[72px] z-20 bg-[#0A1120]/95 backdrop-blur-md border-y border-white/10 transition-all">
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 lg:gap-4">
          
          {/* Compact Single-Row Category Strip with Left/Right Scroll Arrows */}
          <div className="flex items-center gap-1.5 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => scrollCategories(-1)}
              aria-label="Scroll categories left"
              className="hidden sm:inline-flex w-7 h-7 items-center justify-center rounded-[4px] bg-[#181C24] border border-white/15 text-slate-300 hover:text-white hover:border-[#2563EB] transition-colors shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            <nav
              ref={categoryNavRef}
              aria-label="Compound categories"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 flex-1 min-w-0 overscroll-x-contain scroll-smooth [mask-image:linear-gradient(to_right,transparent,#000_12px,#000_calc(100%-16px),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_12px,#000_calc(100%-16px),transparent)] px-2"
            >
              {/* SHOW ALL */}
              <button
                type="button"
                onClick={() => setActiveCategory(null)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] text-[10px] uppercase tracking-[0.1em] whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                  activeCategory === null
                    ? "bg-[#2563EB] text-white font-bold border border-[#2563EB]"
                    : "bg-[#181C24] text-slate-300 hover:text-white border border-white/15 hover:border-[#2563EB]/60 font-semibold"
                }`}
              >
                <span>All</span>
                <span className={activeCategory === null ? "text-blue-100" : "text-[#60A5FA]"}>
                  {activeProducts.length}
                </span>
              </button>

              {/* Category Pills */}
              {activeCategoryList.map((category) => {
                const isActive = activeCategory === category;
                const count = categoryCounts[category] || 0;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] text-[10px] uppercase tracking-[0.1em] whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-[#2563EB] text-white font-bold border border-[#2563EB]"
                        : "bg-[#181C24] text-slate-300 hover:text-white border border-white/15 hover:border-[#2563EB]/60 font-semibold"
                    }`}
                  >
                    <span>{formatCategoryTab(category)}</span>
                    <span className={isActive ? "text-blue-100" : "text-[#60A5FA]"}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => scrollCategories(1)}
              aria-label="Scroll categories right"
              className="hidden sm:inline-flex w-7 h-7 items-center justify-center rounded-[4px] bg-[#181C24] border border-white/15 text-slate-300 hover:text-white hover:border-[#2563EB] transition-colors shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right Controls: Search & Sort */}
          <div className="flex items-center justify-between lg:justify-end gap-2 w-full lg:w-auto shrink-0 pt-2 lg:pt-0 border-t border-white/10 lg:border-t-0">
            <div className="relative flex-1 min-w-0 lg:w-48">
              <Search className="w-3.5 h-3.5 text-[#60A5FA] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search peptides..."
                aria-label="Search peptides"
                className="w-full bg-[#181C24] border border-white/15 rounded-[4px] pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] transition-all"
              />
            </div>

            <div className="flex items-center gap-1.5 border border-white/15 hover:border-[#2563EB] rounded-[4px] px-2.5 py-1.5 bg-[#181C24] transition-colors cursor-pointer shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
              <select
                value={sort}
                onChange={(e) =>
                  updateParams({ sort: e.target.value === "featured" ? null : e.target.value })
                }
                aria-label="Sort products"
                className="bg-[#181C24] text-[10px] font-bold uppercase tracking-[0.1em] text-white focus:outline-none cursor-pointer"
              >
                <option value="featured" className="bg-[#181C24] text-white">Featured</option>
                <option value="price-asc" className="bg-[#181C24] text-white">Price: Low to High</option>
                <option value="price-desc" className="bg-[#181C24] text-white">Price: High to Low</option>
                <option value="name" className="bg-[#181C24] text-white">Name: A–Z</option>
              </select>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. PRODUCT CATALOG GRID                                                   */}
      {/* ========================================================================= */}
      <section className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        
        {/* Results Counter / Category Status */}
        <div className="flex items-center justify-between mb-5 sm:mb-6 pb-2.5 sm:pb-3 border-b border-white/10">
          <div className="text-xs sm:text-sm font-medium text-slate-300 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#2563EB] shrink-0" />
            <span>
              Found <span className="font-bold text-white">{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "Compound" : "Compounds"}
              {activeCategory && (
                <span>
                  {" "}
                  in <span className="text-white font-semibold">&ldquo;{activeCategory}&rdquo;</span>
                </span>
              )}
              {queryParam && (
                <span>
                  {" "}
                  matching <span className="text-white font-semibold">&ldquo;{queryParam}&rdquo;</span>
                </span>
              )}
            </span>
          </div>

          {(activeCategory || queryParam) && (
            <button
              type="button"
              onClick={() => {
                setSearchText("");
                router.replace(pathname, { scroll: false });
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2563EB] hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Database error state */}
        {loadError ? (
          <div className="flex flex-col items-center justify-center text-center py-20 px-4 border border-dashed border-[#FCA5A5] rounded-2xl bg-[#FEF2F2]">
            <div className="w-14 h-14 rounded-full bg-[#B91C1C]/5 border border-[#B91C1C]/15 flex items-center justify-center text-[#B91C1C] mb-4">
              <FlaskConical className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-[#7F1D1D] mb-1.5">Catalog Temporarily Unavailable</h3>
            <p className="text-xs sm:text-sm text-[#991B1B] max-w-md leading-relaxed mb-6">
              We could not load the product catalog just now. This is a temporary problem on our
              side, not an empty catalog. Please refresh in a moment.
            </p>
            <button
              type="button"
              onClick={() => router.refresh()}
              className="px-6 py-2.5 rounded-full bg-[#B91C1C] hover:bg-[#991B1B] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-xs"
            >
              Retry
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-20 px-4 border border-dashed border-white/15 rounded-2xl bg-[#181C24]">
            <div className="w-14 h-14 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-[#60A5FA] mb-4">
              <FlaskConical className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-1.5">No Matching Research Peptides</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed mb-6">
              {queryParam
                ? `No chemical formulations matched "${queryParam}". Try searching by peptide name (e.g., BPC-157, Semax) or view all categories.`
                : "No products currently listed in this category."}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchText("");
                router.replace(pathname, { scroll: false });
              }}
              className="px-6 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
            >
              View Full Catalog
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {filteredProducts.map((product, index) => (
              <ShopProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}

      </section>

      {/* ========================================================================= */}
      {/* 4. ANALYTICAL TRUST PILLARS & COA LOOKUP BANNER                           */}
      {/* ========================================================================= */}
      <section className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20 space-y-6">
        
        {/* 4 Analytical & Quality Assurance Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {TRUST_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-[#0A1120] rounded-lg p-5 border border-white/10 shadow-2xs flex items-center gap-3.5 hover:border-[#0B162C]/35 transition-all"
              >
                <div className="w-10 h-10 rounded-[4px] bg-[#0B162C] text-white flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] text-slate-300 leading-tight mt-0.5">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Navy COA Verification Banner */}
        <div className="bg-[#0B162C] border border-white/10 rounded-xl p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_18px_45px_rgba(7,20,43,0.14)]">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#60A5FA] block mb-1.5">
              Quality Assurance &amp; Compliance
            </span>
            <h3 className="font-butler text-2xl sm:text-3xl font-normal text-white mb-2">
              Have a Vial in Your Laboratory? Verify Its Analysis.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every shipment is keyed to a unique batch number printed on the vial label. Use our verification portal to retrieve the exact Certificate of Analysis (HPLC chromatogram and mass spectrometry report) for your lot.
            </p>
          </div>

          <Link
            href="/certificates"
            className="px-7 py-3.5 rounded-[4px] bg-white hover:bg-stone-100 text-[#0B162C] text-xs font-bold uppercase tracking-[0.14em] transition-all shadow-sm shrink-0 flex items-center gap-2 group w-full md:w-auto justify-center"
          >
            <span>Verify Lot COA</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      </div>

      {/* Unified FAQ Section */}
      <FAQSection
        id="shop-faq"
        title={
          <>
            Catalog FAQ,
            <br />
            Answered Clearly
          </>
        }
        subtitle="Key laboratory information regarding compound purity, cold-chain handling, reconstitution guidelines, and compliance standards."
        faqs={DEFAULT_SHOP_FAQS}
      />

      {/* Unified Axiom One Footer */}
      <Footer />
    </main>
  );
}

export default function ShopClient({
  products,
  categories,
  loadError = false,
}: {
  products: ShopMockProduct[];
  categories: string[];
  loadError?: boolean;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060B18]" />}>
      <ShopClientInner products={products} categories={categories} loadError={loadError} />
    </Suspense>
  );
}
