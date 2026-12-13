"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AlertTriangle, Mail } from "lucide-react";
import AxiomLogo from "@/components/icons/AxiomLogo";

interface FooterProps {
  giantText?: string;
  brandTitle?: string;
  scrollReveal?: boolean;
  bridgeTitle?: React.ReactNode;
  bridgeSubtitle?: string;
}

export default function Footer(_props: FooterProps = {}) {
  return (
    <footer
      id="footer"
      className="relative overflow-hidden bg-[#060B18] text-white pt-14 pb-10 border-t border-white/10 font-caviar"
    >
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
              <Mail className="w-3.5 h-3.5 text-[#60A5FA]" />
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
  );
}
