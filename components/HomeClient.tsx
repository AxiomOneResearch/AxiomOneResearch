"use client";

import React, { useActionState, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  FlaskConical,
  Lock,
  Mail,
  Menu,
  Microscope,
  PackageCheck,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Store,
  Upload,
  User,
  X,
} from "lucide-react";
import type { ShopMockProduct } from "@/lib/shopCardProduct";
import { getProductDisplayDetails } from "@/lib/shopCardProduct";
import type { CategoryCardData } from "@/components/CategoriesSection";
import type { BlogPostCardData } from "@/lib/types/blog";
import SearchOverlay from "@/components/nav/SearchOverlay";
import AxiomLogo from "@/components/icons/AxiomLogo";
import ScrollRevealText from "@/components/ScrollRevealText";
import { useCartItemCount, useCartStore } from "@/lib/cart/store";
import { submitContactMessage, type ContactFormState } from "@/app/(frontend)/contact-us/actions";
import {
  submitMilitaryDiscountRequest,
  type MilitaryDiscountFormState,
} from "@/app/(frontend)/military-discount/actions";

const contactInitialState: ContactFormState = { success: false };
const militaryInitialState: MilitaryDiscountFormState = { success: false };

interface HomeClientProps {
  products: ShopMockProduct[];
  categories: CategoryCardData[];
  posts: BlogPostCardData[];
}

interface CompoundCardItem {
  id: string;
  name: string;
  priceLabel: string;
  price: number;
  category: "Metabolic" | "Recovery" | "Longevity";
  dosage: string;
  image: string;
  slug: string;
  /**
   * The live product this card was built from, when there is one. Quick-add resolves the
   * cart's variantSku from here — `${slug}-${dosage}` is never a real SKU, and the checkout
   * re-verification step throws when it can't find one on the product in the database.
   * Undefined for the static FALLBACK_COMPOUNDS, which have no live product to resolve against.
   */
  product?: ShopMockProduct;
}

const FALLBACK_COMPOUNDS: CompoundCardItem[] = [
  {
    id: "retatrutide",
    name: "Retatrutide (10 MG)",
    priceLabel: "$ 54.98 – $ 124.98",
    price: 54.98,
    category: "Metabolic",
    dosage: "10 mg",
    image: "/assets/axiom-retatrutide-vial.png",
    slug: "glp-3rta",
  },
  {
    id: "bpc-157",
    name: "BPC-157",
    priceLabel: "$ 39.98 – $ 46.98",
    price: 39.98,
    category: "Recovery",
    dosage: "5 mg",
    image: "/assets/axiom-about-lab.jpg",
    slug: "bpc-157",
  },
  {
    id: "bpc-157-tb-500",
    name: "BPC-157 + TB-500 Blend",
    priceLabel: "$ 55.98 – $ 69.98",
    price: 55.98,
    category: "Recovery",
    dosage: "5 mg / 5 mg",
    image: "/assets/axiom-about-lab.jpg",
    slug: "bpc-157-tb-500-blend",
  },
  {
    id: "tirzepatide",
    name: "Tirzepatide",
    priceLabel: "$ 46.98 – $ 91.98",
    price: 46.98,
    category: "Metabolic",
    dosage: "10 mg",
    image: "/assets/axiom-about-lab.jpg",
    slug: "glp-1trz",
  },
  {
    id: "semaglutide",
    name: "Semaglutide",
    priceLabel: "$ 49.98 – $ 60.98",
    price: 49.98,
    category: "Metabolic",
    dosage: "10 mg",
    image: "/assets/axiom-semaglutide-vial.png",
    slug: "semaglutide",
  },
  {
    id: "cjc-1295-ipamorelin",
    name: "CJC-1295 + Ipamorelin 10mg",
    priceLabel: "$ 55.98",
    price: 55.98,
    category: "Recovery",
    dosage: "10 mg / 10 mg",
    image: "/assets/axiom-about-lab.jpg",
    slug: "cjc-1295-ipamorelin",
  },
  {
    id: "epithalon",
    name: "Epithalon",
    priceLabel: "$ 41.98 – $ 76.98",
    price: 41.98,
    category: "Longevity",
    dosage: "10 mg",
    image: "/assets/axiom-about-lab.jpg",
    slug: "epitalon",
  },
  {
    id: "ghk-cu",
    name: "GHK-Cu",
    priceLabel: "$ 37.98 – $ 49.98",
    price: 37.98,
    category: "Longevity",
    dosage: "50 mg",
    image: "/assets/axiom-hero-ghk-cu-array.png",
    slug: "ghk-cu",
  },
];

const SPEC_PILLARS = [
  {
    eyebrow: "VERIFICATION",
    value: "Third-Party",
    subtitle: "HPLC & LC-MS Tested",
    detail: "Every synthesis lot is screened by accredited US contract labs using reverse-phase HPLC and ESI-MS.",
    ctaLabel: "View Lab Reports",
    ctaHref: "/certificates",
  },
  {
    eyebrow: "PURITY",
    value: "≥99.0%",
    subtitle: "Purity Guaranteed",
    detail: "Minimum ≥99.0% chromatographic purity benchmark enforced prior to vial sealing and release.",
    ctaLabel: "Browse Catalog",
    ctaHref: "/shop",
  },
  {
    eyebrow: "TRACEABILITY",
    value: "Batch COA",
    subtitle: "Verifiable Online",
    detail: "Match the lot number printed on your borosilicate vial label directly in our online COA portal.",
    ctaLabel: "Verify a Lot",
    ctaHref: "/certificates",
  },
  {
    eyebrow: "COLD CHAIN",
    value: "Protected",
    subtitle: "Strict Temp Control",
    detail: "Vacuum-lyophilized cakes stored at -20°C and dispatched in insulated thermal packaging.",
    ctaLabel: "Shipping Policy",
    ctaHref: "/shipping-policy",
  },
  {
    eyebrow: "COMPLIANCE",
    value: "Research Only",
    subtitle: "Not For Human Use",
    detail: "Supplied strictly for in-vitro laboratory research and analytical calibration by qualified professionals.",
    ctaLabel: "Read Terms",
    ctaHref: "/terms-and-conditions",
  },
];

const CATEGORY_CARDS = [
  {
    title: "GLP-1 & Metabolic",
    eyebrow: "INCRETIN & METABOLIC RESEARCH",
    slug: "glp-1-metabolic-research-compounds",
    image: "/assets/categories/glp1-metabolic.png",
    description:
      "GLP-1, GIP, and multi-receptor incretin analogs engineered for metabolic pathway modeling, energy expenditure, and receptor kinetics studies.",
    dots: 5,
  },
  {
    title: "Healing & Recovery",
    eyebrow: "TISSUE & REPAIR SIGNALING",
    slug: "healing-recovery-research-compounds",
    image: "/assets/categories/healing-recovery.png",
    description:
      "Peptide sequences formulated for angiogenesis modeling, tendon and cellular repair signaling, and controlled tissue recovery investigations.",
    dots: 5,
  },
  {
    title: "GH Secretagogues",
    eyebrow: "PULSATILE AXIS & MODULATORS",
    slug: "growth-hormone-secretagogue-research-compounds",
    image: "/assets/axiom-category-growth-v2.jpg",
    description:
      "Selective receptor modulators and secretagogue analogs designed for precision GPCR binding affinity and downstream signal transduction assays.",
    dots: 5,
  },
  {
    title: "Longevity & Anti-Aging",
    eyebrow: "CELLULAR & MITOCHONDRIAL",
    slug: "longevity-anti-aging-research-compounds",
    image: "/assets/certificates/step-03-mass-spec.jpg",
    description:
      "Epigenetic bioregulators, telomerase-pathway peptides, and mitochondrial cofactors synthesized for cellular senescence and longevity research.",
    dots: 5,
  },
  {
    title: "Cognitive & Nootropic",
    eyebrow: "NEUROPEPTIDE RESEARCH",
    slug: "cognitive-nootropic-research-compounds",
    image: "/assets/categories/cognitive-nootropic.png",
    description:
      "Neuropeptide analogs engineered for BDNF pathway investigations, synaptic plasticity modeling, and blood-brain barrier transport assays.",
    dots: 5,
  },
  {
    title: "Cosmetic & Skin",
    eyebrow: "DERMAL & COLLAGEN",
    slug: "cosmetic-skin-research-compounds",
    image: "/assets/categories/cosmetic-skin.png",
    description:
      "Copper tripeptides and structural matrix peptides formulated for dermal fibroblast proliferation and extracellular collagen synthesis studies.",
    dots: 5,
  },
  {
    title: "Sexual & Hormonal",
    eyebrow: "ENDOCRINE SIGNALING",
    slug: "sexual-hormonal-research-compounds",
    image: "/assets/categories/sexual-hormonal.png",
    description:
      "Melanocortin and kisspeptin-pathway peptides prepared for endocrine receptor binding, gonadotropin signaling, and hypothalamic assays.",
    dots: 5,
  },
  {
    title: "Lab Supplies",
    eyebrow: "RECONSTITUTION & PREP",
    slug: "reconstitution-lab-supplies",
    image: "/assets/certificates/step-04-certificate-published.jpg",
    description:
      "Sterile bacteriostatic diluents, Type-1 borosilicate vials, and analytical preparation supplies for accurate benchtop reconstitution.",
    dots: 5,
  },
];

const COMMITMENT_ITEMS = [
  {
    number: "01",
    title: "RESEARCH FIRST",
    description:
      "Everything we release is designed specifically for controlled laboratory and in-vitro research. Each compound is accompanied by technical documentation so investigators can focus on protocol design instead of sourcing.",
  },
  {
    number: "02",
    title: "ANALYTICAL QUALITY",
    description:
      "Every batch is supported by a Certificate of Analysis (COA) detailing purity, identity, and analytical method (HPLC and LC-MS). Internal specifications are set for research-grade performance and reviewed before release.",
  },
  {
    number: "03",
    title: "SYNTHESIS & PURIFICATION",
    description:
      "We engineer peptides that are rigorously tested and grounded — compounds shaped by advanced synthesis methods, precise molecular design, and the natural complexity of amino acid sequences.",
  },
  {
    number: "04",
    title: "TRANSPARENCY & DOCUMENTATION",
    description:
      "COA PDFs and product-level details are available for every research peptide, with lot records verifiable online. All materials are labeled for laboratory research use only with no therapeutic claims.",
  },
];

const HOME_FAQS = [
  {
    question: "What are your products intended for?",
    answer:
      "All products available through Axiom One Research are intended strictly for laboratory research and scientific investigation. They are not intended for human consumption, medical use, veterinary use, or therapeutic applications.",
  },
  {
    question: "Do you provide Certificates of Analysis (COAs)?",
    answer:
      "Yes. Every batch undergoes independent third-party HPLC and mass spectrometry testing. You can review and download lot-specific Certificates of Analysis directly from our COA verification portal.",
  },
  {
    question: "Can your products be used for human consumption?",
    answer:
      "No. All peptides and research supplies sold by Axiom One Research are strictly for in-vitro laboratory research only and are not approved by the FDA for diagnostic, therapeutic, or clinical use.",
  },
  {
    question: "Who can purchase from Axiom One Research?",
    answer:
      "Qualified researchers, laboratories, academic institutions, and research professionals aged 21 and older may purchase our compounds in accordance with our Terms and Conditions.",
  },
];

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "SHOP", href: "/shop" },
  { label: "CALCULATOR", href: "/peptide-calculator" },
  { label: "COA", href: "/certificates" },
  { label: "BLOG", href: "/blog" },
  { label: "ABOUT US", href: "/about-us" },
  { label: "CONTACT US", href: "/contact-us" },
];

