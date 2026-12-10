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
    <main className="min-h-screen bg-[#060B18] text-white font-caviar selection:bg-[#2563EB]/15 selection:text-white">
      {/* ========================================================= */}
      {/* 1. DARK NAVY EDITORIAL HEADER BAND                        */}
      {/* ========================================================= */}
      <section className="relative bg-[#0B162C] pt-14 sm:pt-18 pb-16 sm:pb-20 px-4 sm:px-6 text-center overflow-hidden border-b border-white/10">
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
        className="sticky top-16 sm:top-[72px] z-20 bg-[#060B18]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 py-3 overflow-x-auto no-scrollbar"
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
                    ? "bg-[#0B162C] text-white shadow-sm"
                    : "bg-transparent text-slate-300 hover:text-[#60A5FA] hover:bg-[#0A1120]"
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
      <section className="bg-[#060B18] py-12 sm:py-16 pb-24 sm:pb-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-3xl lg:max-w-4xl mx-auto bg-[#0A1120] border border-white/10 rounded-2xl p-6 sm:p-10 lg:p-12 shadow-[0_6px_24px_rgba(7,20,43,0.04)]">
          {intro && (
            <p className="text-sm sm:text-[15px] text-slate-300 leading-[1.75] mb-10 pb-8 border-b border-white/10">
              {intro}
            </p>
          )}

          <div className="prose max-w-none space-y-7 prose-headings:font-butler prose-headings:font-normal prose-headings:text-white prose-headings:tracking-[-0.01em] prose-h2:text-2xl sm:prose-h2:text-[32px] prose-h2:mt-10 first:prose-h2:mt-0 prose-h2:mb-3 prose-h3:font-caviar prose-h3:text-base sm:prose-h3:text-lg prose-h3:font-bold prose-h3:text-white prose-p:text-slate-300 prose-p:leading-[1.75] prose-p:text-xs sm:prose-p:text-sm prose-li:text-slate-300 prose-li:text-xs sm:prose-li:text-sm prose-li:leading-[1.7] prose-strong:text-white prose-strong:font-semibold prose-a:text-[#2563EB] prose-a:font-semibold prose-a:underline underline-offset-2 hover:prose-a:text-white">
            {children}
          </div>

          {/* Institutional Support Callout */}
          <div className="mt-14 pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#060B18] rounded-xl p-6 border border-white/10">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-[#2563EB]" />
                  <span>Compliance &amp; Laboratory Support Inquiries</span>
                </h4>
                <p className="text-xs text-slate-300 mt-1">
                  Questions regarding analytical documentation, COA verification, or institutional accounts?
                </p>
              </div>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 bg-[#0B162C] hover:bg-[#1E3A8A] text-white px-5 py-2.5 rounded-[4px] text-[11px] font-bold uppercase tracking-[0.12em] transition-colors shrink-0"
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
