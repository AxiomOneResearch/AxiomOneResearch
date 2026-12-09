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
    <main ref={sectionRef} className="min-h-screen bg-[#FFFFFF] text-[#466053] font-caviar">
      <div className="shop-laptop-zoom">
      
      {/* ========================================================================= */}
      {/* 1. SHOP HERO BANNER & AXIOM ONE BRANDING                                  */}
      {/* ========================================================================= */}
      <section className="pt-6 sm:pt-8 pb-6 bg-[#FFFFFF]">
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

          {/* Axiom One Deep Navy Hero Card */}
          <div className="relative w-full rounded-xl bg-[#466053] border border-[#466053]/20 overflow-hidden shadow-[0_18px_45px_rgba(7,20,43,0.16)] min-h-[280px] sm:min-h-[340px] flex items-center">
            {/* Subtle Watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-4 flex justify-center overflow-hidden opacity-[0.04]"
            >
              <span className="font-michroma uppercase whitespace-nowrap text-[11vw] leading-none tracking-[0.06em] text-white">
                AXIOMONE
              </span>
            </div>

            {/* Right-Weighted Dark Studio Lab Visual */}
            <div className="hidden md:block absolute inset-y-0 right-0 w-[48%] pointer-events-none select-none overflow-hidden">
              <Image
                src="/assets/axiom-category-growth.jpg"
                alt="Axiom One Research Peptide Vials"
                fill
                priority
                sizes="(max-width: 1280px) 48vw, 600px"
                className="object-cover object-center opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#466053] via-[#466053]/55 to-transparent" />
            </div>

            {/* Foreground Left Branding */}
            <div className="relative z-10 w-full md:w-[60%] px-6 sm:px-10 md:px-14 py-9 sm:py-12 flex flex-col justify-center gap-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-white/10 border border-white/15 text-[#A3BFA8] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A3BFA8]" />
                  Axiom One Catalog · {activeProducts.length} Compounds
                </span>

                <span className="px-3 py-1.5 rounded-[4px] bg-white/5 border border-white/15 text-white text-[10px] font-bold uppercase tracking-[0.14em]">
                  ≥99% HPLC Verified
                </span>

                <span className="hidden sm:inline-flex px-3 py-1.5 rounded-[4px] bg-white/5 border border-white/15 text-slate-300 text-[10px] font-bold uppercase tracking-[0.14em]">
                  Research Use Only
                </span>
              </div>

              <div className="max-w-xl">
                <h1 className="font-butler text-3xl sm:text-5xl lg:text-[52px] font-normal leading-[1.06] tracking-[-0.015em] text-white">
                  <span className="block">
                    {activeCategory ? formatCategoryTab(activeCategory) : "Research-Grade"}
                  </span>
                  <span className="block text-[#60A5FA]">
                    Compound Catalog
                  </span>
                </h1>
                <p className="mt-3.5 text-xs sm:text-sm leading-[1.65] max-w-md font-normal text-slate-300">
                  US-synthesised lyophilized peptides and analytical compounds, independently verified for identity and purity with lot-matched Certificates of Analysis.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CATEGORY NAVIGATION ROW                                                */}
      {/* ========================================================================= */}
      <div className="sticky top-16 sm:top-[72px] z-20 bg-[#F4F6F5]/95 backdrop-blur-md border-y border-stone-300/80 transition-all">
        <div className="max-w-7xl lg:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-2.5 md:gap-4 py-2 md:py-0">
          
          {/* Horizontal Category Text Tabs */}
          <nav className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar py-2 md:py-3.5 w-full md:w-auto min-w-0 md:flex-1 overscroll-x-contain">
            {/* SHOW ALL */}
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className={`text-[11px] sm:text-xs uppercase tracking-widest whitespace-nowrap transition-all pb-2 md:pb-3.5 md:-mb-[15px] border-b-2 flex items-baseline gap-1 cursor-pointer ${
                activeCategory === null
                  ? "text-[#466053] font-bold border-[#7C9A82]"
                  : "text-slate-500 hover:text-[#466053] font-semibold border-transparent"
              }`}
            >
              <span>SHOW ALL</span>
              <sup className="text-[9px] sm:text-[10px] font-bold text-[#7C9A82]">
                {activeProducts.length}
              </sup>
            </button>

            {/* Categories with superscript count */}
            {activeCategoryList.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category] || 0;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`text-[11px] sm:text-xs uppercase tracking-widest whitespace-nowrap transition-all pb-2 md:pb-3.5 md:-mb-[15px] border-b-2 flex items-baseline gap-1 cursor-pointer ${
                    isActive
                      ? "text-[#466053] font-bold border-[#7C9A82]"
                      : "text-slate-500 hover:text-[#466053] font-semibold border-transparent"
                  }`}
                >
                  <span>{formatCategoryTab(category)}</span>
                  <sup className="text-[9px] sm:text-[10px] font-bold text-[#7C9A82]">
                    {count}
                  </sup>
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Search & Sort */}
          <div className="flex items-center justify-between md:justify-end gap-2 sm:gap-3 w-full md:w-auto shrink-0 pt-2 md:pt-0 pb-1.5 md:py-2 border-t border-stone-300/70 md:border-t-0">
            <div className="relative flex-1 min-w-0 md:w-44 lg:w-56 md:flex-initial">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search peptides..."
                aria-label="Search peptides"
                className="w-full bg-white border border-stone-300 rounded-[4px] pl-8 pr-2.5 py-2 sm:py-1.5 text-xs text-[#466053] placeholder:text-slate-400 focus:outline-none focus:border-[#7C9A82] transition-all"
              />
            </div>

            <div className="flex items-center gap-1.5 border border-stone-300 hover:border-[#466053] rounded-[4px] px-2.5 sm:px-3 py-2 sm:py-1.5 bg-white transition-colors cursor-pointer shrink-0">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#7C9A82] shrink-0" />
              <select
                value={sort}
                onChange={(e) =>
                  updateParams({ sort: e.target.value === "featured" ? null : e.target.value })
                }
                aria-label="Sort products"
                className="bg-transparent text-xs font-bold uppercase tracking-wide sm:tracking-wider text-[#466053] focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name: A–Z</option>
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
        <div className="flex items-center justify-between mb-5 sm:mb-6 pb-2.5 sm:pb-3 border-b border-stone-300/80">
          <div className="text-xs sm:text-sm font-medium text-slate-600 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#7C9A82] shrink-0" />
            <span>
              Found <span className="font-bold text-[#466053]">{filteredProducts.length}</span>{" "}
              {filteredProducts.length === 1 ? "Compound" : "Compounds"}
              {activeCategory && (
                <span>
                  {" "}
                  in <span className="text-[#466053] font-semibold">&ldquo;{activeCategory}&rdquo;</span>
                </span>
              )}
              {queryParam && (
                <span>
                  {" "}
                  matching <span className="text-[#466053] font-semibold">&ldquo;{queryParam}&rdquo;</span>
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
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#7C9A82] hover:text-[#466053] transition-colors cursor-pointer"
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
          <div className="flex flex-col items-center justify-center text-center py-20 px-4 border border-dashed border-[#466053]/15 rounded-2xl bg-[#F3EDE3]/60">
            <div className="w-14 h-14 rounded-full bg-[#1C1410]/5 border border-[#1C1410]/15 flex items-center justify-center text-[#1C1410] mb-4">
              <FlaskConical className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-semibold text-[#1C1410] mb-1.5">No Matching Research Peptides</h3>
            <p className="text-xs sm:text-sm text-[#6E655D] max-w-md leading-relaxed mb-6">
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
              className="px-6 py-2.5 rounded-full bg-[#1C1410] hover:bg-[#2E221C] text-[#F5F1EB] text-xs font-semibold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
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
                className="bg-[#F4F6F5] rounded-lg p-5 border border-stone-300/80 shadow-2xs flex items-center gap-3.5 hover:border-[#466053]/35 transition-all"
              >
                <div className="w-10 h-10 rounded-[4px] bg-[#466053] text-white flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#466053]">
                    {pillar.title}
                  </h3>
                  <p className="text-[11px] text-slate-600 leading-tight mt-0.5">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Deep Navy COA Verification Banner */}
        <div className="bg-[#466053] border border-white/10 rounded-xl p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_18px_45px_rgba(7,20,43,0.14)]">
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
            className="px-7 py-3.5 rounded-[4px] bg-white hover:bg-stone-100 text-[#466053] text-xs font-bold uppercase tracking-[0.14em] transition-all shadow-sm shrink-0 flex items-center gap-2 group w-full md:w-auto justify-center"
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
    <Suspense fallback={<div className="min-h-screen bg-[#FFFFFF]" />}>
      <ShopClientInner products={products} categories={categories} loadError={loadError} />
    </Suspense>
  );
}