const DECORATIVE_SHOWCASE_SLIDES = [
  {
    image: "/assets/axiom-showcase-helix.jpg",
    title: "Peptide Synthesis",
    subtitle: "Sterile Laboratory Grade",
  },
  {
    image: "/assets/axiom-showcase-hplc.jpg",
    title: "HPLC & LC-MS",
    subtitle: "≥99.0% Purity Verified",
  },
  {
    image: "/assets/axiom-showcase-coa.jpg",
    title: "Batch Traceability",
    subtitle: "Certificate of Analysis",
  },
  {
    image: "/assets/axiom-about-lab.jpg",
    title: "Axiom One Lab",
    subtitle: "Precision Formulation",
  },
];

function formatCompoundPrice(product: ShopMockProduct): string {
  if (product.variants && product.variants.length > 1) {
    const prices = product.variants.map((v) => v.salePrice ?? v.price).filter((n) => n > 0);
    if (prices.length > 0) {
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      if (min !== max) {
        return `$ ${min.toFixed(2)} – $ ${max.toFixed(2)}`;
      }
      return `$ ${min.toFixed(2)}`;
    }
  }
  return `$ ${product.price.toFixed(2)}`;
}

const FALLBACK_ARTICLES: BlogPostCardData[] = [
  {
    id: "spps-fmoc-synthesis",
    tag: "Synthesis Chemistry",
    date: "DECEMBER 2026",
    readTime: "5 min read",
    title: "Solid-Phase Peptide Synthesis (SPPS): Fmoc Chemistry & Resin Cleavage",
    excerpt:
      "How orthogonal Fmoc deprotection, carbodiimide coupling, and scavenger-tuned resin cleavage minimize deletion sequences.",
    image: "/assets/axiom-blog-spps.jpg",
    slug: "fmoc-solid-phase-peptide-synthesis-optimization",
  },
  {
    id: "endotoxin-lal-assay",
    tag: "Quality Assurance",
    date: "DECEMBER 2026",
    readTime: "4 min read",
    title: "Endotoxin Screening (LAL Assay) & Bioburden Controls in Research Peptides",
    excerpt:
      "Why kinetic chromogenic LAL testing and sterile 0.22 µm filtration protect sensitive in-vitro cell culture assays from pyrogenic artifacts.",
    image: "/assets/axiom-blog-endotoxin.jpg",
    slug: "endotoxin-lal-assay-bioburden-controls",
  },
  {
    id: "ghk-cu-ecm-signaling",
    tag: "Cellular Biology",
    date: "NOVEMBER 2026",
    readTime: "6 min read",
    title: "Copper-Binding Peptides (GHK-Cu) & Extracellular Matrix Signaling",
    excerpt:
      "Exploring glycyl-L-histidyl-L-lysine copper chelation geometry, fibroblast gene modulation, and collagen remodeling pathways in vitro.",
    image: "/assets/axiom-blog-copper-ecm.jpg",
    slug: "ghk-cu-copper-peptide-ecm-signaling",
  },
];

