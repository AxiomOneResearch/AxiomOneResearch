"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { AlertTriangle, Menu, Search, User, X } from "lucide-react";
import CartTriggerButton from "@/components/cart/CartTriggerButton";
import SearchOverlay from "@/components/nav/SearchOverlay";
import { useWishlistStore } from "@/lib/wishlist/store";

const NAV_LINKS = [
  { label: "Peptides", href: "/shop" },
  { label: "Calculator", href: "/peptide-calculator" },
  { label: "Lab Test", href: "/certificates" },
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
                url: "https://aminobased.com/shop",
              },
              {
                "@type": "SiteNavigationElement",
                position: 2,
                name: "Peptide Reconstitution Calculator",
                description: "Interactive dosage and bacteriostatic water reconstitution calculator.",
                url: "https://aminobased.com/peptide-calculator",
              },
              {
                "@type": "SiteNavigationElement",
                position: 3,
                name: "Lab Test",
                description: "Batch-specific HPLC and mass spectrometry lab testing certificates.",
                url: "https://aminobased.com/certificates",
              },
              {
                "@type": "SiteNavigationElement",
                position: 4,
                name: "About",
                description: "American research peptide supplier committed to verified analytical purity.",
                url: "https://aminobased.com/about-us",
              },
              {
                "@type": "SiteNavigationElement",
                position: 5,
                name: "Contact",
                description: "Contact Axiom One Research customer and laboratory support.",
                url: "https://aminobased.com/contact-us",
              },
            ],
          }),
        }}
      />

      {/* 1. Top Warning Announcement Bar */}
      <div className="w-full bg-[#466053] text-white py-2 px-4 text-center border-b border-white/10 font-caviar">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-[11px] sm:text-xs font-medium tracking-wide">
          <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>For Research Use Only | Not for Human Consumption</span>
        </div>
      </div>

      {/* 2. Sticky Warm Stone Header */}
      <header className="sticky top-0 z-50 w-full bg-[#FFFFFF]/95 backdrop-blur-md border-b border-stone-300/80 shadow-[0_1px_12px_rgba(7,20,43,0.04)] font-caviar">
        <div className="max-w-7xl mx-auto h-16 sm:h-[72px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-10 h-10 rounded-lg bg-black overflow-hidden border border-slate-200/90 shadow-sm flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/assets/axiom-logo.jpeg"
                alt="Axiom One Logo"
                width={44}
                height={44}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[17px] sm:text-[19px] font-extrabold tracking-[0.12em] text-[#466053]">
                AXIOM ONE
              </span>
              <span className="text-[9px] font-semibold tracking-[0.24em] text-[#7C9A82] uppercase mt-0.5">
                Research Peptides
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[12.5px] font-semibold tracking-[0.08em] transition-colors ${
                    active
                      ? "text-[#7C9A82] border-b-2 border-[#7C9A82] pb-0.5"
                      : "text-slate-700 hover:text-[#7C9A82]"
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
              className="p-1.5 text-slate-700 hover:text-[#466053] transition-colors"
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
              className="p-1.5 text-slate-700 hover:text-[#466053] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            <CartTriggerButton className="relative p-1.5 !text-slate-700 hover:!text-[#466053] transition-colors cursor-pointer" />

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-1.5 text-slate-700 hover:text-[#466053] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-300 bg-[#FFFFFF] px-4 py-4 space-y-2">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-2 px-2 text-xs font-semibold tracking-[0.1em] rounded transition-colors ${
                    active
                      ? "text-[#7C9A82] bg-[#F4F6F5]"
                      : "text-slate-700 hover:text-[#7C9A82] hover:bg-[#F4F6F5]"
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
