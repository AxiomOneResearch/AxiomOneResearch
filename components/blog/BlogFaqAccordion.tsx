"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { BlogFaq } from "@/lib/types/blog";

export default function BlogFaqAccordion({ faqs }: { faqs: BlogFaq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5 sm:space-y-3 font-caviar">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={faq.id ?? index}
            className="border border-stone-300/80 rounded-lg bg-[#F4F6F5] overflow-hidden"
          >
            <button
              type="button"
              className="w-full px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-slate-50/70 transition-colors cursor-pointer select-none"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              aria-controls={`blog-faq-answer-${index}`}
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
              <div
                id={`blog-faq-answer-${index}`}
                className="px-4 pb-4 sm:px-5 sm:pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-stone-300/60 pt-3"
              >
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
