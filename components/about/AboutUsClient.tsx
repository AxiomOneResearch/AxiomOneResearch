"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  FlaskConical,
  Microscope,
  ShieldCheck,
  Star,
} from "lucide-react";
import Footer from "@/components/Footer";
import FAQSection, { type FAQItem } from "@/components/FAQSection";

const ABOUT_TABS = [
  {
    id: "mission",
    label: "OUR MISSION",
    heading: "Our Research Mission",
    paragraphs: [
      "Axiom One Research exists to supply qualified laboratories and independent investigators with analytically verified peptides that meet strict purity and identity thresholds. Every compound is synthesized using automated solid-phase peptide synthesis (SPPS) and lyophilized under controlled cleanroom conditions.",
      "By pairing every batch with independent third-party RP-HPLC and ESI-MS Certificates of Analysis, we remove sourcing uncertainty so researchers can focus on reproducible experimental protocols.",
    ],
  },
  {
    id: "vision",
    label: "OUR VISION",
    heading: "Our Scientific Vision",
    paragraphs: [
      "We envision a research supply standard where complete analytical transparency is the baseline, not the exception. Every vial that leaves our cold-storage facility carries lot-level traceability back to raw chromatographic integration and mass spectrometry curves.",
      "As metabolic, cellular, and neuropeptide research evolves, Axiom One continues expanding its catalog with high-stability compounds engineered for modern in-vitro investigation.",
    ],
  },
  {
    id: "standards",
    label: "OUR STANDARDS",
    heading: "Our Analytical Standards",
    paragraphs: [
      "No lot is released without passing a minimum ≥99.0% chemical purity benchmark via reverse-phase HPLC and exact molecular weight confirmation via mass spectrometry.",
      "Finished vials are hermetically sealed in Type-1 borosilicate glass under inert gas, stored at -20°C, and dispatched with thermal protection to preserve sequence integrity.",
    ],
  },
] as const;

const STATS = [
  { icon: FlaskConical, value: "100+", label: "Peptides Researched" },
  { icon: ShieldCheck, value: "5000+", label: "Batches Tested" },
  { icon: Microscope, value: "≥99%", label: "Average Purity" },
  { icon: Award, value: "100%", label: "COA Traceability" },
];

const TESTIMONIALS = [
  {
    quote:
      "Every lot we have ordered from Axiom One arrived cold-chain intact with matching HPLC chromatograms and mass spec confirmation. Reproducibility across our receptor assays has been rock-solid.",
    author: "Verified Research Partner",
    role: "In-Vitro Assay Laboratory · Northeast US",
  },
  {
    quote:
      "Having batch-specific COAs directly verifiable online saves our procurement and compliance team hours on every order. Consistent purity and clean lyophilization across all vials.",
    author: "Verified Institutional Buyer",
    role: "Biochemical Procurement Team · West Coast US",
  },
];

interface AboutUsClientProps {
  faqs: FAQItem[];
}

