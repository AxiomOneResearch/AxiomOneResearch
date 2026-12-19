"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock, ShieldCheck } from "lucide-react";

export default function AgeGate() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDenied, setIsDenied] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
    const isVerified = document.cookie.includes("age_verified=true");
    if (isVerified) return;

    const showGate = () => setIsVisible(true);

    const preloaderState = document.documentElement.dataset.preloader;
    const forcePreloader = window.location.search.includes("preloader");
    let alreadySeen = false;
    try {
      alreadySeen = window.sessionStorage?.getItem("axiom_preloader_seen") === "true";
    } catch {}
    const prefersReducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (
      preloaderState === "done" ||
      (!forcePreloader && alreadySeen) ||
      prefersReducedMotion
    ) {
      showGate();
      return;
    }

    window.addEventListener("axiom:preloader-done", showGate, { once: true });
    // Safety fallback in case preloader never signals
    const fallbackTimer = setTimeout(showGate, 2200);

    return () => {
      window.removeEventListener("axiom:preloader-done", showGate);
      clearTimeout(fallbackTimer);
    };
  }, []);

  // Lock scroll and pause videos globally while the gate is visible.
  useEffect(() => {
    const videos = document.querySelectorAll("video");
    if (isVisible) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      videos.forEach((v) => v.pause());
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      videos.forEach((v) => v.play().catch(() => {}));
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isVisible]);

  const handleConfirm = () => {
    document.cookie = "age_verified=true; max-age=31536000; path=/";
    setIsVisible(false);
  };

  const handleDeny = () => {
    setIsDenied(true);
  };

  const handleGoBack = () => {
    setIsDenied(false);
  };

  if (!hasHydrated) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[999999] flex items-center justify-center p-3 sm:p-6 bg-[#060B18]/85 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 16, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative w-full max-w-[980px] bg-[#0B1221] rounded-2xl overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.75)] border border-white/15 my-auto font-caviar"
          >
            <AnimatePresence mode="wait">
              {!isDenied ? (
                <div className="grid grid-cols-1 md:grid-cols-[52%_48%] min-h-[500px]">
                  {/* Left Column: Axiom One Verification Content */}
                  <div className="p-6 sm:p-9 lg:p-11 flex flex-col justify-between text-left bg-[#0B1221]">
                    <div>
                      {/* Axiom One Brand Header */}
                      <div className="flex items-center gap-2.5 mb-7">
                        <div className="w-9 h-9 rounded-lg bg-black overflow-hidden border border-white/15 shadow-sm flex items-center justify-center shrink-0">
                          <Image
                            src="/assets/axiom-logo.jpeg"
                            alt="Axiom One Logo"
                            width={40}
                            height={40}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="flex flex-col leading-none">
                          <span className="text-[16px] font-extrabold tracking-[0.12em] text-white">
                            AXIOM ONE
                          </span>
                          <span className="text-[8.5px] font-semibold tracking-[0.24em] text-[#60A5FA] uppercase mt-0.5">
                            Research Peptides
                          </span>
                        </div>
                      </div>

                      {/* Eyebrow */}
                      <p className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-[#60A5FA] mb-2">
                        Restricted Access · 21+
                      </p>

                      {/* Main Title */}
                      <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-normal tracking-[-0.015em] text-white leading-[1.06] mb-4 font-butler">
                        Age Verification
                      </h2>

                      <div className="w-10 h-[2px] bg-[#2563EB] mb-5" />

                      {/* Research Purposes Statement */}
                      <div className="rounded-xl bg-[#11192C] border border-white/10 p-4 mb-5">
                        <div className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-[0.1em] text-white mb-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#60A5FA] shrink-0" />
                          <span>Laboratory Research Use Only</span>
                        </div>
                        <p className="font-sans text-xs text-slate-300 leading-relaxed">
                          All compounds offered by Axiom One Research are strictly for in-vitro
                          laboratory research and scientific investigation. Not for human
                          consumption, supplements, or diagnostic use.
                        </p>
                      </div>

                      <p className="font-sans text-[13px] font-medium text-slate-200 leading-relaxed mb-7">
                        By entering, you confirm that you are 21 years of age or older and a
                        qualified researcher.
                      </p>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={handleConfirm}
                          className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.99] text-white font-sans text-xs font-bold uppercase tracking-[0.12em] transition-all shadow-sm cursor-pointer"
                        >
                          <span>I Am 21 or Older</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </button>

                        <button
                          type="button"
                          onClick={handleDeny}
                          className="px-6 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-sans text-xs font-bold uppercase tracking-[0.12em] transition-all cursor-pointer"
                        >
                          Under 21
                        </button>
                      </div>
                    </div>

                    {/* Footer Legal Links */}
                    <p className="font-sans text-[11px] tracking-wide text-slate-400 mt-7 pt-4 border-t border-white/10">
                      By entering, you agree to our{" "}
                      <Link
                        href="/terms-and-conditions"
                        className="text-slate-200 hover:text-[#60A5FA] underline underline-offset-2 transition-colors"
                      >
                        Terms &amp; Conditions
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy-policy"
                        className="text-slate-200 hover:text-[#60A5FA] underline underline-offset-2 transition-colors"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </div>

                  {/* Right Column: Axiom One Glow Vials Flat Lay */}
                  <div className="relative min-h-[280px] md:min-h-[500px] bg-[#060B18] overflow-hidden flex flex-col justify-end">
                    <Image
                      src="/assets/axiom-agegate-bpc157.png"
                      alt="Axiom One Research BPC-157 10 MG laboratory vials"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 470px"
                      className="object-cover object-center"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060B18]/90 via-[#060B18]/20 to-transparent" />

                    <div className="relative z-10 p-6 sm:p-8 select-none pointer-events-none flex flex-col items-start">
                      <span className="inline-block px-2.5 py-1 rounded-[4px] bg-[#2563EB]/30 border border-[#60A5FA]/40 text-[#BAE6FD] font-sans text-[10px] font-bold tracking-[0.18em] uppercase mb-2.5 backdrop-blur-sm">
                        Purity Guaranteed
                      </span>
                      <p className="font-butler text-3xl sm:text-[34px] font-normal tracking-tight text-white leading-none">
                        ≥99% HPLC
                      </p>
                      <p className="font-butler text-lg sm:text-xl font-normal tracking-tight text-slate-200 leading-tight mt-1">
                        Verified Every Lot
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Denied State */
                <motion.div
                  key="denied"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 sm:p-14 text-center max-w-lg mx-auto bg-[#0B1221]"
                >
                  <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-[#11192C] border border-white/15 flex items-center justify-center text-[#60A5FA]">
                    <Lock className="w-6 h-6" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-normal tracking-tight text-white mb-3 font-butler">
                    Access Restricted
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    You must be at least 21 years of age to access Axiom One Research and order
                    laboratory research compounds.
                  </p>

                  <button
                    type="button"
                    onClick={handleGoBack}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-sans text-xs font-bold uppercase tracking-[0.12em] transition-all cursor-pointer"
                  >
                    Go Back
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
