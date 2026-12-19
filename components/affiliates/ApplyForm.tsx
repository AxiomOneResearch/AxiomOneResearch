"use client";

import React, { useActionState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { submitAffiliateApplication, type ApplyFormState } from "@/app/(frontend)/affiliates/actions";

const initialState: ApplyFormState = { success: false };

export default function ApplyForm() {
  const [state, formAction, isPending] = useActionState(submitAffiliateApplication, initialState);

  if (state.success) {
    return (
      <div className="flex flex-col items-center text-center gap-4 py-8">
        <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-butler text-white font-normal">
          Application Submitted Successfully
        </h3>
        <p className="text-sm text-slate-300 max-w-md leading-relaxed">
          Thank you for applying to the Axiom One Research Partner Network. Our scientific partnership team will review your application against our RUO standards and follow up by email shortly.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-red-950/50 border border-red-500/30 text-red-300 text-xs sm:text-sm">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
          <span>{state.error}</span>
        </div>
      )}

      <div>
        <label htmlFor="displayName" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-200 mb-1.5">
          Display Name / Brand *
        </label>
        <input
          id="displayName"
          name="displayName"
          type="text"
          required
          className="w-full px-4 py-2.5 bg-[#060B18] border border-white/15 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] transition-all dark-glass-input"
          placeholder="e.g. Dr. Jane Smith or PeptideReviewHub"
        />
      </div>

      <div>
        <label htmlFor="websiteUrl" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-200 mb-1.5">
          Primary Website / Channel URL
        </label>
        <input
          id="websiteUrl"
          name="websiteUrl"
          type="url"
          className="w-full px-4 py-2.5 bg-[#060B18] border border-white/15 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] transition-all dark-glass-input"
          placeholder="https://"
        />
      </div>

      <div>
        <label htmlFor="estimatedMonthlyReach" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-200 mb-1.5">
          Estimated Monthly Audience
        </label>
        <select
          id="estimatedMonthlyReach"
          name="estimatedMonthlyReach"
          className="w-full px-4 py-2.5 bg-[#060B18] border border-white/15 rounded-lg text-sm text-white focus:outline-none focus:border-[#2563EB] transition-all"
          defaultValue=""
        >
          <option value="" disabled className="bg-[#181C24] text-slate-400">Select approximate range</option>
          <option value="<1k" className="bg-[#181C24] text-white">Under 1,000</option>
          <option value="1k-10k" className="bg-[#181C24] text-white">1,000 – 10,000</option>
          <option value="10k-100k" className="bg-[#181C24] text-white">10,000 – 100,000</option>
          <option value="100k+" className="bg-[#181C24] text-white">100,000+</option>
        </select>
      </div>

      <div>
        <label htmlFor="promotionMethods" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-200 mb-1.5">
          Primary Promotion Channels *
        </label>
        <textarea
          id="promotionMethods"
          name="promotionMethods"
          required
          rows={2}
          className="w-full px-4 py-2.5 bg-[#060B18] border border-white/15 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] transition-all resize-none"
          placeholder="e.g. Science newsletter, laboratory blog, biochemical podcast..."
        />
      </div>

      <div>
        <label htmlFor="niche" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-200 mb-1.5">
          Audience Focus &amp; Scientific Niche
        </label>
        <textarea
          id="niche"
          name="niche"
          rows={2}
          className="w-full px-4 py-2.5 bg-[#060B18] border border-white/15 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] transition-all resize-none"
          placeholder="e.g. Cellular longevity, biochemical assays, academic research..."
        />
      </div>

      <div>
        <label htmlFor="whyJoin" className="block text-[11px] font-bold uppercase tracking-[0.12em] text-slate-200 mb-1.5">
          Why Partner With Axiom One Research?
        </label>
        <textarea
          id="whyJoin"
          name="whyJoin"
          rows={2}
          className="w-full px-4 py-2.5 bg-[#060B18] border border-white/15 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] transition-all resize-none"
          placeholder="Share your goals and why you recommend verified peptide synthesis."
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-300 cursor-pointer pt-1">
        <input
          type="checkbox"
          name="agreedToTerms"
          required
          className="mt-0.5 w-4 h-4 rounded border-white/30 bg-[#060B18] accent-[#2563EB]"
        />
        <span>
          I confirm that all promotional content will adhere to Research Use Only (RUO) compliance standards and FTC disclosure guidelines. *
        </span>
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 mt-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 disabled:cursor-not-allowed rounded-[4px] shadow-[0_8px_24px_rgba(37,99,235,0.3)] transition-all active:scale-[0.99] cursor-pointer"
      >
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Application...</span>
          </>
        ) : (
          <>
            <span>Submit Partner Application</span>
            <Send className="w-3.5 h-3.5" />
          </>
        )}
      </button>
    </form>
  );
}
