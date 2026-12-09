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
        className={`relative z-20 bg-[#FFFFFF] py-10 sm:py-16 lg:py-20 border-t border-stone-300/80 font-caviar ${className}`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 items-start">
          {/* Left Dark Forest-Sage Card (Matching Homepage) */}
          <div className="lg:col-span-4 bg-[#466053] text-white rounded-xl p-5 sm:p-6 lg:p-8 shadow-md">
            <h2 className="font-butler text-xl sm:text-2xl lg:text-[30px] font-normal tracking-[-0.01em] leading-snug">
              {title ?? "Frequently Asked Questions"}
            </h2>
            {subtitle && (
              <p className="mt-2.5 sm:mt-3 text-xs lg:text-sm text-white/85 leading-relaxed">
                {subtitle}
              </p>
            )}
            <Link
              href={calloutButtonLink}
              className="mt-4 sm:mt-6 inline-flex items-center justify-center bg-white text-[#466053] hover:bg-slate-100 text-xs font-bold px-4 py-2 sm:px-5 sm:py-2.5 rounded-[4px] transition-colors"
            >
              {calloutButtonText}
            </Link>
          </div>

          {/* Right Rounded Accordion Cards (Matching Homepage) */}
          <div className="lg:col-span-8 space-y-2.5 sm:space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={faq.question ?? index}
                  className="border border-stone-300/80 rounded-lg bg-[#F4F6F5] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-bold text-[#466053] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-stone-300/60 pt-3">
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