export default function HomeClient({ products, posts }: HomeClientProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScrollRaw } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  const heroScroll = useSpring(heroScrollRaw, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Scroll-driven watermark & copy reveal
  const watermarkScale = useTransform(heroScroll, [0, 1], [1.04, 1]);
  const watermarkY = useTransform(heroScroll, [0, 1], [-18, 12]);
  const copyY = useTransform(heroScroll, [0, 0.7], [20, 0]);
  const copyOpacity = useTransform(heroScroll, [0, 0.5], [0.88, 1]);
  const scrollHintOpacity = useTransform(heroScroll, [0, 0.22], [1, 0]);

const HERO_SLIDES = [
  {
    id: "retatrutide",
    image: "/assets/axiom-hero-retatrutide-navy.jpg",
    alt: "Axiom One Research Retatrutide 10 MG — Premium Peptides & Verified Purity",
    eyebrow: "RESEARCH GRADE · BATCH VERIFIED",
    titleLine1: "Premium Peptides.",
    titleLine2: "Verified Purity.",
    description:
      "Research-grade peptides engineered for consistency, purity, and traceability.",
    primaryLabel: "Explore Peptides",
    primaryHref: "/shop",
    secondaryLabel: "View COA Portal",
    secondaryHref: "/certificates",
    mobileObjectPos: "object-[70%_78%]",
  },
  {
    id: "molecular-rigor",
    image: "/assets/axiom-hero-ghk-cu-themed.png",
    alt: "Axiom One Research GHK-Cu 20 MG Vial Array",
    eyebrow: "INDEPENDENT HPLC · MASS SPECTROMETRY",
    titleLine1: "Analytical Rigor.",
    titleLine2: "Lot-Matched COAs.",
    description:
      "Every lyophilized batch is third-party screened to ≥99.0% chemical purity with downloadable spectral reports.",
    primaryLabel: "Browse Catalog",
    primaryHref: "/shop",
    secondaryLabel: "Verify Batch COA",
    secondaryHref: "/certificates",
    mobileObjectPos: "object-[75%_center]",
  },
  {
    id: "glow-collection",
    image: "/assets/axiom-hero-glow-themed.png",
    alt: "Axiom One Research GLOW 20 MG Vial Collection",
    eyebrow: "LYOPHILIZED BLENDS · COLD-CHAIN SEALED",
    titleLine1: "Precision Peptides.",
    titleLine2: "Built for Discovery.",
    description:
      "Vacuum-sealed, temperature-monitored research formulations engineered for reproducible laboratory outcomes.",
    primaryLabel: "Explore Catalog",
    primaryHref: "/shop",
    secondaryLabel: "Quality Standards",
    secondaryHref: "/certificates",
    mobileObjectPos: "object-[75%_center]",
  },
] as const;

  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeCommitmentIndex, setActiveCommitmentIndex] = useState<number>(2);
  const [activeShowcaseIndex, setActiveShowcaseIndex] = useState<number>(0);
  const [activeSpecIndex, setActiveSpecIndex] = useState<number>(0);
  const [addedCompoundId, setAddedCompoundId] = useState<string | null>(null);
  const [selectedFeatureDosage, setSelectedFeatureDosage] = useState<"5 mg" | "10 mg" | "30 mg">("10 mg");
  const [featureAdded, setFeatureAdded] = useState(false);
  const [activeWhyStep, setActiveWhyStep] = useState<number>(0);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number>(0);
  const categorySectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: categoryScrollProgress } = useScroll({
    target: categorySectionRef,
    offset: ["start start", "end end"],
  });

  const smoothCategoryProgress = useSpring(categoryScrollProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const categoryTrackX = useTransform(
    smoothCategoryProgress,
    [0, 1],
    [0, -(CATEGORY_CARDS.length - 1) * 274]
  );

  useMotionValueEvent(categoryScrollProgress, "change", (latest) => {
    const total = CATEGORY_CARDS.length;
    const idx = Math.min(total - 1, Math.max(0, Math.round(latest * (total - 1))));
    setActiveCategoryIndex(idx);
  });

  const scrollToCategory = (idx: number) => {
    setActiveCategoryIndex(idx);
    const el = categorySectionRef.current;
    if (!el || typeof window === "undefined") return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetFraction = CATEGORY_CARDS.length > 1 ? idx / (CATEGORY_CARDS.length - 1) : 0;
    window.scrollTo({
      top: sectionTop + targetFraction * scrollableDistance,
      behavior: "smooth",
    });
  };

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    topic: "",
  });
  const [contactState, contactFormAction, contactPending] = useActionState(
    submitContactMessage,
    contactInitialState
  );
  const [contactDismissed, setContactDismissed] = useState(false);
  const contactSubmitted = contactState.success && !contactDismissed;

  useEffect(() => {
    if (contactState.success) {
      setContactForm({ name: "", email: "", phone: "", location: "", topic: "" });
      setContactDismissed(false);
    }
  }, [contactState]);

  // The server action only has name/email/subject/message fields, so phone and
  // location are folded into the message body rather than dropped.
  const contactCombinedMessage = [
    contactForm.phone ? `Phone: ${contactForm.phone}` : "",
    contactForm.location ? `Location: ${contactForm.location}` : "",
    "Please contact me regarding the above inquiry.",
  ]
    .filter(Boolean)
    .join("\n");
  const [militaryForm, setMilitaryForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    affiliation: "",
    fileName: "",
  });
  const [militaryState, militaryFormAction, militaryPending] = useActionState(
    submitMilitaryDiscountRequest,
    militaryInitialState
  );
  const [militaryDismissed, setMilitaryDismissed] = useState(false);
  const militarySubmitted = militaryState.success && !militaryDismissed;

  useEffect(() => {
    if (militaryState.success) {
      setMilitaryForm({ fullName: "", email: "", phone: "", affiliation: "", fileName: "" });
      setMilitaryDismissed(false);
    }
  }, [militaryState]);

  const blogArticles = React.useMemo(() => {
    const newBanners = [
      "/assets/axiom-blog-spps.jpg",
      "/assets/axiom-blog-endotoxin.jpg",
      "/assets/axiom-blog-copper-ecm.jpg",
    ];
    if (posts && posts.length > 0) {
      return posts.slice(0, 3).map((post, idx) => ({
        ...post,
        image: newBanners[idx % newBanners.length],
      }));
    }
    return FALLBACK_ARTICLES;
  }, [posts]);

  const openCart = useCartStore((state) => state.openCart);
  const addItem = useCartStore((state) => state.addItem);
  const cartCount = useCartItemCount();

  // Merge live/DB products with fallback compounds so the 4x2 grid always shows 8 crisp items,
  // with our Axiom One Retatrutide 10 MG vial prominently featured.
  const compoundCards: CompoundCardItem[] = React.useMemo(() => {
    if (!products || products.length === 0) {
      return FALLBACK_COMPOUNDS;
    }

    const inferCat = (name: string, cat?: string): "Metabolic" | "Recovery" | "Longevity" => {
      const text = `${name} ${cat ?? ""}`.toLowerCase();
      if (text.includes("retatrutide") || text.includes("tirzepatide") || text.includes("semaglutide") || text.includes("glp")) {
        return "Metabolic";
      }
      if (text.includes("epithalon") || text.includes("ghk") || text.includes("nad") || text.includes("longevity")) {
        return "Longevity";
      }
      return "Recovery";
    };

    const mapped: CompoundCardItem[] = products.slice(0, 8).map((p) => ({
      id: p.id,
      name: p.name,
      priceLabel: formatCompoundPrice(p),
      price: p.price || 59,
      category: inferCat(p.name, p.category),
      dosage: p.dosageOptions?.[0] || "10 mg",
      image: p.image || "/assets/axiom-retatrutide-vial.png",
      slug: p.slug,
      product: p,
    }));

    // Ensure Retatrutide is first if not already in the returned slice
    const hasRetatrutide = mapped.some((item) => item.slug.toLowerCase().includes("retatrutide"));
    if (!hasRetatrutide) {
      mapped.unshift(FALLBACK_COMPOUNDS[0]);
    }

    for (const fallback of FALLBACK_COMPOUNDS) {
      if (mapped.length >= 8) break;
      if (!mapped.some((m) => m.slug === fallback.slug)) {
        mapped.push(fallback);
      }
    }

    return mapped.slice(0, 8);
  }, [products]);

  const handleQuickAddCompound = (e: React.MouseEvent, item: CompoundCardItem) => {
    e.preventDefault();
    e.stopPropagation();
    // The cart merges lines by productId + variantSku, and checkout's re-verification step
    // looks the SKU up on the product in the database — so it must be the real variant SKU
    // (e.g. "BAC-WATER-3ML"), never a guessed `${slug}-${dosage}` string. When this card came
    // from a live product, resolve the real SKU the same way the shop page does.
    const displayDetails = item.product ? getProductDisplayDetails(item.product, item.dosage) : null;
    const variantSku =
      displayDetails?.variantSku ?? `${item.slug}-${item.dosage.replace(/\s+/g, "").toLowerCase()}`;
    addItem(
      {
        id: item.id,
        name: item.name,
        imageUrl: item.image,
        slug: item.slug,
      },
      variantSku,
      1,
      item.price,
      item.dosage
    );
    setAddedCompoundId(item.id);
    setTimeout(() => setAddedCompoundId(null), 1500);
  };

  const FEATURE_DOSAGE_PRICES: Record<"5 mg" | "10 mg" | "30 mg", number> = {
    "5 mg": 59,
    "10 mg": 89,
    "30 mg": 149,
  };

  const handleFeatureAddToCart = () => {
    const price = FEATURE_DOSAGE_PRICES[selectedFeatureDosage];
    addItem(
      {
        id: "retatrutide",
        name: `Retatrutide (${selectedFeatureDosage.toUpperCase()})`,
        imageUrl: "/assets/axiom-retatrutide-vial.png",
        slug: "retatrutide",
      },
      `retatrutide-${selectedFeatureDosage.replace(/\s+/g, "").toLowerCase()}`,
      1,
      price,
      selectedFeatureDosage
    );
    setFeatureAdded(true);
    setTimeout(() => setFeatureAdded(false), 1600);
  };

  return (
    <div className="min-h-screen bg-[#060B18] text-white font-caviar selection:bg-[#2563EB]/45 selection:text-white">
      {/* 1. Top Royal Cobalt Announcement Bar */}
      <div className="w-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1D4ED8] text-white py-2 px-4 text-center border-b border-blue-400/20">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span>Research Use Only &middot; Every Batch Lab Tested &middot; COA Portal &rsaquo;</span>
        </div>
      </div>

      {/* 2. Sticky Midnight Obsidian-Navy Header */}
      <header className="sticky top-0 z-50 w-full bg-[#060B18]/95 backdrop-blur-md border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
        <div className="max-w-7xl mx-auto h-16 sm:h-[72px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link href="/" className="shrink-0" aria-label="Axiom One Research — Home">
            <AxiomLogo variant="light" />
          </Link>

          {/* Desktop Center Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[14.5px] font-semibold tracking-[0.08em] text-slate-200 hover:text-[#60A5FA] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/account"
              aria-label="Account"
              className="p-1.5 text-slate-200 hover:text-[#60A5FA] transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search compounds"
              className="p-1.5 text-slate-200 hover:text-[#60A5FA] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={openCart}
              aria-label="Open shopping cart"
              className="relative p-1.5 text-slate-200 hover:text-[#60A5FA] transition-colors"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#2563EB] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-1.5 text-slate-200 hover:text-[#60A5FA] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0A1120] px-4 py-4 space-y-2">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 px-2 text-xs font-semibold tracking-[0.1em] text-slate-200 hover:text-[#60A5FA] hover:bg-white/5 rounded"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* 3. Hero Section (Scroll-Driven Midnight Obsidian-Navy) */}
        <section
          ref={heroRef}
          className="relative bg-[#060B18] border-b border-blue-500/50 shadow-[0_4px_24px_rgba(37,99,235,0.28)] h-[140vh] lg:h-[155vh]"
        >
          <div className="sticky top-[88px] sm:top-[96px] lg:top-[104px] h-[calc(100vh-88px)] sm:h-[calc(100vh-96px)] lg:h-[calc(100vh-104px)] min-h-[500px] overflow-hidden flex items-center bg-[#060B18]">
            {/* Full-Bleed Hero Image Slider with Scroll Zoom-Out */}
            <motion.div
              style={{ scale: watermarkScale }}
              className="absolute inset-0 z-0 will-change-transform"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeHeroSlide;
                return (
                  <motion.div
                    key={slide.id}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: isActive ? 1 : 1.02,
                    }}
                    transition={{
                      opacity: { duration: 1.2, ease: [0.22, 1, 0.36, 1] },
                      scale: { duration: 1.5, ease: [0.22, 1, 0.36, 1] },
                    }}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 will-change-[opacity,transform] ${
                      isActive ? "" : "pointer-events-none"
                    }`}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      priority
                      loading="eager"
                      sizes="100vw"
                      className={`object-cover ${slide.mobileObjectPos} lg:object-contain lg:object-right lg:[mask-image:linear-gradient(to_right,transparent_28%,#000_50%)] lg:[-webkit-mask-image:linear-gradient(to_right,transparent_28%,#000_50%)]`}
                    />
                  </motion.div>
                );
              })}
              {/* Seamless Scrim Blending Into Midnight Obsidian-Navy */}
              <div className="absolute inset-0 z-[2] pointer-events-none bg-gradient-to-t from-[#060B18]/85 via-[#060B18]/45 to-[#060B18]/25 lg:bg-gradient-to-r lg:from-[#060B18] lg:via-[#060B18]/35 lg:to-transparent" />
            </motion.div>

            {/* Giant Subtle Background Brand Watermark */}
            <motion.div
              aria-hidden="true"
              style={{ y: watermarkY }}
              className="pointer-events-none select-none absolute inset-x-0 top-4 sm:top-6 lg:top-8 flex justify-center overflow-hidden z-[1]"
            >
              <span className="font-michroma uppercase whitespace-nowrap text-[12.5vw] sm:text-[12vw] lg:text-[135px] xl:text-[165px] leading-none tracking-[0.04em] text-white/[0.06]">
                AXIOMONE
              </span>
            </motion.div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-12 pb-16 sm:pb-20 lg:pb-12 grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Editorial Copy */}
              <motion.div
                style={{ y: copyY, opacity: copyOpacity }}
                className="lg:col-span-6 space-y-5"
              >
                <div className="grid grid-cols-1 grid-rows-1">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeHeroSlide;
                    return (
                      <motion.div
                        key={slide.id}
                        initial={false}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          y: isActive ? 0 : 8,
                        }}
                        transition={{
                          opacity: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                          y: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                        }}
                        aria-hidden={!isActive}
                        className={`col-start-1 row-start-1 space-y-5 will-change-[opacity,transform] ${
                          isActive ? "z-[1]" : "z-0 pointer-events-none select-none"
                        }`}
                      >
                        <div className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 backdrop-blur-sm">
                          <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#93C5FD]">
                            {slide.eyebrow}
                          </span>
                        </div>

                        <h1 className="font-butler text-4xl sm:text-5xl lg:text-[62px] font-normal tracking-[-0.015em] leading-[1.06] text-white drop-shadow-sm">
                          <span className="block">{slide.titleLine1}</span>
                          <span className="block">{slide.titleLine2}</span>
                        </h1>

                        <div className="w-8 h-[2px] bg-[#2563EB]" />

                        <p className="text-sm sm:text-base text-slate-200/90 max-w-md leading-relaxed">
                          {slide.description}
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-3.5">
                          <Link
                            href={slide.primaryHref}
                            tabIndex={isActive ? 0 : -1}
                            className="inline-flex items-center justify-center rounded-[3px] bg-gradient-to-r from-white via-slate-100 to-blue-100 hover:to-white text-[#060B18] text-xs font-bold tracking-[0.12em] uppercase px-7 py-3.5 shadow-[0_8px_24px_rgba(37,99,235,0.28)] transition-all"
                          >
                            {slide.primaryLabel}
                          </Link>
                          <Link
                            href={slide.secondaryHref}
                            tabIndex={isActive ? 0 : -1}
                            className="inline-flex items-center justify-center rounded-[3px] border border-white/25 bg-[#0B1222]/75 hover:border-blue-400/60 hover:bg-[#0F1B33] text-white text-xs font-bold tracking-[0.12em] uppercase px-6 py-3.5 backdrop-blur-sm transition-colors"
                          >
                            {slide.secondaryLabel}
                          </Link>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom 3 Trust Pills + Slider Dots */}
                <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {["LAB TESTED", "COA PER BATCH", "RESEARCH USE ONLY"].map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-sm px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-200"
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-white via-blue-300 to-blue-600 shadow-[0_0_8px_rgba(96,165,250,0.7)]" />
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Hero Slider Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveHeroSlide((prev) =>
                          prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous hero slide"
                      className="w-7 h-7 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setActiveHeroSlide(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          activeHeroSlide === idx
                            ? "w-6 bg-blue-400"
                            : "w-2 bg-white/30 hover:bg-white/60"
                        }`}
                      />
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setActiveHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                      }
                      aria-label="Next hero slide"
                      className="w-7 h-7 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Subtle Scroll-to-Reveal Indicator (Desktop) */}
            <motion.div
              style={{ opacity: scrollHintOpacity }}
              aria-hidden="true"
              className="hidden lg:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none z-10"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-300/75">
                Scroll to Reveal
              </span>
              <span className="w-[1px] h-6 bg-gradient-to-b from-blue-400/70 to-transparent" />
            </motion.div>
          </div>
        </section>

        {/* 4. Technical Specifications Strip (Interactive) */}
        <section className="w-full bg-[#0A1120] border-y border-white/10">
          <div className="w-full flex flex-col lg:flex-row items-stretch">
            {/* Left Dark Angled Header Block */}
            <div className="relative bg-[#0B162C] text-white px-5 sm:px-8 py-2.5 lg:py-3 lg:w-[230px] lg:pr-10 shrink-0 flex flex-row lg:flex-col items-center lg:items-start justify-between lg:justify-center lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] leading-tight">
                TECHNICAL{" "}
                <br className="hidden lg:block" />
                SPECIFICATIONS
              </span>
              <div className="lg:mt-1.5 flex items-center gap-1">
                <span className="w-5 h-[2px] bg-white/80" />
                <span className="w-1 h-[2px] bg-white/40" />
                <span className="w-1 h-[2px] bg-white/40" />
              </div>
            </div>

            {/* Right 5-Column Interactive Spec Grid (Horizontal Slider on Mobile) */}
            <div className="flex-1 flex overflow-x-auto no-scrollbar snap-x snap-mandatory lg:grid lg:grid-cols-5 divide-x divide-white/10">
              {SPEC_PILLARS.map((spec, idx) => {
                const isSelected = activeSpecIndex === idx;
                return (
                  <button
                    key={spec.eyebrow}
                    type="button"
                    onClick={() => setActiveSpecIndex(idx)}
                    onMouseEnter={() => setActiveSpecIndex(idx)}
                    className={`shrink-0 w-[160px] sm:w-[185px] lg:w-auto snap-start px-4 sm:px-5 py-2.5 flex flex-col justify-center items-start lg:items-center lg:text-center transition-all cursor-pointer border-b-2 ${
                      isSelected
                        ? "bg-[#0F1B33] border-b-[#2563EB]"
                        : "bg-transparent border-b-transparent hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-slate-400 leading-none">
                      {spec.eyebrow}
                    </span>
                    <span className="mt-0.5 text-xs sm:text-sm font-bold text-white tracking-tight leading-tight">
                      {spec.value}
                    </span>
                    <span className="text-[10.5px] text-slate-400 leading-tight">
                      {spec.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Spec Detail Bar */}
          <div className="w-full bg-[#060B18] border-t border-white/10 px-4 sm:px-8 py-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 text-[11px]">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
              <span>
                <strong className="text-white">{SPEC_PILLARS[activeSpecIndex].value}:</strong>{" "}
                {SPEC_PILLARS[activeSpecIndex].detail}
              </span>
            </div>
            <Link
              href={SPEC_PILLARS[activeSpecIndex].ctaHref}
              className="inline-flex items-center gap-1 font-bold text-[11px] uppercase tracking-wider text-[#60A5FA] hover:text-white shrink-0 transition-colors"
            >
              <span>{SPEC_PILLARS[activeSpecIndex].ctaLabel}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </section>

        {/* 5. Popular Research Compounds (Interactive 4x2 Explorer) */}
        <section className="bg-[#060B18] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <ScrollRevealText
                as="h2"
                lines={["Popular Research Compounds"]}
                className="font-butler text-3xl sm:text-4xl lg:text-[40px] font-normal tracking-[-0.015em]"
              />
              <p className="mt-2 text-sm text-slate-400">
                Scientifically advanced. Purpose driven. Results focused.
              </p>
            </div>

            <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
              {compoundCards.map((item) => {
                const isAdded = addedCompoundId === item.id;
                return (
                  <div key={item.id} className="group flex flex-col items-center text-center">
                    <Link href={`/product/${item.slug}`} className="w-full block">
                      <div className="relative aspect-[4/4.6] w-full rounded-t-[999px] rounded-b-[4px] bg-white border border-white/15 overflow-hidden flex items-center justify-center p-2 sm:p-3 transition-all duration-300 group-hover:border-[#3B82F6] group-hover:shadow-[0_14px_34px_rgba(37,99,235,0.22)]">
                        <div className="w-full h-full flex items-center justify-center transition-transform duration-500 scale-[1.08] group-hover:scale-[1.13]">
                          <Image
                            src={item.image}
                            alt={item.name}
                            width={340}
                            height={380}
                            style={{
                              maskImage:
                                "radial-gradient(closest-side, #000 50%, transparent 92%)",
                              WebkitMaskImage:
                                "radial-gradient(closest-side, #000 50%, transparent 92%)",
                            }}
                            className="w-full h-full object-contain mix-blend-multiply"
                          />
                        </div>
                      </div>
                    </Link>

                    <div className="mt-3 sm:mt-4 flex flex-col items-center">
                      <Link href={`/product/${item.slug}`} className="block">
                        <h3 className="font-butler text-[16px] sm:text-[20px] font-normal text-white group-hover:text-[#60A5FA] transition-colors line-clamp-1">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-slate-400">
                          {item.category} · {item.dosage}
                        </p>
                        <p className="mt-1 sm:mt-1.5 text-sm sm:text-[15px] font-bold text-[#60A5FA]">
                          {item.priceLabel}
                        </p>
                      </Link>
                      <button
                        type="button"
                        onClick={(e) => handleQuickAddCompound(e, item)}
                        aria-label={`Quick add ${item.name} to cart`}
                        className={`mt-3 px-4 sm:px-5 py-2 rounded-md text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                          isAdded
                            ? "bg-emerald-600 border border-emerald-400/40 text-white shadow-[0_6px_18px_rgba(16,185,129,0.25)]"
                            : "bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] text-white border border-[#60A5FA]/40 shadow-[0_6px_18px_rgba(37,99,235,0.28),inset_0_1px_0_rgba(255,255,255,0.18)] hover:shadow-[0_8px_24px_rgba(37,99,235,0.45)]"
                        }`}
                      >
                        {isAdded ? "Added ✓" : "+ Add to Cart"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 sm:mt-12 flex justify-center">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-[0.16em] px-8 py-3.5 rounded-[4px] transition-colors shadow-[0_10px_28px_rgba(37,99,235,0.3)]"
              >
                <span>Shop All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. Muted Forest-Sage Stats Banner */}
        <section className="relative overflow-hidden bg-[#0B162C] text-white py-6 sm:py-10 lg:py-14">
          {/* Subtle decorative hexagon & DNA accents */}
          <div className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 opacity-15 hidden lg:block">
            <svg width="96" height="96" viewBox="0 0 100 100" fill="none">
              <path
                d="M50 5L89 27.5V72.5L50 95L11 72.5V27.5L50 5Z"
                stroke="#2563EB"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 opacity-15 hidden lg:block">
            <svg width="110" height="90" viewBox="0 0 120 90" fill="none">
              <path
                d="M10 20C35 5 55 75 80 60C105 45 110 20 115 15"
                stroke="#60A5FA"
                strokeWidth="2"
              />
              <path
                d="M10 65C35 80 55 10 80 25C105 40 110 65 115 70"
                stroke="#2563EB"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 lg:gap-8 items-center">
            <div className="lg:col-span-3">
              <ScrollRevealText
                as="h2"
                lines={["Backed by Science.", "Built on Trust."]}
                fromColor="rgba(255,255,255,0.22)"
                toColor="#FFFFFF"
                className="font-butler text-xl sm:text-2xl lg:text-[28px] font-normal tracking-[-0.01em] leading-tight"
              />
            </div>

            <div className="lg:col-span-4">
              <p className="text-[11.5px] sm:text-xs lg:text-sm text-white/85 leading-relaxed">
                At Axiom One, we combine advanced peptide science with uncompromising quality control
                to deliver confidence in every vial.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-3 sm:gap-6 border-t lg:border-t-0 lg:border-l border-white/20 pt-3.5 lg:pt-0 lg:pl-8">
              <div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">100+</div>
                <div className="text-[9px] sm:text-[10px] lg:text-[11px] font-semibold uppercase tracking-wider text-white/85 mt-0.5 sm:mt-1">
                  PEPTIDES RESEARCHED
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">5000+</div>
                <div className="text-[9px] sm:text-[10px] lg:text-[11px] font-semibold uppercase tracking-wider text-white/85 mt-0.5 sm:mt-1">
                  BATCHES TESTED
                </div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white">99%</div>
                <div className="text-[9px] sm:text-[10px] lg:text-[11px] font-semibold uppercase tracking-wider text-white/85 mt-0.5 sm:mt-1">
                  AVERAGE PURITY
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Research Categories (Scroll-Driven Horizontal Showcase on Mobile & Desktop) */}
        <section
          ref={categorySectionRef}
          className="relative bg-[#060B18] text-white h-[280vh] lg:h-[400vh]"
        >
          <div className="sticky top-[88px] sm:top-[96px] lg:top-[72px] h-[calc(100vh-88px)] sm:h-[calc(100vh-96px)] lg:h-[calc(100vh-72px)] min-h-[560px] overflow-hidden flex items-center">
            {/* Smooth Crossfading Dynamic Background Image (no blur, no extra darkening) */}
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={CATEGORY_CARDS[activeCategoryIndex].image}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none will-change-[opacity]"
              >
                <Image
                  src={CATEGORY_CARDS[activeCategoryIndex].image}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>

            {/* Atmospheric Scrim Overlays */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#060B18]/92 via-[#060B18]/70 to-[#060B18]/40 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#060B18]/85 via-transparent to-[#060B18]/50 pointer-events-none"
            />

            {/* Main Content Container */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
              {/* Left Column: Vertical Progress Rail + Active Category Info */}
              <div className="lg:col-span-5 flex items-start gap-5 sm:gap-7">
                {/* Vertical Progress Rail */}
                <div className="hidden sm:flex flex-col items-center gap-2 pt-1 shrink-0">
                  {CATEGORY_CARDS.map((cat, idx) => {
                    const isActive = activeCategoryIndex === idx;
                    return (
                      <React.Fragment key={cat.slug}>
                        <button
                          type="button"
                          onClick={() => scrollToCategory(idx)}
                          aria-label={`View ${cat.title}`}
                          className={`flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${
                            isActive
                              ? "w-7 h-7 bg-white/95 text-[#060B18] text-[11px] font-bold shadow-md scale-110"
                              : "w-2 h-2 bg-white/40 hover:bg-white/80"
                          }`}
                        >
                          {isActive ? idx + 1 : null}
                        </button>
                        {idx < CATEGORY_CARDS.length - 1 && (
                          <div className="w-[1px] h-3.5 bg-white/25" />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>

                {/* Active Category Copy */}
                <div className="space-y-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#60A5FA]">
                    {CATEGORY_CARDS[activeCategoryIndex].eyebrow}
                  </p>
                  <h2 className="font-butler text-4xl sm:text-5xl lg:text-[54px] font-normal text-white leading-[1.06] tracking-tight">
                    {CATEGORY_CARDS[activeCategoryIndex].title}
                  </h2>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-md">
                    {CATEGORY_CARDS[activeCategoryIndex].description}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href={
                        CATEGORY_CARDS[activeCategoryIndex].slug === "all"
                          ? "/shop"
                          : `/shop?category=${CATEGORY_CARDS[activeCategoryIndex].slug}`
                      }
                      className="inline-flex items-center gap-4 px-6 py-3 rounded-[4px] border border-white/40 bg-white/10 backdrop-blur-md hover:bg-white hover:text-[#060B18] text-white text-xs font-bold uppercase tracking-[0.14em] transition-all"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {/* Manual Prev / Next for quick clicking */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          scrollToCategory(
                            activeCategoryIndex === 0
                              ? CATEGORY_CARDS.length - 1
                              : activeCategoryIndex - 1
                          )
                        }
                        aria-label="Previous category"
                        className="w-10 h-10 rounded-[4px] border border-white/25 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          scrollToCategory((activeCategoryIndex + 1) % CATEGORY_CARDS.length)
                        }
                        aria-label="Next category"
                        className="w-10 h-10 rounded-[4px] border border-white/25 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Continuous GPU-Accelerated Horizontal Card Track */}
              <div className="lg:col-span-7 overflow-hidden py-2 lg:py-4">
                <motion.div
                  style={{ x: categoryTrackX }}
                  className="flex items-end gap-6 will-change-transform"
                >
                  {CATEGORY_CARDS.map((cat, idx) => {
                    const isActive = activeCategoryIndex === idx;
                    return (
                      <div
                        key={cat.slug}
                        onClick={() => scrollToCategory(idx)}
                        className={`w-[220px] sm:w-[250px] shrink-0 origin-bottom transition-all duration-300 ease-out cursor-pointer ${
                          isActive
                            ? "opacity-100 scale-100"
                            : "opacity-60 hover:opacity-90 scale-[0.88]"
                        }`}
                      >
                        {/* Title + 5-dot indicator above card */}
                        <div className="mb-2.5">
                          <span className="block text-xs sm:text-sm font-semibold text-white truncate">
                            {cat.title}
                          </span>
                          <div className="mt-1 flex items-center gap-1">
                            {Array.from({ length: cat.dots }).map((_, d) => (
                              <span
                                key={d}
                                className={`w-1.5 h-1.5 rounded-full ${
                                  isActive ? "bg-white" : "bg-white/45"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        {/* Portrait Card */}
                        <div
                          className={`relative aspect-[3/4] w-full rounded-xl overflow-hidden border shadow-2xl bg-[#0A0E17] transition-all ${
                            isActive
                              ? "border-white/45 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
                              : "border-white/15"
                          }`}
                        >
                          <Image
                            src={cat.image}
                            alt={cat.title}
                            fill
                            sizes="(max-width: 768px) 240px, 270px"
                            className="object-cover object-center transition-transform duration-700 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                          {/* Top-Right Badge */}
                          <Link
                            href={
                              cat.slug === "all" ? "/shop" : `/shop?category=${cat.slug}`
                            }
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Open ${cat.title}`}
                            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white hover:text-[#060B18] flex items-center justify-center transition-colors"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>

                          <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-between text-white">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                              0{idx + 1}
                            </span>
                            <span className="text-[11px] font-semibold text-white/80">
                              View Compounds →
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </div>

            {/* Bottom-Right Numeric Progress Counter (01 —— 04) */}
            <div className="hidden sm:flex items-center gap-3 absolute bottom-6 right-8 z-20 text-xs font-bold tracking-[0.2em] text-white/85">
              <span>0{activeCategoryIndex + 1}</span>
              <span className="w-10 h-[1px] bg-white/45" />
              <span className="text-white/50">0{CATEGORY_CARDS.length}</span>
            </div>
          </div>
        </section>

        {/* 8. Ice-Slate Ticker Strip */}
        <div className="w-full bg-[#EEF3F9] text-[#07142B] py-3.5 overflow-hidden border-y border-slate-300/70">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-10 text-[11px] sm:text-xs font-semibold tracking-[0.16em] uppercase">
            {[0, 1].map((loop) => (
              <div key={loop} className="flex items-center gap-10 pr-10">
                <span><span className="text-[#2563EB] mr-2">•</span>RESEARCH-GRADE COMPOUNDS</span>
                <span><span className="text-[#2563EB] mr-2">•</span>HIGH-PURITY PEPTIDES</span>
                <span><span className="text-[#2563EB] mr-2">•</span>FAST AND RELIABLE SHIPPING</span>
                <span><span className="text-[#2563EB] mr-2">•</span>THIRD-PARTY TESTED</span>
              </div>
            ))}
          </div>
        </div>

        {/* 8b. Product Feature Section */}
        <section className="bg-[#060B18] pt-10 sm:pt-16 lg:pt-20 pb-6 sm:pb-8 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              PRODUCT FEATURE
            </p>

            {/* Top Feature Row */}
            <div className="mt-4 sm:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
              {/* Left Vial Card */}
              <div className="lg:col-span-3">
                <div className="relative h-[180px] sm:h-auto sm:aspect-[4/3] w-full rounded-xl bg-[#0A1120] border border-white/10 overflow-hidden">
                  <Image
                    src="/assets/axiom-retatrutide-sunlit-desk-v2.jpg"
                    alt="Axiom One Retatrutide Vial on Sunlit Desk"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Middle Interactive Editorial & Dosage Selector */}
              <div className="lg:col-span-7 space-y-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  VERIFIED PURITY &amp; BATCH CONSISTENCY
                </p>
                <ScrollRevealText
                  as="h2"
                  lines={[
                    "Experience analytical precision with our lyophilized, research-grade peptide",
                    "formulations. Every batch is independently verified for ≥99% purity.",
                  ]}
                  stagger={0.02}
                  amount={0.35}
                  className="font-butler text-lg sm:text-2xl lg:text-[28px] font-normal leading-[1.3] sm:leading-[1.32] tracking-[-0.01em]"
                />
              </div>

              {/* Right Read More Circular CTA */}
              <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-start lg:justify-center gap-2">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  READ MORE
                </span>
                <Link
                  href="/certificates"
                  aria-label="Read more about product testing"
                  className="w-11 h-11 rounded-full border border-white/15 hover:border-[#0B162C] hover:bg-[#0B162C] hover:text-white text-white flex items-center justify-center transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Bottom 4 Feature Cards (2x2 on Mobile, 4-Col on Desktop) */}
            <div className="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {/* Card 1: Dark Obsidian Lab Tested Card */}
              <Link
                href="/certificates"
                className="group relative h-[96px] sm:h-[126px] rounded-xl bg-[#0A1120] hover:bg-[#0F1B33] border border-white/10 p-3.5 sm:p-5 flex items-end justify-between overflow-hidden transition-colors"
              >
                <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-slate-400/60 text-slate-200 flex items-center justify-center group-hover:bg-white group-hover:border-white group-hover:text-[#060B18] transition-colors z-10">
                  <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white leading-snug max-w-[95px] sm:max-w-[110px] z-10">
                  100% Lab Tested
                </span>
                <div className="relative w-12 h-14 sm:w-16 sm:h-20 shrink-0 -mb-2 mr-7 sm:mr-9 rounded-md bg-white p-1">
                  <Image
                    src="/assets/axiom-retatrutide-vial.png"
                    alt="Lab Tested Vial"
                    width={96}
                    height={110}
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>

              {/* Card 2: Deep Midnight Slate Card */}
              <Link
                href="/shop"
                className="group relative h-[96px] sm:h-[126px] rounded-xl bg-gradient-to-br from-[#13223F] to-[#0B1528] hover:from-[#1A2E54] hover:to-[#101E38] border border-blue-400/25 p-3.5 sm:p-5 flex items-end justify-between text-white overflow-hidden shadow-sm transition-all"
              >
                <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-white/35 text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#060B18] transition-colors">
                  <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </span>
                <span className="text-xs sm:text-sm font-medium leading-snug max-w-[120px] sm:max-w-[140px]">
                  Research Peptides
                </span>
              </Link>

              {/* Card 3: Brushed Ice-Silver Metallic Card */}
              <Link
                href="/certificates"
                className="group relative h-[96px] sm:h-[126px] rounded-xl bg-gradient-to-br from-[#E2E8F0] via-[#F8FAFC] to-[#CBD5E1] hover:from-white hover:to-[#E2E8F0] border border-white/40 p-3.5 sm:p-5 flex items-end justify-between text-[#060B18] overflow-hidden shadow-sm transition-all"
              >
                <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-[#060B18]/30 text-[#060B18] flex items-center justify-center group-hover:bg-[#060B18] group-hover:text-white transition-colors">
                  <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </span>
                <span className="text-xs sm:text-sm font-semibold leading-snug max-w-[120px] sm:max-w-[140px]">
                  HPLC &amp; MS Verified
                </span>
              </Link>

              {/* Card 4: Deep Obsidian Gradient Card */}
              <Link
                href="/shop"
                className="group relative h-[96px] sm:h-[126px] rounded-xl bg-gradient-to-br from-[#0F172A] to-[#060B18] hover:from-[#162238] hover:to-[#0A1120] border border-white/15 p-3.5 sm:p-5 flex items-end justify-between text-white overflow-hidden shadow-sm transition-all"
              >
                <span className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-white/35 text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#060B18] transition-colors">
                  <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </span>
                <span className="text-xs sm:text-sm font-medium leading-snug max-w-[120px] sm:max-w-[140px]">
                  Lyophilized Vials
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* 9. About Us Section */}
        <section className="bg-[#060B18] py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block bg-[#0B162C] text-white text-[10px] font-bold uppercase tracking-[0.16em] px-3 py-1 rounded-[3px]">
                ABOUT US
              </span>
              <ScrollRevealText
                as="h2"
                lines={["The Future of Research Starts Here."]}
                className="font-butler text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.015em] leading-[1.12]"
              />
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                Axiom One Research is a laboratory supply brand focused on providing high-purity
                peptides and advanced compounds for scientific research applications. Our mission is
                to support discovery by delivering consistent, analytically verified materials that
                investigators can rely on.
              </p>
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                We operate with a strong emphasis on quality control, transparency, and product
                integrity across every stage of synthesis, testing, and fulfillment.
              </p>

              <ul className="space-y-3 pt-1">
                <li className="flex items-center gap-3 text-sm font-semibold text-white">
                  <FlaskConical className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Third-Party Tested for Quality Assurance</span>
                </li>
                <li className="flex items-center gap-3 text-sm font-semibold text-white">
                  <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>HPLC Verified Purity &amp; Consistency</span>
                </li>
                <li className="flex items-center gap-3 text-sm font-semibold text-white">
                  <Microscope className="w-4 h-4 text-[#2563EB] shrink-0" />
                  <span>Trusted Research-Grade Peptide Solutions</span>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  href="/about-us"
                  className="inline-flex items-center justify-center bg-[#0B162C] hover:bg-[#1E3A8A] text-white text-xs font-bold tracking-[0.1em] px-6 py-3 rounded-[4px] transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#0A1120] border border-white/10 shadow-sm">
                <Image
                  src="/assets/axiom-about-lab.jpg"
                  alt="Axiom One Research laboratory peptide vials"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 9a. Verification Ticker Strip */}
        <div className="w-full bg-[#EEF3F9] text-[#07142B] py-4 overflow-hidden border-y border-slate-300/70">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-12 text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase">
            {[0, 1].map((loop) => (
              <div key={loop} className="flex items-center gap-12 pr-12">
                {[
                  "99%+ PURITY TARGET",
                  "COA CERTIFICATE ONLINE",
                  "BATCH VERIFIED",
                  "3RD PARTY INDEPENDENT VERIFICATION",
                  "TRACKED DISCREET SHIPPING",
                ].map((label) => (
                  <span key={label} className="inline-flex items-center gap-2.5">
                    <span className="w-3.5 h-3.5 rounded-full border border-[#2563EB] flex items-center justify-center shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                    </span>
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 9b. Decorative Lab Showcase */}
        <section className="relative bg-gradient-to-br from-[#0A1120] via-white to-[#EDF2EE] py-12 sm:py-20 lg:py-32 overflow-hidden">
          {/* Soft ambient glow behind center card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <div className="w-[520px] h-[520px] rounded-full bg-[#2563EB]/10 blur-3xl" />
          </div>

          {/* SVG clip-path for the tilted stepped/notched card silhouette */}
          <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
            <defs>
              <clipPath id="axiomNotchedCard" clipPathUnits="objectBoundingBox">
                <path d="M 0.09,0 L 0.49,0 Q 0.57,0 0.57,0.06 L 0.57,0.10 Q 0.57,0.16 0.65,0.16 L 0.91,0.16 Q 1,0.16 1,0.23 L 1,0.93 Q 1,1 0.91,1 L 0.09,1 Q 0,1 0,0.93 L 0,0.07 Q 0,0 0.09,0 Z" />
              </clipPath>
            </defs>
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            <div className="relative flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 lg:gap-0 lg:min-h-[600px]">
              {/* Left Flanking Typography */}
              <div className="lg:w-[33%] text-center lg:text-left lg:pl-4 lg:pr-8 z-10 select-none">
                <p className="text-3xl sm:text-5xl lg:text-[76px] xl:text-[86px] font-normal tracking-[-0.03em] leading-[1.02] lg:leading-[0.98] text-white">
                  Verified{" "}
                  <span className="lg:block font-semibold text-[#2F443A]">Peptide</span>{" "}
                  <span className="lg:block">Science</span>
                </p>
                <div className="w-10 sm:w-12 h-[3px] rounded-full bg-[#2563EB] mt-3 sm:mt-5 lg:mt-6 mx-auto lg:mx-0" />
              </div>

              {/* Center Tilted Notched Card */}
              <div className="relative z-20 flex flex-col items-center">
                <div className="relative w-[250px] sm:w-[360px] lg:w-[440px] h-[330px] sm:h-[470px] lg:h-[560px] -rotate-[5deg] lg:-rotate-[8deg] drop-shadow-[0_28px_55px_rgba(70,96,83,0.22)] transition-transform duration-500 hover:-rotate-[5deg]">
                  {/* Crisp White Outer Rim */}
                  <div
                    className="relative w-full h-full bg-white p-[5px]"
                    style={{ clipPath: "url(#axiomNotchedCard)" }}
                  >
                    <div
                      className="relative w-full h-full bg-[#283B40] overflow-hidden"
                      style={{ clipPath: "url(#axiomNotchedCard)" }}
                    >
                      <Image
                        src={DECORATIVE_SHOWCASE_SLIDES[activeShowcaseIndex].image}
                        alt={DECORATIVE_SHOWCASE_SLIDES[activeShowcaseIndex].title}
                        fill
                        sizes="(max-width: 640px) 320px, (max-width: 1024px) 390px, 440px"
                        className="object-cover transition-opacity duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-white/25 via-transparent to-transparent" />

                      {/* Bright Frosted Glass Label Pill with Vertical Accent Bar */}
                      <div className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 w-[86%] sm:w-[82%] rounded-xl bg-white/85 backdrop-blur-md border border-white/90 px-3.5 py-2.5 sm:px-4 sm:py-3 text-[#0B162C] shadow-lg flex items-center gap-2.5 sm:gap-3">
                        <span className="w-[3px] h-7 sm:h-8 rounded-full bg-[#2563EB] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-xs sm:text-[15px] font-bold tracking-tight leading-tight text-[#2F443A]">
                            {DECORATIVE_SHOWCASE_SLIDES[activeShowcaseIndex].title}
                          </p>
                          <p className="text-[10px] sm:text-xs text-slate-300 mt-0.5 truncate">
                            {DECORATIVE_SHOWCASE_SLIDES[activeShowcaseIndex].subtitle}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pagination Dots Below Card */}
                <div className="mt-7 flex items-center justify-center gap-2">
                  {DECORATIVE_SHOWCASE_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.title}
                      type="button"
                      aria-label={`View ${slide.title}`}
                      onClick={() => setActiveShowcaseIndex(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeShowcaseIndex === idx
                          ? "w-5 bg-[#0B162C]"
                          : "w-2 bg-stone-400/60 hover:bg-[#2563EB]"
                      }`}
                    />
                  ))}
                </div>

                {/* Flanking Circular Prev / Next Controls */}
                <div className="mt-5 lg:mt-0 lg:absolute lg:bottom-12 lg:inset-x-[-145px] flex items-center justify-center lg:justify-between gap-6 pointer-events-none">
                  <button
                    type="button"
                    aria-label="Previous research highlight"
                    onClick={() =>
                      setActiveShowcaseIndex((prev) =>
                        prev === 0 ? DECORATIVE_SHOWCASE_SLIDES.length - 1 : prev - 1
                      )
                    }
                    className="pointer-events-auto w-11 h-11 rounded-full border border-stone-400/70 bg-[#0A1120]/90 hover:bg-[#0B162C] hover:border-[#0B162C] hover:text-white text-[#0B162C] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next research highlight"
                    onClick={() =>
                      setActiveShowcaseIndex((prev) =>
                        prev === DECORATIVE_SHOWCASE_SLIDES.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="pointer-events-auto w-11 h-11 rounded-full border border-stone-400/70 bg-[#0A1120]/90 hover:bg-[#0B162C] hover:border-[#0B162C] hover:text-white text-[#0B162C] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Flanking Typography */}
              <div className="lg:w-[33%] text-center lg:text-left lg:pl-12 z-10 select-none">
                <p className="text-2xl sm:text-4xl lg:text-[64px] xl:text-[72px] font-normal tracking-[-0.03em] leading-[1.06] lg:leading-[1.02] text-[#2563EB]">
                  Purity-Driven{" "}
                  <span className="lg:block">Research</span>
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 10. Our Commitment Section */}
        <section className="bg-[#060B18] py-16 sm:py-24 border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            {/* Left Studio Vial Image */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[380px] sm:min-h-[480px] w-full rounded-[4px] overflow-hidden">
                <Image
                  src="/assets/axiom-commitment-gloved-hands.png"
                  alt="Axiom One Retatrutide 10 MG in gloved laboratory hands"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover scale-[1.04]"
                />
              </div>
            </div>

            {/* Right Interactive Editorial Column */}
            <div className="lg:col-span-7 flex flex-col justify-between py-1">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#2563EB] mb-2">
                  OUR COMMITMENT
                </p>
                <ScrollRevealText
                  as="h2"
                  lines={["Every Batch Tested.", "Every Compound Verified."]}
                  amount={0.5}
                  className="font-butler text-2xl sm:text-[28px] font-normal tracking-[-0.01em] leading-snug max-w-md"
                />

                <div className="mt-8 border-t border-b border-white/10 divide-y divide-white/10">
                  {COMMITMENT_ITEMS.map((item, idx) => {
                    const isActive = activeCommitmentIndex === idx;
                    return (
                      <button
                        key={item.number}
                        type="button"
                        onClick={() => setActiveCommitmentIndex(idx)}
                        className={`w-full px-4 py-3.5 flex items-center justify-between text-left transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#2563EB] text-white"
                            : "bg-[#0A1120] text-slate-200 hover:bg-[#0F1B33]"
                        }`}
                      >
                        <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em]">
                          {item.title}
                        </span>
                        <span
                          className={`text-xs font-medium tabular-nums ${
                            isActive ? "text-white/90" : "text-slate-400"
                          }`}
                        >
                          {item.number}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="mt-10 lg:mt-14 text-lg sm:text-xl lg:text-[24px] font-light text-slate-400 leading-[1.45]">
                {COMMITMENT_ITEMS[activeCommitmentIndex].description}
              </p>
            </div>
          </div>
        </section>

        {/* 10b. Research Blog Section */}
        <section className="bg-[#060B18] py-16 sm:py-20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#2563EB]">
                  RESEARCH JOURNAL
                </p>
                <ScrollRevealText
                  as="h2"
                  lines={["Analytical Notes & Protocols"]}
                  className="mt-2 font-butler text-3xl sm:text-4xl font-normal tracking-[-0.015em]"
                />
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-white hover:text-[#2563EB] transition-colors"
              >
                <span>View All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/blog/${article.slug}`}
                  className="group bg-[#0A1120] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#2563EB]/40 hover:shadow-[0_10px_28px_rgba(7,20,43,0.08)]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B162C]">
                      <Image
                        src={article.image || "/assets/axiom-blog-spps.jpg"}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 bg-[#0B162C]/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-[4px]">
                        {article.tag}
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium">
                        {article.date && <span>{article.date}</span>}
                        {article.readTime && (
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {article.readTime}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2.5 font-butler text-xl font-normal text-white group-hover:text-[#2563EB] transition-colors leading-snug">
                        {article.title}
                      </h3>
                      {article.excerpt && (
                        <p className="mt-2.5 text-xs sm:text-[13px] text-slate-300 leading-relaxed line-clamp-2">
                          {article.excerpt}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-2 flex items-center gap-1.5 text-xs font-bold text-white group-hover:text-[#2563EB] transition-colors">
                    <span>Read Paper</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Military & First Responder Program (Full-Width Interactive Form) */}
        <section className="relative w-full overflow-hidden bg-[#0A1120] text-white border-y border-white/10">
          {/* SVG Wind-Displacement Filter for Realistic Cloth Ripples */}
          <svg
            aria-hidden="true"
            width="0"
            height="0"
            className="absolute pointer-events-none"
          >
            <defs>
              <filter id="usa-flag-wind" x="-10%" y="-10%" width="120%" height="120%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.010 0.028"
                  numOctaves="2"
                  seed="7"
                  result="windNoise"
                >
                  <animate
                    attributeName="baseFrequency"
                    values="0.010 0.028;0.014 0.038;0.010 0.028"
                    dur="6s"
                    repeatCount="indefinite"
                  />
                </feTurbulence>
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="windNoise"
                  scale="28"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>
          </svg>

          {/* Animated Hoisted USA Flag Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 z-0 overflow-hidden"
          >
            <div
              className="relative w-full h-full scale-[1.06]"
              style={{ filter: "url(#usa-flag-wind)" }}
            >
              <Image
                src="/assets/axiom-usa-flag-bg.jpg"
                alt="United States flag honoring military, veterans, and first responders"
                fill
                sizes="100vw"
                className="object-cover object-right lg:object-center opacity-90 contrast-125 brightness-95"
              />
            </div>
            {/* Unidirectional Wind-Driven Highlight & Shadow Folds (Left to Right) */}
            <motion.div
              animate={{ x: ["-50%", "0%"] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-y-0 left-0 w-[200%] opacity-50 mix-blend-soft-light will-change-transform"
              style={{
                background:
                  "repeating-linear-gradient(104deg, rgba(6,11,24,0.42) 0%, rgba(255,255,255,0.28) 12.5%, rgba(6,11,24,0.42) 25%)",
              }}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#060B18]/65 via-[#060B18]/45 to-[#060B18]/80 lg:bg-gradient-to-r lg:from-[#060B18]/85 lg:via-[#060B18]/60 lg:to-[#060B18]/90" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
            {/* Left Column: Verify Status Form (2nd on Mobile, 1st on Desktop) */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <p className="inline-block bg-[#2563EB] px-3 py-1 rounded text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-white mb-3 sm:mb-4">
                VERIFY STATUS
              </p>

              {militarySubmitted ? (
                <div className="rounded-xl bg-[#0A1120]/90 backdrop-blur-md border border-white/15 p-8 text-center space-y-3 shadow-lg">
                  <CheckCircle2 className="w-10 h-10 text-[#60A5FA] mx-auto" />
                  <h3 className="font-butler text-2xl text-white">
                    Verification Submitted
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Thank you for your service. Your verification is under review and your 30%
                    discount code will be emailed shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMilitaryDismissed(true)}
                    className="mt-2 inline-flex items-center justify-center bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-[0.1em] px-5 py-2.5 rounded-[4px] cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                <form action={militaryFormAction} className="space-y-2.5 sm:space-y-3">
                  {/* ID Photo Upload */}
                  <div className="rounded-xl bg-[#0A1120]/90 backdrop-blur-md border border-white/15 px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-md flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <CreditCard className="w-5 h-5 text-[#60A5FA] shrink-0" />
                      <div className="min-w-0">
                        <span className="block text-xs font-bold text-white">ID Photo</span>
                        {militaryForm.fileName && (
                          <span className="block text-[11px] text-slate-300 truncate">
                            {militaryForm.fileName}
                          </span>
                        )}
                      </div>
                    </div>
                    <label className="cursor-pointer inline-flex items-center gap-1.5 border border-dashed border-white/30 hover:border-[#60A5FA] rounded-lg px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-white transition-colors shrink-0">
                      <Upload className="w-3.5 h-3.5" />
                      <span>UPLOAD</span>
                      <input
                        type="file"
                        name="idPhoto"
                        required
                        accept="image/*,.pdf"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          setMilitaryForm((prev) => ({
                            ...prev,
                            fileName: file ? file.name : "",
                          }));
                        }}
                      />
                    </label>
                  </div>

                  {/* Full Name */}
                  <div className="rounded-xl bg-[#0A1120]/90 backdrop-blur-md border border-white/15 px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-md flex items-center gap-3">
                    <User className="w-5 h-5 text-[#60A5FA] shrink-0" />
                    <div className="flex-1">
                      <label
                        htmlFor="mil-full-name"
                        className="block text-[11px] font-bold text-slate-200"
                      >
                        Full Name
                      </label>
                      <input
                        id="mil-full-name"
                        name="fullName"
                        type="text"
                        required
                        value={militaryForm.fullName}
                        onChange={(e) =>
                          setMilitaryForm((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder="Enter your full name"
                        className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none mt-0.5"
                      />
                    </div>
                  </div>

                  {/* Email Address & Phone (2-Col on Mobile/Small, Stacked on Desktop) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
                  <div className="rounded-xl bg-[#0A1120]/90 backdrop-blur-md border border-white/15 px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-md flex items-center gap-3">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#60A5FA] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <label
                        htmlFor="mil-email"
                        className="block text-[11px] font-bold text-slate-200"
                      >
                        Email Address
                      </label>
                      <input
                        id="mil-email"
                        name="email"
                        type="email"
                        required
                        value={militaryForm.email}
                        onChange={(e) =>
                          setMilitaryForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="Enter your email"
                        className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none mt-0.5"
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="rounded-xl bg-[#0A1120]/90 backdrop-blur-md border border-white/15 px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-md flex items-center gap-3">
                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#60A5FA] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <label
                        htmlFor="mil-phone"
                        className="block text-[11px] font-bold text-slate-200"
                      >
                        Phone Number
                      </label>
                      <input
                        id="mil-phone"
                        type="tel"
                        value={militaryForm.phone}
                        onChange={(e) =>
                          setMilitaryForm((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder="Enter your phone number"
                        className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-400 focus:outline-none mt-0.5"
                      />
                    </div>
                  </div>
                  </div>

                  {/* Service / Affiliation */}
                  <div className="rounded-xl bg-[#0A1120]/90 backdrop-blur-md border border-white/15 px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-md flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#60A5FA] shrink-0" />
                    <div className="flex-1">
                      <label
                        htmlFor="mil-affiliation"
                        className="block text-[11px] font-bold text-slate-200"
                      >
                        Service / Affiliation
                      </label>
                      <select
                        id="mil-affiliation"
                        name="branch"
                        required
                        value={militaryForm.affiliation}
                        onChange={(e) =>
                          setMilitaryForm((prev) => ({ ...prev, affiliation: e.target.value }))
                        }
                        className="w-full bg-transparent text-xs sm:text-sm text-white focus:outline-none mt-0.5"
                      >
                        <option value="" className="bg-[#0A1120] text-slate-300">Select your affiliation</option>
                        <option value="Active Duty Military" className="bg-[#0A1120] text-white">Active Duty Military</option>
                        <option value="Military Veteran" className="bg-[#0A1120] text-white">Military Veteran</option>
                        <option value="Law Enforcement" className="bg-[#0A1120] text-white">Law Enforcement</option>
                        <option value="Firefighter" className="bg-[#0A1120] text-white">Firefighter</option>
                        <option value="EMS / Paramedic" className="bg-[#0A1120] text-white">EMS / Paramedic</option>
                      </select>
                    </div>
                  </div>

                  {!militaryState.success && militaryState.error && (
                    <div
                      role="alert"
                      className="rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs px-4 py-3"
                    >
                      {militaryState.error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={militaryPending}
                    className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-[0.14em] py-3.5 rounded-xl shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {militaryPending ? "Submitting..." : "Submit Verification"}
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Copy & Privacy Notice (1st on Mobile, 2nd on Desktop) */}
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-5 order-1 lg:order-2 rounded-2xl bg-[#0A1120]/85 backdrop-blur-md p-4 sm:p-6 lg:bg-transparent lg:backdrop-blur-none lg:p-0">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.18em] text-[#60A5FA]">
                HONORING THOSE WHO SERVE
              </p>
              <h2 className="font-butler text-2xl sm:text-4xl lg:text-[46px] font-normal tracking-[-0.015em] text-white leading-[1.12]">
                Exclusive 30% Military &amp; First Responder Discount
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 max-w-2xl leading-relaxed">
                As a thank you for your service, we are proud to offer an exclusive 30% discount on
                single peptides to active-duty military, veterans, and first responders, including
                police, firefighters, and EMS. Select your affiliation and upload your military ID,
                DD-214, or first-responder agency ID.
              </p>

              <div className="rounded-xl bg-[#0A1120]/90 backdrop-blur-md border border-white/15 p-3.5 sm:p-5 flex items-start gap-3 sm:gap-4 shadow-md">
                <div className="w-10 h-10 rounded-full bg-[#2563EB]/20 text-[#60A5FA] flex items-center justify-center shrink-0">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white">
                    PRIVACY &amp; SECURITY NOTICE
                  </h3>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                    For your protection, please{" "}
                    <strong className="font-bold text-white">redact (black out)</strong>{" "}
                    sensitive information like your SSN. Documents are securely encrypted for review
                    and{" "}
                    <span className="font-semibold text-[#60A5FA]">permanently destroyed</span>{" "}
                    from our servers immediately upon approval.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 11a. Frequently Asked Questions */}
        <section className="bg-[#060B18] py-10 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 grid grid-cols-12 gap-3 sm:gap-6 lg:gap-8 items-start">
            {/* Left White Contrast Card */}
            <div className="col-span-5 lg:col-span-4 bg-white text-[#060B18] border border-white/20 rounded-xl p-3.5 sm:p-6 lg:p-8 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
              <h2 className="font-butler text-base sm:text-2xl lg:text-[30px] font-normal tracking-[-0.01em] leading-snug text-[#060B18]">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 sm:mt-3 text-[10.5px] sm:text-xs lg:text-sm text-slate-600 leading-snug sm:leading-relaxed">
                Quick answers to common questions about our research compounds, analytical testing,
                quality standards, and ordering policies.
              </p>
              <Link
                href="/faq"
                className="mt-3 sm:mt-6 inline-flex items-center justify-center bg-[#0B162C] hover:bg-[#2563EB] text-white text-[10px] sm:text-xs font-bold px-3 py-1.5 sm:px-5 sm:py-2.5 rounded-[4px] transition-colors"
              >
                Learn More
              </Link>
            </div>

            {/* Right Accordion */}
            <div className="col-span-7 lg:col-span-8 space-y-2 sm:space-y-3">
              {HOME_FAQS.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="border border-white/10 rounded-lg bg-[#0A1120] overflow-hidden hover:border-blue-500/30 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full px-3 py-2.5 sm:px-5 sm:py-4 flex items-center justify-between gap-2 sm:gap-4 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                    >
                      <span className="text-[11.5px] sm:text-sm font-bold text-white leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#60A5FA] shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-3 pb-3 sm:px-5 sm:pb-4 text-[11px] sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-2 sm:pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 11b. Why Researchers Choose Axiom One Section */}
        <section className="bg-[#060B18] py-8 sm:py-10 lg:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#283446] via-[#364459] to-[#1E293B] text-white px-4 py-8 sm:px-10 sm:py-14 lg:px-12 lg:py-16 shadow-[0_20px_50px_rgba(0,0,0,0.45)] border border-slate-300/25">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="font-butler text-xl sm:text-3xl lg:text-[36px] font-normal tracking-[-0.01em] text-white">
                  Why Researchers Choose{" "}
                  <span className="italic text-[#BAE6FD]">Axiom One</span>
                </h2>
                <p className="mt-2 sm:mt-2.5 text-[11.5px] sm:text-sm text-slate-200/85 leading-relaxed">
                  From selecting your research materials to secure delivery, every step is
                  designed to be simple and straightforward.
                </p>
              </div>

              <div className="mt-6 sm:mt-10 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 lg:gap-4 items-stretch">
                {[
                  {
                    icon: ShoppingCart,
                    title: "Choose Your Size",
                    description:
                      "Explore available 5 mg, 10 mg, and 30 mg options and select your preferred strength.",
                    actionLabel: "Open Peptide Calculator",
                    actionHref: "/peptide-calculator",
                  },
                  {
                    icon: Store,
                    title: "Place Your Order",
                    description:
                      "Browse the research catalog, select your preferred products, and complete checkout.",
                    actionLabel: "Browse Full Catalog",
                    actionHref: "/shop",
                  },
                  {
                    icon: PackageCheck,
                    title: "Quality Control",
                    description:
                      "Your order is prepared, inspected, labeled, and securely packaged.",
                    actionLabel: "Verify Batch COAs",
                    actionHref: "/certificates",
                  },
                  {
                    icon: Microscope,
                    title: "Secure Delivery",
                    description:
                      "Your packaged order is dispatched for delivery with careful handling.",
                    actionLabel: "Read Shipping Policy",
                    actionHref: "/shipping-policy",
                  },
                ].map((step, index, arr) => {
                  const Icon = step.icon;
                  const isActive = activeWhyStep === index;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => setActiveWhyStep(index)}
                      className={`relative flex flex-col sm:flex-row items-start gap-2.5 sm:gap-4 text-left p-3 sm:p-3.5 rounded-xl transition-all cursor-pointer border ${
                        isActive
                          ? "bg-white/15 border-[#BAE6FD]/50"
                          : "bg-transparent border-transparent hover:bg-white/5"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 sm:w-11 sm:h-11 rounded-full border flex items-center justify-center shrink-0 sm:mt-0.5 transition-colors ${
                          isActive
                            ? "border-white bg-white text-[#1E293B]"
                            : "border-white/30 bg-[#1E293B]/60 text-[#BAE6FD]"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm sm:text-[15px] font-bold text-white">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-200/80 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                      {index < arr.length - 1 && (
                        <ChevronRight
                          className="hidden lg:block w-5 h-5 text-neutral-400 shrink-0 self-center -mr-2"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Interactive Step Action Bar */}
              <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-200">
                  <strong className="text-[#BAE6FD]">
                    Step 0{activeWhyStep + 1}:
                  </strong>{" "}
                  {[
                    "Calculate reconstitution concentrations before selecting your vial size.",
                    "Explore all 8+ verified compounds with same-day US dispatch.",
                    "Inspect lot-specific HPLC chromatograms and mass spectrometry reports.",
                    "Cold-chain thermal packaging protects peptide stability in transit.",
                  ][activeWhyStep]}
                </p>
                <Link
                  href={[
                    "/peptide-calculator",
                    "/shop",
                    "/certificates",
                    "/shipping-policy",
                  ][activeWhyStep]}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-white hover:bg-[#BAE6FD] text-[#1E293B] text-xs font-bold uppercase tracking-wider transition-colors shrink-0 shadow-sm"
                >
                  <span>
                    {[
                      "Open Peptide Calculator",
                      "Browse Full Catalog",
                      "Verify Batch COAs",
                      "Read Shipping Policy",
                    ][activeWhyStep]}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
        {/* 11c. Contact Us Section (Minimalist Editorial Split) */}
        <section className="bg-[#0A1120] py-10 sm:py-16 lg:py-24 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Top Header Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 lg:gap-12 items-end pb-6 sm:pb-10 lg:pb-12">
              <div className="lg:col-span-6">
                <h2 className="font-butler text-3xl sm:text-5xl lg:text-[54px] font-normal uppercase tracking-[-0.01em] text-white leading-none">
                  CONTACT US
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-xs sm:text-sm text-slate-300 max-w-sm leading-relaxed">
                  in a convenient way — we will answer all your questions and advise you on the best
                  research compounds for your protocol
                </p>
              </div>
            </div>

            {/* Bottom 2-Column Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              {/* Left Info Column */}
              <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-4 sm:gap-5 lg:gap-7">
                <div className="col-span-2 sm:col-span-1">
                  <h3 className="text-xs sm:text-sm font-bold text-white">Laboratory Support:</h3>
                  <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    orders@axiomoneresearch.com
                    <br />
                    Batch COA &amp; Institutional Desk
                  </p>
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white">Working hours:</h3>
                  <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-slate-300">
                    Mon–Fri: 09:00–18:00 EST
                  </p>
                </div>

                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white">Research Support Line:</h3>
                  <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-slate-300">
                    +1 (800) 555-0194
                  </p>
                </div>
              </div>

              {/* Right Stacked Form Column */}
              <div className="lg:col-span-6">
                {contactSubmitted ? (
                  <div className="bg-[#0B1221] border border-white/15 rounded-xl p-8 text-center space-y-3 shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
                    <CheckCircle2 className="w-9 h-9 text-[#60A5FA] mx-auto" />
                    <h3 className="font-butler text-2xl text-white">Request Submitted</h3>
                    <p className="font-sans text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out to Axiom One Research. Our team will respond to
                      your inquiry shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactDismissed(true)}
                      className="mt-2 inline-flex items-center justify-center rounded-[4px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-sans text-xs font-bold uppercase tracking-[0.1em] px-6 py-3 transition-colors cursor-pointer"
                    >
                      Send Another Request
                    </button>
                  </div>
                ) : (
                  <form action={contactFormAction} className="space-y-2.5 sm:space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3">
                    <input
                      id="home-contact-name"
                      name="name"
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Name"
                      aria-label="Name"
                      className="w-full border border-white/10 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3.5 text-xs sm:text-sm text-[#0B162C] placeholder:text-[#0B162C] focus:outline-none focus:border-[#0B162C]"
                    />

                    <input
                      id="home-contact-email"
                      name="email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="Email address"
                      aria-label="Email address"
                      className="w-full border border-white/10 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3.5 text-xs sm:text-sm text-[#0B162C] placeholder:text-[#0B162C] focus:outline-none focus:border-[#0B162C]"
                    />
                    </div>

                    <input
                      id="home-contact-phone"
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="Phone number"
                      aria-label="Phone number"
                      className="w-full border border-white/10 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3.5 text-xs sm:text-sm text-[#0B162C] placeholder:text-[#0B162C] focus:outline-none focus:border-[#0B162C]"
                    />

                    <input
                      id="home-contact-location"
                      type="text"
                      value={contactForm.location}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, location: e.target.value }))
                      }
                      placeholder="Country and city"
                      aria-label="Country and city"
                      className="w-full border border-white/10 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3.5 text-xs sm:text-sm text-[#0B162C] placeholder:text-[#0B162C] focus:outline-none focus:border-[#0B162C]"
                    />

                    <select
                      id="home-contact-topic"
                      name="subject"
                      value={contactForm.topic}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, topic: e.target.value }))
                      }
                      aria-label="Inquiry topic"
                      className="w-full border border-white/10 bg-white px-3.5 py-2.5 sm:px-4 sm:py-3.5 text-xs sm:text-sm text-[#0B162C] focus:outline-none focus:border-[#0B162C]"
                    >
                      <option value="">Type of inquiry</option>
                      <option value="Batch COA Request">Batch COA Request</option>
                      <option value="Institutional / Bulk Order">Institutional / Bulk Order</option>
                      <option value="Order & Cold-Chain Support">Order &amp; Cold-Chain Support</option>
                      <option value="General Research Inquiry">General Research Inquiry</option>
                    </select>

                    <input type="hidden" name="message" value={contactCombinedMessage} />

                    {!contactState.success && contactState.error && (
                      <div
                        role="alert"
                        className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-3"
                      >
                        {contactState.error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={contactPending}
                      className="w-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold tracking-[0.08em] py-4 rounded-[4px] shadow-[0_8px_24px_rgba(37,99,235,0.3)] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {contactPending ? "Submitting..." : "Submit a request"}
                    </button>

                    <p className="text-[11px] text-slate-400 pt-0.5">
                      * By clicking on the button, you consent to the processing of your personal
                      data.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 12. Black Footer with Lab Background */}
      <footer className="relative overflow-hidden bg-black text-white pt-14 pb-10 border-t border-white/10">
        <Image
          src="/assets/axiom-about-lab.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-50 pointer-events-none select-none"
        />
        <div className="pointer-events-none absolute inset-0 bg-black/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 lg:gap-10">
            <div className="col-span-2 lg:col-span-1">
              <AxiomLogo variant="light" className="mb-5" />
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                GET IN TOUCH
              </h3>
              <p className="mt-4 text-xs text-slate-300 leading-relaxed">
                At Axiom One Research, we are committed to supporting scientific advancement by
                providing high-purity research compounds and laboratory materials. Our mission is to
                deliver reliable products, consistent quality, and transparent documentation.
              </p>
              <a
                href="mailto:orders@axiomoneresearch.com"
                className="mt-4 inline-flex items-center gap-2 text-xs text-slate-200 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>orders@axiomoneresearch.com</span>
              </a>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                QUICK LINKS
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-white transition-colors">
                    Shop
                  </Link>
                </li>
                <li>
                  <Link href="/certificates" className="hover:text-white transition-colors">
                    COA Portal
                  </Link>
                </li>
                <li>
                  <Link href="/about-us" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact-us" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                USEFUL LINKS
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
                <li>
                  <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                    Terms and Conditions
                  </Link>
                </li>
                <li>
                  <Link href="/refund-policy" className="hover:text-white transition-colors">
                    Refund and Return Policy
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-white transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-1">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                RESEARCH RESOURCES
              </h3>
              <ul className="mt-3 sm:mt-4 flex flex-wrap gap-x-6 gap-y-2 lg:block lg:space-y-2.5 text-xs text-slate-300">
                <li>
                  <Link href="/peptide-calculator" className="hover:text-white transition-colors">
                    Peptide Calculator
                  </Link>
                </li>
                <li>
                  <Link href="/certificates" className="hover:text-white transition-colors">
                    Batch Verification
                  </Link>
                </li>
                <li>
                  <Link href="/shipping-policy" className="hover:text-white transition-colors">
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors">
                    Research Journal
                  </Link>
                </li>
                <li>
                  <Link href="/affiliates" className="hover:text-white transition-colors">
                    Affiliate Program
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center text-[11px] text-slate-400">
            <span>© 2026 Axiom One Research. All rights reserved.</span>
            <span className="hidden sm:inline text-white/25">·</span>
            <span>
              Designed by{" "}
              <a
                href="https://www.belkdigital.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:text-white underline underline-offset-2 transition-colors"
              >
                Belk Digital
              </a>
            </span>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Disclaimer</span>
            </div>
            <p className="mt-2 text-[11px] text-slate-400 leading-relaxed">
              All products sold on this website are intended strictly for laboratory research and
              educational purposes only. They are not intended for human or animal consumption, and
              are not approved for medical, diagnostic, or therapeutic applications. By purchasing
              from this website, you confirm that you are a qualified researcher or laboratory
              professional and will use all products in a controlled research environment only.
            </p>
          </div>

          {/* Giant Outlined AXIOM Wordmark */}
          <div
            aria-hidden="true"
            className="mt-12 sm:mt-16 pt-4 pb-2 flex justify-center overflow-hidden select-none pointer-events-none"
          >
            <span
              className="footer-display-wordmark uppercase tracking-[-0.03em] leading-[0.88] text-[22vw] sm:text-[18vw] lg:text-[210px] xl:text-[245px] text-transparent"
              style={{
                WebkitTextStroke: "1px rgba(255, 255, 255, 0.2)",
              }}
            >
              AXIOM
            </span>
          </div>

          {/* Bottom Utility Bar */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-mono uppercase tracking-[0.16em] text-slate-400">
            <span>© 2026 AXIOM</span>
            <span className="text-center text-slate-500">
              HIGH PURITY. LOT VERIFIED.
            </span>
            <div className="flex items-center gap-5">
              <Link href="/privacy-policy" className="hover:text-white transition-colors">
                PRIVACY
              </Link>
              <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                TERMS
              </Link>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="hover:text-white transition-colors uppercase cursor-pointer"
              >
                BACK TO TOP ↑
              </button>
            </div>
          </div>
        </div>
      </footer>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </div>
  );
}
