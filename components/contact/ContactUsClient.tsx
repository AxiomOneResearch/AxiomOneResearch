"use client";

import React, { useActionState, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Mail, Clock } from "lucide-react";
import Footer from "@/components/Footer";
import { submitContactMessage, type ContactFormState } from "@/app/(frontend)/contact-us/actions";

const initialState: ContactFormState = { success: false };

export default function ContactUsClient() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [state, formAction, isPending] = useActionState(submitContactMessage, initialState);
  const [dismissed, setDismissed] = useState(false);
  const submitted = state.success && !dismissed;

  useEffect(() => {
    if (state.success) {
      setForm({ name: "", email: "", phone: "", company: "", message: "" });
      setDismissed(false);
    }
  }, [state]);

  // The server action only has name/email/subject/message fields, so phone and
  // institution are folded into the message body rather than dropped.
  const combinedMessage = [
    form.company ? `Institution/Lab: ${form.company}` : "",
    form.phone ? `Phone: ${form.phone}` : "",
    form.message,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="min-h-screen bg-[#0A1120] text-white font-caviar">
      {/* 1. Top Editorial Contact Section */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Giant Stacked Heading */}
        <h1 className="font-butler text-5xl sm:text-7xl lg:text-[84px] font-normal uppercase tracking-[-0.02em] text-white leading-[0.98]">
          LET&apos;S
          <br />
          CONTACT US
        </h1>

        {/* 2-Column Form + Vertical Photo */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Minimalist Underline Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-xl bg-white border border-white/10 p-10 text-center space-y-3 shadow-sm">
                <CheckCircle2 className="w-10 h-10 text-[#2563EB] mx-auto" />
                <h2 className="font-butler text-3xl text-white">Message Sent</h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Thank you for contacting Axiom One Research. Our laboratory support team will
                  reply within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-[#0B162C] text-white text-xs font-bold uppercase tracking-[0.12em] px-7 py-3.5"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form action={formAction} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white"
                    >
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Input your name"
                      className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B162C] transition-colors dark-glass-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white"
                    >
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="Input your email"
                      className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B162C] transition-colors dark-glass-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white"
                    >
                      PHONE
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="Input phone number"
                      className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B162C] transition-colors dark-glass-input"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white"
                    >
                      INSTITUTION / LAB
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                      placeholder="Research facility or company"
                      className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B162C] transition-colors dark-glass-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Input your message here"
                    className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B162C] resize-none transition-colors"
                  />
                </div>

                <input type="hidden" name="message" value={combinedMessage} />

                {!state.success && state.error && (
                  <div
                    role="alert"
                    className="rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs px-4 py-3"
                  >
                    {state.error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full rounded-full bg-[#0B162C] hover:bg-[#1E3A8A] text-white py-4 px-8 text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 shadow-sm transition-colors disabled:opacity-60"
                >
                  <span>{isPending ? "SENDING..." : "SEND MESSAGE"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Axiom One Vials Image + Quick Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-white/10 shadow-md bg-[#060B18]">
              <Image
                src="/assets/axiom-contact-lab-v2.png"
                alt="Axiom One Research Contact Us in Laboratory"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300 pt-1">
              <span className="inline-flex items-center gap-2 font-semibold text-white">
                <Mail className="w-4 h-4 text-[#2563EB]" />
                orders@axiomoneresearch.com
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2563EB]" />
                Mon–Fri: 09:00–18:00 EST
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Soft Light Surface Floating Collage Banner (On-Theme & Distinct from #0B162C Footer) */}
      <div className="bg-white">
        <section className="relative w-full overflow-hidden bg-[#0A1120] text-white py-24 sm:py-32 border-t border-white/10">
          {/* Scattered Subtle Framing Thumbnails (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-0 max-w-7xl mx-auto"
          >
            <div className="absolute top-12 left-8 w-28 h-20 rounded-md overflow-hidden opacity-75 border border-white/10 shadow-sm">
              <Image src="/assets/axiom-about-lab.jpg" alt="" fill className="object-cover" />
            </div>
            <div className="absolute bottom-14 left-12 w-36 h-24 rounded-md overflow-hidden opacity-85 border border-white/10 shadow-sm">
              <Image src="/assets/axiom-blog-hplc.jpg" alt="" fill className="object-cover" />
            </div>
            <div className="absolute top-10 right-10 w-32 h-24 rounded-md overflow-hidden opacity-80 border border-white/10 shadow-sm">
              <Image src="/assets/axiom-category-metabolic.jpg" alt="" fill className="object-cover" />
            </div>
            <div className="absolute bottom-12 right-8 w-40 h-28 rounded-md overflow-hidden opacity-85 border border-white/10 shadow-sm">
              <Image src="/assets/axiom-blog-storage.jpg" alt="" fill className="object-cover" />
            </div>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h2 className="font-butler text-4xl sm:text-6xl lg:text-[64px] font-normal uppercase tracking-[-0.015em] leading-[1.02] text-white">
              VERIFY EVERY
              <br />
              COMPOUND
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Explore our third-party HPLC &amp; LC-MS verified research peptides or request
              lot-specific Certificates of Analysis from our laboratory support team.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#0B162C] text-white hover:bg-[#1E3A8A] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] shadow-sm transition-colors"
              >
                <span>EXPLORE CATALOG</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer brandTitle="Axiom One" giantText="AXIOM ONE" />
    </div>
  );
}