export default function AboutUsClient({ faqs }: AboutUsClientProps) {
  const [activeTabId, setActiveTabId] = useState<(typeof ABOUT_TABS)[number]["id"]>("mission");
  const activeTab = ABOUT_TABS.find((t) => t.id === activeTabId) ?? ABOUT_TABS[0];

  return (
    <div className="min-h-screen bg-[#060B18] text-white font-caviar">
      {/* 1. Dark Navy Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#0B162C] text-white pt-32 pb-16 sm:pt-36 sm:pb-20 border-b border-white/10">
        <Image
          src="/assets/axiom-about-lab.jpg"
          alt="Axiom One Research analytical laboratory"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-30"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B162C]/85 via-[#0B162C]/75 to-[#0B162C]/95" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-butler text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] text-white">
            About Us
          </h1>
          <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium tracking-[0.08em] text-slate-300">
            <Link href="/" className="hover:text-white transition-colors">
              Axiom One
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-white">About Us</span>
          </div>
        </div>
      </section>

      {/* 2. Company About: Overlapping Dual-Image Collage + Checkmarks */}
      <section className="bg-[#0A1120] py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Overlapping Collage */}
          <div className="lg:col-span-6 relative pb-12 sm:pb-16 pr-4 sm:pr-10">
            <div className="relative aspect-[4/3] w-[86%] rounded-2xl overflow-hidden border border-white/10 shadow-md bg-[#060B18]">
              <Image
                src="/assets/axiom-about-lab.jpg"
                alt="Axiom One Research laboratory bench"
                fill
                sizes="(max-width: 1024px) 85vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Floating Purity Stat Badge */}
            <div className="absolute top-6 right-4 sm:right-8 z-20 bg-[#0B162C] text-white rounded-xl px-5 py-4 shadow-xl border border-white/10">
              <div className="font-butler text-2xl sm:text-3xl leading-none">≥99%</div>
              <div className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
                Verified Purity
              </div>
            </div>

            {/* Secondary Overlapping Photo */}
            <div className="absolute bottom-0 right-0 z-10 w-[56%] aspect-[4/3] rounded-2xl overflow-hidden border-4 border-[#F1F5F9] shadow-xl bg-[#060B18]">
              <Image
                src="/assets/axiom-commitment-gloved-hands.png"
                alt="Axiom One Retatrutide 10 MG vial in gloved hands"
                fill
                sizes="(max-width: 1024px) 55vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Copy Column */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB]">
              ABOUT AXIOM ONE
            </p>
            <h2 className="font-butler text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.015em] text-white leading-[1.14]">
              Advancing Peptide Research With Analytical Precision
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Axiom One Research supplies US-synthesized, research-grade peptides engineered for
              consistency, molecular accuracy, and full batch traceability. Every vial is backed by
              independent RP-HPLC and ESI-MS verification before release.
            </p>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-white mb-3">
                Core Laboratory Standards:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Third-Party HPLC Verified",
                  "ESI-MS Mass Confirmed",
                  "Cold-Chain Protected",
                  "Batch-Specific COAs",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#0B162C] hover:bg-[#1E3A8A] text-white text-xs font-bold uppercase tracking-[0.12em] px-6 py-3.5 rounded-[4px] shadow-sm transition-colors"
              >
                <span>Explore Compounds</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Muted Forest-Sage Stats Strip */}
      <section className="w-full bg-[#0B162C] text-white py-12 sm:py-14 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-white/20 bg-white/5 text-[#60A5FA] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-butler text-2xl sm:text-3xl text-white leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-xs text-white/85">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Interactive Mission / Vision / Standards Tabs */}
      <section className="bg-[#060B18] py-16 sm:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB]">
              ABOUT MISSION
            </p>
            <h2 className="font-butler text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.015em] text-white leading-[1.15]">
              Our Main Goal is Supporting Verified Research
            </h2>

            {/* Interactive Tab Pills */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {ABOUT_TABS.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`px-4 py-2 rounded-[4px] text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${
                      isActive
                        ? "bg-[#2563EB] text-white border border-[#2563EB]"
                        : "bg-[#181C24] text-slate-200 border border-white/15 hover:text-white hover:border-[#2563EB]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="pt-2 space-y-3">
              <h3 className="font-butler text-2xl text-white">{activeTab.heading}</h3>
              {activeTab.paragraphs.map((p, idx) => (
                <p key={idx} className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/10 shadow-md bg-[#0B162C]">
              <Image
                src="/assets/axiom-blog-hplc.jpg"
                alt="Axiom One HPLC analytical instrumentation"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trusted By Researchers (Testimonials) */}
      <section className="bg-[#0A1120] py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563EB]">
              RESEARCHER EXPERIENCES
            </p>
            <h2 className="mt-2 font-butler text-3xl sm:text-4xl font-normal tracking-[-0.015em] text-white">
              Trusted By Research Laboratories
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.author}
                className="rounded-xl bg-[#181C24] border border-white/15 hover:border-blue-400/50 transition-colors p-7 sm:p-8 shadow-sm flex flex-col justify-between gap-6"
              >
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
                  <div>
                    <div className="text-sm font-bold text-white">{t.author}</div>
                    <div className="text-[11px] text-[#93C5FD]">{t.role}</div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordion & Footer */}
      <FAQSection
        faqs={faqs}
        showMarqueeStrip={false}
        title={
          <>
            FREQUENTLY ASKED
            <br />
            QUESTIONS
          </>
        }
      />
      <Footer brandTitle="Axiom One" giantText="AXIOM ONE" />
    </div>
  );
}
