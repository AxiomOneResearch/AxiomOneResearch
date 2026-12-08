"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  FileDown,
  FlaskConical,
  Heart,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Snowflake,
  Sparkles,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import { useCartStore } from "@/lib/cart/store";
import { useWishlistToggle } from "@/components/wishlist/useWishlistToggle";
import { getProductDisplayDetails, getMultiVariantConfig } from "@/lib/shopCardProduct";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import { resolveMediaUrl, type ShopProduct } from "@/lib/types/shop";
import { type ProductRelatedPost } from "@/lib/types/blog";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import { resolveProductImageUrl } from "@/lib/products/productImage";

function DossierProse({ text }: { text?: string | null }) {
  const paragraphs = (text ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return null;

  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

const PRODUCT_TEN_FAQS = [
  {
    question: "How should this lyophilized peptide be stored upon arrival?",
    answer:
      "Store the sealed, lyophilized vial in a laboratory freezer at -20°C (or -80°C for long-term archival stability), protected from light and moisture. In its solid lyophilized state, the peptide sequence remains stable for up to 24–36 months.",
  },
  {
    question: "What is the recommended reconstitution procedure for in-vitro assays?",
    answer:
      "Allow the vial to equilibrate to room temperature (approx. 20–30 minutes) prior to reconstitution to avoid condensation. Introduce sterile bacteriostatic water gently along the inside glass wall. Swirl smoothly until fully dissolved; avoid vigorous vortexing to prevent mechanical shear of the peptide sequence.",
  },
  {
    question: "How long does the reconstituted peptide solution remain viable?",
    answer:
      "Once reconstituted with bacteriostatic water, store the vial refrigerated at 2°C to 8°C. For optimal analytical fidelity, solutions should be utilized within 21 to 28 days. Avoid repeated freeze-thaw cycles.",
  },
  {
    question: "What analytical testing confirms the purity of this batch?",
    answer:
      "Analytical documentation is published per lot on our Certificates page when a certificate is available for a product. Where no certificate is listed for this product, no testing results have been published for it.",
  },
  {
    question: "What is the guaranteed analytical purity threshold?",
    answer:
      "Axiom One Research guarantees a minimum analytical purity threshold of ≥99.0%. Where a lot-specific certificate has been published for a product, the figure recorded on that certificate is shown on the product page.",
  },
  {
    question: "Is a lot-specific Certificate of Analysis (COA) accessible?",
    answer:
      "Each vial label displays a lot number. Where a certificate has been published for a product, it can be viewed and downloaded from our Certificates page (/certificates).",
  },
  {
    question: "Is this compound approved for human, clinical, or veterinary use?",
    answer:
      "No. All peptide formulations provided by Axiom One Research are strictly synthesized for laboratory research, in-vitro investigations, cell culture assays, and analytical calibration only. They are not intended for diagnostic, clinical, therapeutic, or in-vivo administration.",
  },
  {
    question: "What does the stated vial dosage (mg) represent?",
    answer:
      "The indicated quantity (e.g., 5mg, 10mg) represents the net peptide content. The lyophilized powder cake may include trace counter-ions and analytical lyophilization stabilizers to protect peptide integrity during vacuum sealing.",
  },
  {
    question: "What temperature-control measures are used during transit?",
    answer:
      "Orders ship directly from our United States laboratory facility in insulated protective packaging with cold-packs. Lyophilized peptides possess high solid-state thermodynamic stability during domestic transit.",
  },
  {
    question: "Are volume discounts and institutional purchase orders supported?",
    answer:
      "Yes. We partner with academic departments, biotechnology firms, and contract research organizations (CROs). For volume quotes, custom lot reservations, and institutional invoicing, contact our institutional support desk at orders@axiomoneresearch.com.",
  },
];

type DossierTab = "overview" | "analytical" | "storage" | "compliance" | "reviews";

export default function ProductClient({
  product,
  cardProduct,
  relatedProducts,
  reviewsSlot,
}: {
  product: ShopProduct;
  cardProduct: ShopMockProduct;
  relatedProducts: ShopMockProduct[];
  relatedPosts?: ProductRelatedPost[];
  reviewsSlot?: React.ReactNode;
}) {
  const addItem = useCartStore((state) => state.addItem);

  const [selectedDosage, setSelectedDosage] = useState(
    cardProduct.dosageOptions && cardProduct.dosageOptions.length > 0
      ? cardProduct.dosageOptions[0]
      : "Standard"
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [addedMessage, setAddedMessage] = useState(false);
  const [addedRelatedSlug, setAddedRelatedSlug] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<DossierTab>("overview");
  const [zoomOpen, setZoomOpen] = useState(false);

  const mvConfig = getMultiVariantConfig(cardProduct.slug || cardProduct.name);
  const displayDetails = getProductDisplayDetails(cardProduct, selectedDosage);
  const activePrice = displayDetails.price;

  const activeImage = resolveProductImageUrl({
    name: cardProduct.name,
    slug: cardProduct.slug,
    dosage: selectedDosage,
    dbImageUrl: displayDetails.image || cardProduct.image,
  });

  const {
    isWishlisted,
    isPending: wishlistPending,
    toggle: toggleWishlist,
  } = useWishlistToggle({
    id: displayDetails.sku,
    aliases: [displayDetails.sku, cardProduct.id, cardProduct.slug],
    variantSku: displayDetails.variantSku,
    price: activePrice,
  });

  const galleryImages =
    displayDetails.galleryImages && displayDetails.galleryImages.length > 0
      ? displayDetails.galleryImages
      : [
          activeImage,
          "/assets/vial_glp3rt.png",
          "/assets/vial_glp2tz.png",
          "/assets/vial_bpc157.png",
        ];

  const currentMainImage = galleryImages[selectedImageIndex] || activeImage;

  const handleAddToCart = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    addItem(
      {
        id: displayDetails.sku,
        name: cardProduct.name,
        imageUrl: activeImage,
        slug: cardProduct.slug,
      },
      displayDetails.variantSku,
      quantity,
      activePrice,
      selectedDosage
    );
    setAddedMessage(true);
    setTimeout(() => setAddedMessage(false), 2000);
  };

  const handleAddRelated = (e: React.MouseEvent, item: ShopMockProduct) => {
    e.preventDefault();
    e.stopPropagation();
    const dosage =
      item.dosageOptions && item.dosageOptions.length > 0 ? item.dosageOptions[0] : "Standard";
    const details = getProductDisplayDetails(item, dosage);
    const img = resolveProductImageUrl({
      name: item.name,
      slug: item.slug,
      dosage,
      dbImageUrl: details.image || item.image,
    });
    addItem(
      {
        id: details.sku,
        name: item.name,
        imageUrl: img,
        slug: item.slug,
      },
      details.variantSku,
      1,
      details.price,
      dosage
    );
    setAddedRelatedSlug(item.slug);
    setTimeout(() => setAddedRelatedSlug(null), 1600);
  };

  const coaUrl = resolveMediaUrl(product.coaFile);
  const coaBatchNumber =
    typeof product.coaBatchNumber === "string" && product.coaBatchNumber.trim().length > 0
      ? product.coaBatchNumber.trim()
      : null;
  const coaPurity = typeof product.coaPurity === "number" ? product.coaPurity : null;

  const dossierDetails = {
    detailsTitle: product.productDetailsTitle || "Product Details & Characterization",
    detailsContent:
      product.productDetailsDescription ||
      `Every batch of ${cardProduct.name} is synthesized via automated solid-phase peptide synthesis (SPPS) and lyophilized under high-vacuum cryogenic conditions. The compound is hermetically sealed in Type-1 borosilicate glass vials with PTFE-coated butyl stoppers to eliminate moisture permeability. Each vial features a printed lot identifier for complete analytical traceability.`,
    researchContent:
      product.researchFocusDescription ||
      `This compound is synthesized strictly for in-vitro biochemical assays, receptor kinetics, cell culture investigations, and cellular pathway characterization. It is not for human or animal consumption. Researchers should observe standard institutional biosafety Level 1/2 protocols.`,
    qualityContent:
      product.qualityPurityDescription ||
      `Where a lot-specific Certificate of Analysis has been published for this product, it is available from the Certificates page and any purity figure shown here is taken from that certificate. Where no certificate is published, no analytical results are claimed for this lot.`,
    complianceContent:
      product.complianceNoticeDescription ||
      `For Laboratory Research Use Only (RUO). This product is not a drug, cosmetic, food, or medical device and has not been evaluated by the United States Food and Drug Administration (FDA). Sale is restricted strictly to qualified laboratories, researchers, and scientific institutions.`,
  };

  const dosageChoices =
    mvConfig && mvConfig.dosageOptions.length > 0
      ? mvConfig.dosageOptions
      : cardProduct.dosageOptions && cardProduct.dosageOptions.length > 0
      ? cardProduct.dosageOptions
      : [selectedDosage];

  const combinedFaqs =
    product.faqs && product.faqs.length >= 10 ? product.faqs : PRODUCT_TEN_FAQS;

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#466053] font-caviar">
      {/* ========================================================================= */}
      {/* 1. TOP BREADCRUMBS & 2-COLUMN PRODUCT HERO                                */}
      {/* ========================================================================= */}
      <div className="pt-8 sm:pt-12 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-10 max-w-7xl lg:max-w-[1440px] mx-auto">
        {/* Left-Aligned Subtle Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-7 sm:mb-9"
        >
          <Link href="/" className="hover:text-[#466053] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">›</span>
          <Link href="/shop" className="hover:text-[#466053] transition-colors">
            Catalog
          </Link>
          <span aria-hidden="true">›</span>
          <span className="text-[#466053] font-semibold">{cardProduct.name}</span>
        </nav>

        {/* 2-Column Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN: Gallery + Thumbnail Strip */}
          <div className="lg:col-span-6">
            {/* Primary Image Card */}
            <div className="relative w-full aspect-square bg-[#F4F6F5] rounded-lg border border-stone-300/80 overflow-hidden shadow-[0_14px_40px_rgba(7,20,43,0.06)] group">
              <Image
                src={currentMainImage}
                alt={cardProduct.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-contain p-6 sm:p-10 mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-500"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom product image"
                className="absolute top-4 right-4 w-9 h-9 rounded-[4px] bg-white/95 border border-stone-300 text-[#466053] flex items-center justify-center shadow-xs hover:bg-white transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnail Carousel with Left/Right Arrows */}
            {galleryImages.length > 1 && (
              <div className="mt-4 flex items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex((prev) =>
                      prev === 0 ? galleryImages.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous image"
                  className="w-8 h-8 rounded-[4px] flex items-center justify-center text-slate-500 hover:text-[#466053] hover:bg-[#F4F6F5] transition-colors shrink-0 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-4 gap-2.5 sm:gap-3 flex-1">
                  {galleryImages.slice(0, 4).map((img, idx) => {
                    const isSelected = selectedImageIndex === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedImageIndex(idx)}
                        className={`relative aspect-square rounded-[4px] bg-[#F4F6F5] overflow-hidden border transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#466053] ring-1 ring-[#466053]"
                            : "border-stone-300 opacity-75 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${cardProduct.name} view ${idx + 1}`}
                          fill
                          sizes="120px"
                          className="object-contain p-2 mix-blend-multiply"
                        />
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedImageIndex((prev) => (prev + 1) % galleryImages.length)
                  }
                  aria-label="Next image"
                  className="w-8 h-8 rounded-[4px] flex items-center justify-center text-slate-500 hover:text-[#466053] hover:bg-[#F4F6F5] transition-colors shrink-0 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Editorial Info, Dosage/Quantity, Deep Navy CTA */}
          <div className="lg:col-span-6 flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C9A82] mb-2">
              AXIOM ONE COLLECTION · {cardProduct.category || "RESEARCH PEPTIDE"}
            </span>

            <h1 className="font-butler text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.015em] text-[#466053] leading-[1.08]">
              {cardProduct.name}
            </h1>

            {/* Rating + Purity Indicator */}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-0.5 text-[#7C9A82]" aria-label="5 out of 5 rating">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <span>Lab Verified Standard</span>
              {coaPurity !== null && (
                <span className="px-2.5 py-0.5 rounded-[4px] bg-[#466053] text-white font-bold text-[10.5px]">
                  {coaPurity}% Purity
                </span>
              )}
            </div>

            {/* Price */}
            <div className="mt-4 text-xl sm:text-2xl font-bold text-[#466053]">
              ${activePrice.toFixed(2)}
            </div>

            {/* Summary Copy */}
            <p className="mt-4 text-xs sm:text-sm text-slate-600 leading-[1.7] max-w-lg">
              {cardProduct.description ||
                product.description ||
                `${cardProduct.name} synthesized via solid-phase peptide synthesis and lyophilized for high-precision in-vitro laboratory research.`}
            </p>

            {/* Short Hairline Divider */}
            <div className="w-10 h-[2px] bg-[#466053] my-5" />

            {/* 4 Icon Highlights */}
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-700">
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#7C9A82] shrink-0" />
                <span>≥99% HPLC analytical purity threshold</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FileCheck2 className="w-4 h-4 text-[#7C9A82] shrink-0" />
                <span>Third-party mass spectrometry identity verified</span>
              </li>
              <li className="flex items-center gap-2.5">
                <FlaskConical className="w-4 h-4 text-[#7C9A82] shrink-0" />
                <span>US-synthesised lyophilized borosilicate vial</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Snowflake className="w-4 h-4 text-[#7C9A82] shrink-0" />
                <span>Cold-chain packaged with lot-matched COA</span>
              </li>
            </ul>

            {/* Dosage & Quantity Side-by-Side */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-end">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                  Dosage / Size
                </span>
                <div className="flex flex-wrap gap-2">
                  {dosageChoices.map((dosage: string) => {
                    const active = selectedDosage === dosage;
                    return (
                      <button
                        key={dosage}
                        type="button"
                        onClick={() => setSelectedDosage(dosage)}
                        className={`px-4 py-2.5 rounded-[4px] border text-xs font-bold transition-all cursor-pointer ${
                          active
                            ? "border-[#466053] bg-[#466053] text-white shadow-xs"
                            : "border-stone-300 bg-[#F4F6F5] text-[#466053] hover:border-[#466053]"
                        }`}
                      >
                        {dosage}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 mb-2">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-stone-300 rounded-[4px] bg-[#F4F6F5] h-[38px]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 h-full text-slate-600 hover:text-[#466053] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-bold text-[#466053] min-w-[32px] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="px-3.5 h-full text-slate-600 hover:text-[#466053] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Deep Navy Add-To-Cart Button + Wishlist Heart */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 px-6 rounded-[4px] text-white active:scale-[0.99] transition-all text-xs font-bold uppercase tracking-[0.16em] flex items-center justify-center gap-2.5 shadow-sm cursor-pointer ${
                  addedMessage
                    ? "bg-emerald-700 hover:bg-emerald-800"
                    : "bg-[#466053] hover:bg-[#374D42]"
                }`}
              >
                {addedMessage ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>ADDED TO CART</span>
                  </>
                ) : (
                  <span>ADD TO CART &nbsp;•&nbsp; ${(activePrice * quantity).toFixed(2)}</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist()}
                disabled={wishlistPending}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`w-[44px] h-[44px] rounded-[4px] border flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted
                    ? "border-red-500 bg-red-50 text-red-600"
                    : "border-stone-300 bg-[#F4F6F5] text-[#466053] hover:border-[#466053]"
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="mt-3.5 flex items-center justify-center sm:justify-start gap-2 text-[11px] text-slate-600">
              <Truck className="w-3.5 h-3.5 text-[#7C9A82]" />
              <span>Same-day cold-chain dispatch · Free shipping on orders $150+</span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. 4-COLUMN OFF-WHITE SPEC STRIP                                          */}
        {/* ========================================================================= */}
        <section className="mt-12 sm:mt-16 bg-[#F4F6F5] rounded-lg border border-stone-300/80 py-7 sm:py-8 px-4 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-5 h-5 text-[#7C9A82] mb-2 stroke-[1.6]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#466053]">
              Purity
            </span>
            <span className="text-xs text-slate-600 mt-1">
              {coaPurity !== null ? `${coaPurity}% Verified` : "≥99% RP-HPLC"}
            </span>
          </div>

          <div className="flex flex-col items-center">
            <FlaskConical className="w-5 h-5 text-[#7C9A82] mb-2 stroke-[1.6]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#466053]">
              Format
            </span>
            <span className="text-xs text-slate-600 mt-1">
              Lyophilized · Vacuum Vial
            </span>
          </div>

          <div className="flex flex-col items-center">
            <Snowflake className="w-5 h-5 text-[#7C9A82] mb-2 stroke-[1.6]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#466053]">
              Storage
            </span>
            <span className="text-xs text-slate-600 mt-1">
              -20°C Dry · 2–8°C Reconstituted
            </span>
          </div>

          <div className="flex flex-col items-center">
            <FileCheck2 className="w-5 h-5 text-[#7C9A82] mb-2 stroke-[1.6]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#466053]">
              Documentation
            </span>
            <span className="text-xs text-slate-600 mt-1">
              {coaBatchNumber ? `Lot ${coaBatchNumber}` : "Lot-Matched COA"}
            </span>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. EDITORIAL VERTICAL-TAB DOSSIER                                         */}
        {/* ========================================================================= */}
        <section className="mt-14 sm:mt-20 bg-[#F4F6F5] rounded-lg border border-stone-300/80 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative">
          {/* Left Vertical Tab Selector */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col gap-5 lg:gap-4 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
            {(
              [
                { id: "overview", label: "DESCRIPTION & OVERVIEW" },
                { id: "analytical", label: "ANALYTICAL & COA" },
                { id: "storage", label: "RECONSTITUTION & STORAGE" },
                { id: "compliance", label: "RESEARCH COMPLIANCE" },
                { id: "reviews", label: "LAB REVIEWS" },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left text-[11px] uppercase tracking-[0.16em] whitespace-nowrap pb-1.5 transition-all cursor-pointer w-fit border-b-2 ${
                    isActive
                      ? "text-[#466053] font-bold border-[#7C9A82]"
                      : "text-slate-500 hover:text-[#466053] font-semibold border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Right Prose Panel */}
          <div className="lg:col-span-8 text-xs sm:text-sm text-slate-700 leading-[1.8] min-h-[200px] relative">
            {activeTab === "overview" && (
              <div>
                <DossierProse text={dossierDetails.detailsContent} />
                <div className="w-8 h-px bg-stone-300 my-5" />
                <DossierProse text={dossierDetails.researchContent} />
              </div>
            )}

            {activeTab === "analytical" && (
              <div className="space-y-5">
                <DossierProse text={dossierDetails.qualityContent} />
                <div className="p-5 rounded-[4px] bg-[#FFFFFF]/70 border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-[#466053] uppercase tracking-wider">
                      Batch Documentation
                    </div>
                    <div className="text-slate-600">
                      {coaBatchNumber ? `Lot #${coaBatchNumber}` : "Lot number printed on vial"}
                      {coaPurity !== null ? ` · Purity ${coaPurity}%` : ""}
                    </div>
                  </div>
                  {coaUrl ? (
                    <a
                      href={coaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#466053] hover:bg-[#374D42] text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Download COA PDF</span>
                    </a>
                  ) : (
                    <Link
                      href="/certificates"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] bg-[#466053] hover:bg-[#374D42] text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Verify Lot Online</span>
                    </Link>
                  )}
                </div>
              </div>
            )}

            {activeTab === "storage" && (
              <div className="space-y-3">
                <p>
                  Store sealed lyophilized vials at <strong>-20°C</strong> away from light and moisture upon receipt for long-term stability (24–36 months).
                </p>
                <p>
                  Before reconstitution, allow the vial to reach ambient room temperature for 20–30 minutes. Introduce bacteriostatic water gently down the glass wall and swirl smoothly without shaking. Store reconstituted solutions at <strong>2°C–8°C</strong> and use within 21–28 days.
                </p>
              </div>
            )}

            {activeTab === "compliance" && (
              <DossierProse text={dossierDetails.complianceContent} />
            )}

            {activeTab === "reviews" && (
              <div>
                {reviewsSlot || (
                  <p className="text-xs sm:text-sm text-slate-600">
                    Verified laboratory feedback and batch evaluation records.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. "YOU MAY ALSO LIKE" (4-COLUMN CARDS)                                   */}
        {/* ========================================================================= */}
        <section className="mt-20 sm:mt-24">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C9A82] mb-2">
              Related Compounds
            </p>
            <h2 className="font-butler text-2xl sm:text-3xl font-normal text-[#466053]">
              You May Also Like
            </h2>
            <div className="w-10 h-[2px] bg-[#466053] mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {relatedProducts.slice(0, 4).map((item) => {
              const isAdded = addedRelatedSlug === item.slug;
              return (
                <div
                  key={item.id}
                  className="group bg-[#F4F6F5] border border-stone-300/80 rounded-lg p-4 flex flex-col items-center text-center shadow-[0_2px_12px_rgba(7,20,43,0.04)] hover:border-[#466053]/35 transition-all"
                >
                  <Link href={`/product/${item.slug}`} className="w-full block">
                    <div className="relative w-full aspect-square bg-[#FFFFFF]/60 rounded-[4px] border border-stone-300/50 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-contain p-4 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="mt-4 font-butler text-sm sm:text-base font-normal text-[#466053] group-hover:text-[#7C9A82] transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                    <p className="text-xs font-bold text-slate-600 mt-1 mb-3">
                      ${item.price.toFixed(2)}
                    </p>
                  </Link>

                  <button
                    type="button"
                    onClick={(e) => handleAddRelated(e, item)}
                    className={`w-full py-2.5 px-4 rounded-[4px] text-[10px] font-bold uppercase tracking-[0.14em] text-white transition-colors cursor-pointer ${
                      isAdded ? "bg-emerald-700" : "bg-[#466053] hover:bg-[#374D42]"
                    }`}
                  >
                    {isAdded ? "ADDED" : "ADD TO CART"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* ========================================================================= */}
      {/* 5. FULL-WIDTH DEEP NAVY TRUST STRIP                                       */}
      {/* ========================================================================= */}
      <section
        aria-label="Axiom One Research Guarantees"
        className="w-full py-5 sm:py-6 px-4 sm:px-8 bg-[#466053] text-white border-y border-white/10"
      >
        <div className="max-w-7xl lg:max-w-[1440px] mx-auto px-0 lg:px-2 grid grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
          <div className="flex items-center gap-3 justify-center lg:justify-start">
            <Truck className="w-5 h-5 shrink-0 text-[#60A5FA]" strokeWidth={1.6} />
            <div>
              <div className="font-bold uppercase tracking-[0.1em] text-[10.5px]">
                Cold-Chain Dispatch
              </div>
              <div className="text-[11px] text-slate-300">Free shipping $150+</div>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center lg:justify-start">
            <Lock className="w-5 h-5 shrink-0 text-[#60A5FA]" strokeWidth={1.6} />
            <div>
              <div className="font-bold uppercase tracking-[0.1em] text-[10.5px]">
                Secure Checkout
              </div>
              <div className="text-[11px] text-slate-300">Cards &amp; Lab POs</div>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center lg:justify-start">
            <Sparkles className="w-5 h-5 shrink-0 text-[#60A5FA]" strokeWidth={1.6} />
            <div>
              <div className="font-bold uppercase tracking-[0.1em] text-[10.5px]">
                US Lab Synthesis
              </div>
              <div className="text-[11px] text-slate-300">≥99% HPLC Purity</div>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center lg:justify-start">
            <FileCheck2 className="w-5 h-5 shrink-0 text-[#60A5FA]" strokeWidth={1.6} />
            <div>
              <div className="font-bold uppercase tracking-[0.1em] text-[10.5px]">
                Lot-Matched COA
              </div>
              <div className="text-[11px] text-slate-300">Traceable every vial</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. UNIFIED FAQ & FOOTER                                                   */}
      {/* ========================================================================= */}
      <FAQSection
        title={
          <>
            Product FAQ,
            <br />
            Answered Clearly
          </>
        }
        faqs={combinedFaqs.slice(0, 10)}
      />

      <Footer />

      {/* ========================================================================= */}
      {/* LIGHTBOX MODAL FOR ZOOM BUTTON                                            */}
      {/* ========================================================================= */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl aspect-square bg-white rounded-xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#1C1410] text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <Image
              src={currentMainImage}
              alt={cardProduct.name}
              fill
              sizes="640px"
              className="object-contain p-8"
            />
          </div>
        </div>
      )}
    </main>
  );
}
