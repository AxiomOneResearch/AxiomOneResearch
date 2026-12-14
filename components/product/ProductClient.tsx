"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  Copy,
  FileDown,
  FlaskConical,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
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
  const [copiedLink, setCopiedLink] = useState(false);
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

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 1800);
    }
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
    cardProduct.hasVariants && cardProduct.dosageOptions && cardProduct.dosageOptions.length > 0
      ? cardProduct.dosageOptions
      : mvConfig && mvConfig.dosageOptions.length > 0
      ? mvConfig.dosageOptions
      : cardProduct.dosageOptions && cardProduct.dosageOptions.length > 0
      ? cardProduct.dosageOptions
      : [selectedDosage];

  const combinedFaqs =
    product.faqs && product.faqs.length > 0 ? product.faqs : PRODUCT_TEN_FAQS;

  return (
    <main className="min-h-screen bg-[#060B18] text-white font-caviar">
      <div className="pt-8 sm:pt-12 pb-16 sm:pb-20 px-6 sm:px-10 lg:px-14 max-w-[1240px] mx-auto">
        {/* ===================================================================== */}
        {/* 1. CENTERED PAGE TITLE & BREADCRUMB (REFERENCE STYLE)                 */}
        {/* ===================================================================== */}
        <header className="text-center mb-10 sm:mb-12">
          <h1 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.2em] text-white">
            Products
          </h1>
          <div className="w-8 h-[2px] bg-[#2563EB] mx-auto mt-2.5 mb-5" />
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-slate-400"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span aria-hidden="true">&gt;</span>
            <Link href="/shop" className="hover:text-white transition-colors">
              Products
            </Link>
            <span aria-hidden="true">&gt;</span>
            <span className="text-white font-semibold">{cardProduct.name}</span>
          </nav>
        </header>

        {/* ===================================================================== */}
        {/* 2. 2-COLUMN PRODUCT HERO                                              */}
        {/* ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Clean Square Image + 3-Thumbnail Strip */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-square bg-white rounded-xl overflow-hidden group">
              <Image
                src={currentMainImage}
                alt={cardProduct.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-contain p-8 sm:p-12 mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-500"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom product image"
                className="absolute top-3.5 right-3.5 w-8 h-8 bg-[#0A1120]/90 border border-white/15 text-white flex items-center justify-center rounded-[4px] hover:bg-[#0B162C] transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {galleryImages.length > 1 && (
              <div className="mt-4 grid grid-cols-3 gap-4">
                {galleryImages.slice(0, 3).map((img, idx) => {
                  const isSelected = selectedImageIndex === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`relative aspect-square bg-white rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#2563EB] opacity-100"
                          : "border-transparent opacity-80 hover:opacity-100 hover:border-blue-400/50"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${cardProduct.name} view ${idx + 1}`}
                        fill
                        sizes="180px"
                        className="object-contain p-3 mix-blend-multiply"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Title, Rating, Accent Price, Copy, Dosage, QTY, CTA */}
          <div className="lg:col-span-6 flex flex-col pt-1">
            <h2 className="font-butler text-2xl sm:text-3xl font-normal text-white leading-tight">
              {cardProduct.name}
            </h2>

            {/* Rating & Purity Row */}
            <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-[10px] uppercase tracking-[0.12em] text-slate-400">
              <div className="flex items-center gap-0.5 text-[#2563EB]" aria-label="5 out of 5 rating">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <span>Lab Verified</span>
              {coaPurity !== null && (
                <span className="px-2 py-0.5 bg-[#2563EB]/20 text-white font-bold">
                  {coaPurity}% Purity
                </span>
              )}
            </div>

            {/* Price */}
            <div className="mt-3.5 flex items-baseline gap-3">
              <span className="font-sans tabular-nums text-xl sm:text-2xl font-bold tracking-tight text-white">
                ${activePrice.toFixed(2)}
              </span>
              {coaBatchNumber && (
                <span className="text-xs text-[#A1A1AA] uppercase tracking-[0.1em]">
                  Lot {coaBatchNumber}
                </span>
              )}
            </div>

            {/* Short Description + Hairline Divider */}
            <p className="mt-4 pb-6 border-b border-white/10 font-sans text-sm sm:text-[15px] text-slate-300 leading-[1.7]">
              {cardProduct.description ||
                product.description ||
                `${cardProduct.name} synthesized via solid-phase peptide synthesis and lyophilized for high-precision in-vitro laboratory research.`}
            </p>

            {/* Dosage / Strength Selector (when variants exist) */}
            {dosageChoices.length > 0 && !(dosageChoices.length === 1 && dosageChoices[0] === "Standard") && (
              <div className="mt-6">
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white mb-2.5">
                  Size / Dosage
                </span>
                <div className="flex flex-wrap gap-2">
                  {dosageChoices.map((dosage: string) => {
                    const active = selectedDosage === dosage;
                    return (
                      <button
                        key={dosage}
                        type="button"
                        onClick={() => setSelectedDosage(dosage)}
                        className={`px-4 py-2 border text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                          active
                            ? "border-[#2563EB] bg-[#2563EB] text-white"
                            : "border-white/15 bg-[#181C24] text-slate-200 hover:text-white hover:border-[#2563EB]"
                        }`}
                      >
                        {dosage}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* QTY Stepper */}
            <div className="mt-6">
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white mb-2.5">
                QTY
              </span>
              <div className="inline-flex items-center border border-white/15 bg-[#181C24] h-9">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-full flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-10 text-center text-xs font-semibold text-white border-x border-white/10 h-full flex items-center justify-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-full flex items-center justify-center text-slate-400 hover:text-white cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Primary CTA + Square Wishlist Button */}
            <div className="mt-7 flex items-center gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`h-11 px-8 font-sans text-white transition-colors text-xs sm:text-[13px] font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2.5 cursor-pointer ${
                  addedMessage
                    ? "bg-[#0B162C] hover:bg-[#1E3A8A]"
                    : "bg-[#2563EB] hover:bg-[#1D4ED8]"
                }`}
              >
                {addedMessage ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Buy Now</span>
                    <span className="text-white/60" aria-hidden="true">·</span>
                    <span className="tabular-nums text-[14px] font-extrabold tracking-normal">
                      ${(activePrice * quantity).toFixed(2)}
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist()}
                disabled={wishlistPending}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className={`w-11 h-11 border flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted
                    ? "border-red-500/60 bg-red-950/40 text-red-400"
                    : "border-white/15 bg-[#181C24] text-slate-200 hover:text-white hover:border-[#2563EB]"
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Minimal Spec & Share Pills */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 border border-white/15 bg-[#181C24] px-2.5 py-1 text-[10px] text-slate-200">
                <ShieldCheck className="w-3 h-3 text-[#60A5FA]" />
                ≥99% HPLC
              </span>
              <span className="inline-flex items-center gap-1.5 border border-white/15 bg-[#181C24] px-2.5 py-1 text-[10px] text-slate-200">
                <FlaskConical className="w-3 h-3 text-[#60A5FA]" />
                Lyophilized Vial
              </span>
              <span className="inline-flex items-center gap-1.5 border border-white/15 bg-[#181C24] px-2.5 py-1 text-[10px] text-slate-200">
                <Snowflake className="w-3 h-3 text-[#60A5FA]" />
                Cold-Chain US
              </span>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 border border-white/15 bg-[#181C24] hover:border-[#2563EB] hover:text-white px-2.5 py-1 text-[10px] text-slate-200 transition-colors cursor-pointer"
              >
                <Copy className="w-3 h-3 text-[#60A5FA]" />
                {copiedLink ? "Copied" : "Share"}
              </button>
            </div>
          </div>
        </div>

        {/* ===================================================================== */}
        {/* 3. HORIZONTAL TABBED DOSSIER (REFERENCE STYLE)                        */}
        {/* ===================================================================== */}
        <section className="mt-14 sm:mt-16">
          <div className="flex flex-wrap border border-b-0 border-white/15 bg-[#11151C]">
            {(
              [
                { id: "overview", label: "Description" },
                { id: "analytical", label: "Analytical & COA" },
                { id: "storage", label: "Storage & Handling" },
                { id: "compliance", label: "Compliance" },
                { id: "reviews", label: "Reviews" },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 sm:px-6 py-3 text-[11px] uppercase tracking-[0.14em] border-r border-white/15 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#2563EB] text-white font-bold"
                      : "bg-[#11151C] text-slate-300 hover:text-white font-medium"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="border border-white/15 bg-[#181C24] p-6 sm:p-8 font-sans text-sm sm:text-[15px] text-slate-200 leading-[1.75] min-h-[160px]">
            {activeTab === "overview" && (
              <div className="space-y-5 max-w-4xl">
                <DossierProse text={dossierDetails.detailsContent} />
                <DossierProse text={dossierDetails.researchContent} />
              </div>
            )}

            {activeTab === "analytical" && (
              <div className="space-y-5">
                <DossierProse text={dossierDetails.qualityContent} />
                <div className="p-4 bg-[#0A1120] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 text-xs">
                    <div className="font-bold text-white uppercase tracking-wider">
                      Batch Documentation
                    </div>
                    <div className="text-slate-400">
                      {coaBatchNumber ? `Lot #${coaBatchNumber}` : "Lot number printed on vial"}
                      {coaPurity !== null ? ` · Purity ${coaPurity}%` : ""}
                    </div>
                  </div>
                  {coaUrl ? (
                    <a
                      href={coaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#2563EB] hover:bg-[#0B162C] text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Download COA PDF</span>
                    </a>
                  ) : (
                    <Link
                      href="/certificates"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#2563EB] hover:bg-[#0B162C] text-white text-[10px] font-bold uppercase tracking-wider transition-colors"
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
                  <p className="text-xs sm:text-sm text-slate-400">
                    Verified laboratory feedback and batch evaluation records.
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ===================================================================== */}
        {/* 4. "YOU MAY ALSO LIKE" (REFERENCE 4-COLUMN CARD GRID)                 */}
        {/* ===================================================================== */}
        <section className="mt-16 sm:mt-20">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-white mb-6">
            You May Also Like
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.slice(0, 4).map((item) => {
              return (
                <div
                  key={item.id}
                  className="group relative bg-[#0A1120] border border-white/10 p-4 flex flex-col justify-between transition-colors hover:bg-[#181C24] hover:border-[#2563EB]/60"
                >
                  {/* Top Title */}
                  <div>
                    <Link
                      href={`/product/${item.slug}`}
                      className="text-xs text-slate-300 hover:text-white transition-colors line-clamp-1 block"
                    >
                      {item.name}
                    </Link>
                  </div>

                  {/* Centered Image */}
                  <Link href={`/product/${item.slug}`} className="block my-3">
                    <div className="relative w-full aspect-square bg-white rounded-lg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-contain p-3 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </Link>

                  {/* Bottom Price + Subtle Purity Tag */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-medium text-slate-300">
                      ${item.price.toFixed(2)}
                    </span>
                    <span className="px-2 py-0.5 bg-[#2563EB]/25 text-white text-[10px] font-semibold">
                      ≥99%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* ======================================================================= */}
      {/* 5. FAQ & FOOTER                                                         */}
      {/* ======================================================================= */}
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

      {/* ======================================================================= */}
      {/* LIGHTBOX MODAL FOR ZOOM BUTTON                                          */}
      {/* ======================================================================= */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl aspect-square bg-white overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-[#18181B] text-white flex items-center justify-center cursor-pointer"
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
