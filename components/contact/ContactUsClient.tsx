"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Mail, Clock } from "lucide-react";
import Footer from "@/components/Footer";

export default function ContactUsClient() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", company: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#F4F6F5] text-[#466053] font-caviar">
      {/* 1. Top Editorial Contact Section */}
      <section className="pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Giant Stacked Heading */}
        <h1 className="font-butler text-5xl sm:text-7xl lg:text-[84px] font-normal uppercase tracking-[-0.02em] text-[#466053] leading-[0.98]">
          LET&apos;S
          <br />
          CONTACT US
        </h1>

        {/* 2-Column Form + Vertical Photo */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Minimalist Underline Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-xl bg-white border border-stone-300/80 p-10 text-center space-y-3 shadow-sm">
                <CheckCircle2 className="w-10 h-10 text-[#7C9A82] mx-auto" />
                <h2 className="font-butler text-3xl text-[#466053]">Message Sent</h2>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you for contacting Axiom One Research. Our laboratory support team will
                  reply within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center justify-center rounded-full bg-[#466053] text-white text-xs font-bold uppercase tracking-[0.12em] px-7 py-3.5"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#466053]"
                    >
                      NAME
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Input your name"
                      className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-[#466053] placeholder:text-slate-400 focus:outline-none focus:border-[#466053] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#466053]"
                    >
                      EMAIL
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      placeholder="Input your email"
                      className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-[#466053] placeholder:text-slate-400 focus:outline-none focus:border-[#466053] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#466053]"
                    >
                      PHONE
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      placeholder="Input phone number"
                      className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-[#466053] placeholder:text-slate-400 focus:outline-none focus:border-[#466053] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#466053]"
                    >
                      INSTITUTION / LAB
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                      placeholder="Research facility or company"
                      className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-[#466053] placeholder:text-slate-400 focus:outline-none focus:border-[#466053] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#466053]"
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
                    className="mt-2 w-full bg-transparent border-b border-stone-400/75 pb-2.5 text-sm text-[#466053] placeholder:text-slate-400 focus:outline-none focus:border-[#466053] resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#466053] hover:bg-[#374D42] text-white py-4 px-8 text-xs font-bold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <span>SEND MESSAGE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Axiom One Vials Image + Quick Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-square w-full rounded-xl overflow-hidden border border-stone-300/80 shadow-md bg-[#FFFFFF]">
              <Image
                src="/assets/axiom-contact-vials.jpg"
                alt="Axiom One Research vials — Driven by Curiosity. Defined by Science."
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600 pt-1">
              <span className="inline-flex items-center gap-2 font-semibold text-[#466053]">
                <Mail className="w-4 h-4 text-[#7C9A82]" />
                orders@axiomoneresearch.com
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#7C9A82]" />
                Mon–Fri: 09:00–18:00 EST
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Soft Light Surface Floating Collage Banner (On-Theme & Distinct from #466053 Footer) */}
      <div className="bg-white">
        <section className="relative w-full overflow-hidden bg-[#F4F6F5] text-[#466053] py-24 sm:py-32 border-t border-stone-300/80">
          {/* Scattered Subtle Framing Thumbnails (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-0 max-w-7xl mx-auto"
          >
            <div className="absolute top-12 left-8 w-28 h-20 rounded-md overflow-hidden opacity-75 border border-stone-300/80 shadow-sm">
              <Image src="/assets/axiom-about-lab.jpg" alt="" fill className="object-cover" />
            </div>
            <div className="absolute bottom-14 left-12 w-36 h-24 rounded-md overflow-hidden opacity-85 border border-stone-300/80 shadow-sm">
              <Image src="/assets/axiom-blog-hplc.jpg" alt="" fill className="object-cover" />
            </div>
            <div className="absolute top-10 right-10 w-32 h-24 rounded-md overflow-hidden opacity-80 border border-stone-300/80 shadow-sm">
              <Image src="/assets/axiom-category-metabolic.jpg" alt="" fill className="object-cover" />
            </div>
            <div className="absolute bottom-12 right-8 w-40 h-28 rounded-md overflow-hidden opacity-85 border border-stone-300/80 shadow-sm">
              <Image src="/assets/axiom-blog-storage.jpg" alt="" fill className="object-cover" />
            </div>
          </div>

          <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h2 className="font-butler text-4xl sm:text-6xl lg:text-[64px] font-normal uppercase tracking-[-0.015em] leading-[1.02] text-[#466053]">
              VERIFY EVERY
              <br />
              COMPOUND
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Explore our third-party HPLC &amp; LC-MS verified research peptides or request
              lot-specific Certificates of Analysis from our laboratory support team.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full bg-[#466053] text-white hover:bg-[#374D42] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] shadow-sm transition-colors"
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
