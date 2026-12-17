"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { AlertTriangle, Menu, Search, User, X } from "lucide-react";
import CartTriggerButton from "@/components/cart/CartTriggerButton";
import SearchOverlay from "@/components/nav/SearchOverlay";
import AxiomLogo from "@/components/icons/AxiomLogo";
import { useWishlistStore } from "@/lib/wishlist/store";

const NAV_LINKS = [
  { label: "Peptides", href: "/shop" },
  { label: "Calculator", href: "/peptide-calculator" },
  { label: "Lab Test", href: "/certificates" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

export interface NavCategoryProduct {
  name: string;
  slug: string;
  image: string | null;
  price: number;
}

export interface NavCategory {
  id: string;
  name: string;
  slug: string;
  products: NavCategoryProduct[];
}

interface SiteNavProps {
  categories?: NavCategory[];
  wishlistCount?: number;
  wishlistProductIds?: string[];
  isAffiliate?: boolean;
}

export default function SiteNav({
  wishlistProductIds = [],
}: SiteNavProps) {
  const setWishlistKeys = useWishlistStore((s) => s.setKeys);
  const wishlistSignature = wishlistProductIds.join(",");
  useEffect(() => {
    setWishlistKeys(wishlistSignature ? wishlistSignature.split(",") : []);
  }, [wishlistSignature, setWishlistKeys]);

  const pathname = usePathname();
  const { status } = useSession();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Auth pages and the Axiom One homepage render their own header
  if (pathname === "/" || pathname.startsWith("/login") || pathname.startsWith("/register")) {
    return null;
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "SiteNavigationElement",
                position: 1,
                name: "Peptides",
                description: "High-purity research peptides verified by third-party HPLC testing.",
                url: "https://axiomoneresearch.com/shop",
              },
              {
                "@type": "SiteNavigationElement",
                position: 2,
                name: "Peptide Reconstitution Calculator",
                description: "Interactive dosage and bacteriostatic water reconstitution calculator.",
                url: "https://axiomoneresearch.com/peptide-calculator",
              },
              {
                "@type": "SiteNavigationElement",
                position: 3,
                name: "Lab Test",
                description: "Batch-specific HPLC and mass spectrometry lab testing certificates.",
                url: "https://axiomoneresearch.com/certificates",
              },
              {
                "@type": "SiteNavigationElement",
                position: 4,
                name: "About",
                description: "American research peptide supplier committed to verified analytical purity.",
                url: "https://axiomoneresearch.com/about-us",
              },
              {
                "@type": "SiteNavigationElement",
                position: 5,
                name: "Contact",
                description: "Contact Axiom One Research customer and laboratory support.",
                url: "https://axiomoneresearch.com/contact-us",
              },
            ],
          }),
        }}
      />

      {/* 1. Top Royal Cobalt Announcement Bar */}
      <div className="w-full bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#1D4ED8] text-white py-2 px-4 text-center border-b border-blue-400/20 font-caviar">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.14em]">
          <span>Research Use Only &middot; Every Batch Lab Tested &middot; COA Portal &rsaquo;</span>
        </div>
      </div>

      {/* 2. Sticky Midnight Obsidian-Navy Header */}
      <header className="sticky top-0 z-50 w-full bg-[#060B18]/95 backdrop-blur-md border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.45)] font-caviar">
        <div className="max-w-7xl mx-auto h-16 sm:h-[72px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="shrink-0"
            aria-label="Axiom One Research — Home"
          >
            <AxiomLogo variant="light" />
          </Link>

          {/* Desktop Center Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[14.5px] font-semibold tracking-[0.08em] transition-colors ${
                    active
                      ? "text-[#60A5FA] border-b-2 border-[#3B82F6] pb-0.5"
                      : "text-slate-200 hover:text-[#60A5FA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utility Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href={status === "authenticated" ? "/account" : "/login"}
              onClick={() => setMobileMenuOpen(false)}
              aria-label={status === "authenticated" ? "Account" : "Sign in"}
              className="p-1.5 text-slate-200 hover:text-[#60A5FA] transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsSearchOpen(true);
              }}
              aria-label="Search compounds"
              title="Search catalog (Ctrl+K)"
              className="p-1.5 text-slate-200 hover:text-[#60A5FA] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <CartTriggerButton className="relative p-1.5 !text-slate-200 hover:!text-[#60A5FA] transition-colors cursor-pointer" />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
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
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2 px-2 text-xs font-semibold tracking-[0.1em] rounded transition-colors ${
                    active
                      ? "text-[#60A5FA] bg-white/10"
                      : "text-slate-200 hover:text-[#60A5FA] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Global Search Overlay */}
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
}
