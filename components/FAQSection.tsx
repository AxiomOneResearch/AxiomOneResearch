"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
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
  subtitle = "Find straightforward information about our products, testing, documentation, ordering, and research-only policies.",
  faqs = DEFAULT_FAQS,
  className = "",
  showMarqueeStrip = true,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {showMarqueeStrip && <TrustMarqueeStrip />}
      <section
        id={id}
        className={`relative z-20 py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-20 bg-[#F4F6F5] border-t border-stone-300/80 overflow-hidden font-caviar ${className}`}
      >
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Editorial Heading & Subtitle */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7C9A82] mb-3">
              Laboratory Standards
            </p>
            <h2 className="font-butler font-normal text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] tracking-[-0.015em] text-[#283B40]">
              {title ?? (
                <>
                  Questions,
                  <br />
                  Answered Clearly
                </>
              )}
            </h2>

            {subtitle && (
              <p className="mt-4 text-xs sm:text-sm leading-[1.65] max-w-sm font-normal text-slate-600">
                {subtitle}
              </p>
            )}
          </div>

          {/* Right Column: Minimalist Hairline-Divided Accordion */}
          <div className="lg:col-span-7 border-t border-b border-stone-300 divide-y divide-stone-300/80">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-5 sm:py-6 flex items-center justify-between gap-6 cursor-pointer focus:outline-none group"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold leading-snug text-[#283B40] group-hover:text-[#7C9A82] transition-colors">
                      {item.question}
                    </span>

                    <Plus
                      className={`w-4 h-4 shrink-0 stroke-[1.75] text-[#7C9A82] transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden min-h-0">
                      <div className="pb-6 pr-8 text-[13px] sm:text-[14px] leading-[1.7] font-normal text-slate-600">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
