"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Mail, ShieldAlert } from "lucide-react";
import Footer from "@/components/Footer";

const LEGAL_TABS = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Medical Disclaimer", href: "/medical-disclaimer" },
];

export default function LegalPageLayout({
  eyebrow,
  title,
  intro,
  lastUpdated,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  lastUpdated?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#283B40] font-caviar selection:bg-[#7C9A82]/15 selection:text-[#283B40]">
      {/* ========================================================= */}
      {/* 1. DARK NAVY EDITORIAL HEADER BAND                        */}
      {/* ========================================================= */}
      <section className="relative bg-[#283B40] pt-14 sm:pt-18 pb-16 sm:pb-20 px-4 sm:px-6 text-center overflow-hidden border-b border-white/10">
        {/* Soft Bottom Ambient Cobalt Horizon Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-24 h-56 opacity-65"
          style={{
            background:
              "radial-gradient(ellipse 65% 60% at 50% 100%, rgba(29, 78, 216, 0.42) 0%, rgba(7, 20, 43, 0) 75%)",
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-block text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#60A5FA] mb-3">
            {eyebrow || "Legal & Compliance"}
          </span>

          <h1 className="font-butler text-4xl sm:text-5xl lg:text-[56px] font-normal text-white tracking-[-0.015em] leading-[1.08]">
            {title}
          </h1>

          {lastUpdated && (
            <p className="mt-3 text-xs sm:text-[13px] text-slate-300 font-normal">
              Last updated on {lastUpdated}
            </p>
          )}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. SUB-NAVIGATION POLICY SWITCHER                         */}
      {/* ========================================================= */}
      <nav
        aria-label="Legal documents navigation"
        className="sticky top-16 sm:top-[72px] z-20 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-stone-300/80 px-4 sm:px-6 py-3 overflow-x-auto no-scrollbar"
      >
        <div className="max-w-4xl mx-auto flex items-center justify-start sm:justify-center gap-2">
          {LEGAL_TABS.map((tab) => {
            const isActive = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`px-3.5 py-1.5 rounded-[4px] text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-[#283B40] text-white shadow-sm"
                    : "bg-transparent text-slate-600 hover:text-[#283B40] hover:bg-[#F4F6F5]"
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ========================================================= */}
      {/* 3. TWO-TONE EDITORIAL DOCUMENT BODY                       */}
      {/* ========================================================= */}
      <section className="bg-[#FFFFFF] py-12 sm:py-16 pb-24 sm:pb-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-3xl lg:max-w-4xl mx-auto bg-[#F4F6F5] border border-stone-300/80 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-[0_6px_24px_rgba(7,20,43,0.04)]">
          {intro && (
            <p className="text-sm sm:text-[15px] text-slate-600 leading-[1.75] mb-10 pb-8 border-b border-stone-300/70">
              {intro}
            </p>
          )}

          <div className="prose max-w-none space-y-7 prose-headings:font-butler prose-headings:font-normal prose-headings:text-[#283B40] prose-headings:tracking-[-0.01em] prose-h2:text-2xl sm:prose-h2:text-[32px] prose-h2:mt-10 first:prose-h2:mt-0 prose-h2:mb-3 prose-h3:font-caviar prose-h3:text-base sm:prose-h3:text-lg prose-h3:font-bold prose-h3:text-[#283B40] prose-p:text-slate-600 prose-p:leading-[1.75] prose-p:text-xs sm:prose-p:text-sm prose-li:text-slate-600 prose-li:text-xs sm:prose-li:text-sm prose-li:leading-[1.7] prose-strong:text-[#283B40] prose-strong:font-semibold prose-a:text-[#7C9A82] prose-a:font-semibold prose-a:underline underline-offset-2 hover:prose-a:text-[#283B40]">
            {children}
          </div>

          {/* Institutional Support Callout */}
          <div className="mt-14 pt-8 border-t border-stone-300/70">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#FFFFFF] rounded-xl p-6 border border-stone-300/80">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#283B40] flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#7C9A82]" />
                  <span>Compliance &amp; Laboratory Support Inquiries</span>
                </h4>
                <p className="text-xs text-slate-600 mt-1">
                  Questions regarding analytical documentation, COA verification, or institutional accounts?
                </p>
              </div>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#283B40] hover:bg-[#1E2D31] text-white px-5 py-2.5 rounded-[4px] text-[11px] font-bold uppercase tracking-[0.12em] transition-colors shrink-0"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Contact Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer giantText="AXIOM ONE" brandTitle="Axiom One Research" scrollReveal={true} />
    </main>
  );
}
