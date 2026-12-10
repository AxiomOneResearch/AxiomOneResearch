"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { DEFAULT_FAQS } from "@/lib/defaultFaqs";
import TrustMarqueeStrip from "@/components/TrustMarqueeStrip";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSectionProps {
  id?: string;
  badgeText?: string;
  title?: React.ReactNode;
  subtitle?: string;
  faqs?: FAQItem[];
  showCallout?: boolean;
  calloutTitle?: string;
  calloutText?: string;
  calloutButtonText?: string;
  calloutButtonLink?: string;
  className?: string;
  showMarqueeStrip?: boolean;
}

export default function FAQSection({
  id = "faq-section",
  title,
  subtitle = "Quick answers to common questions about our research compounds, analytical testing, quality standards, and ordering policies.",
  faqs = DEFAULT_FAQS,
  calloutButtonText = "Learn More",
  calloutButtonLink = "/faq",
  className = "",
  showMarqueeStrip = true,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {showMarqueeStrip && <TrustMarqueeStrip />}
      <section
        id={id}
        className={`relative z-20 bg-[#060B18] py-12 sm:py-16 lg:py-20 border-t border-white/10 font-caviar ${className}`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start">
          {/* Left Cobalt-Accented Obsidian Card */}
          <div className="lg:col-span-4 bg-gradient-to-br from-[#0F1B35] to-[#0A1120] text-white border border-blue-500/25 rounded-xl p-5 sm:p-6 lg:p-8 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
            <h2 className="font-butler text-xl sm:text-2xl lg:text-[30px] font-normal tracking-[-0.01em] leading-snug text-white">
              {title ?? "Frequently Asked Questions"}
            </h2>
            {subtitle && (
              <p className="mt-2.5 sm:mt-3 text-xs lg:text-sm text-slate-300 leading-relaxed">
                {subtitle}
              </p>
            )}
            <Link
              href={calloutButtonLink}
              className="mt-4 sm:mt-6 inline-flex items-center justify-center bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold uppercase tracking-[0.12em] px-5 py-2.5 rounded-[4px] transition-colors shadow-[0_4px_14px_rgba(37,99,235,0.35)]"
            >
              {calloutButtonText}
            </Link>
          </div>

          {/* Right Dark Obsidian Accordion Cards */}
          <div className="lg:col-span-8 space-y-2.5 sm:space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question ?? index}
                  className="border border-white/10 rounded-lg bg-[#0A1120] overflow-hidden hover:border-blue-500/30 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-bold text-white leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#60A5FA] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
