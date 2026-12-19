"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import AxiomLogo from "@/components/icons/AxiomLogo";

const PRELOADER_SESSION_KEY = "axiom_preloader_seen";
export const PRELOADER_DONE_EVENT = "axiom:preloader-done";

function notifyPreloaderDone() {
  if (typeof window === "undefined") return;
  document.documentElement.dataset.preloader = "done";
  window.dispatchEvent(new Event(PRELOADER_DONE_EVENT));
}

export default function SitePreloader() {
  const [phase, setPhase] = useState<"fill" | "exit" | "done">("fill");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    try {
      const forcePlay =
        typeof window !== "undefined" && window.location.search.includes("preloader");
      const alreadySeen =
        typeof window !== "undefined" &&
        window.sessionStorage?.getItem(PRELOADER_SESSION_KEY) === "true";
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if ((!forcePlay && alreadySeen) || prefersReducedMotion) {
        setPhase("done");
        notifyPreloaderDone();
        return;
      }
    } catch {
      setPhase("done");
      notifyPreloaderDone();
      return;
    }

    document.documentElement.dataset.preloader = "active";
    document.body.style.overflow = "hidden";

    const tExit = setTimeout(() => {
      setPhase("exit");
    }, 1050);

    const tDone = setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
      try {
        window.sessionStorage?.setItem(PRELOADER_SESSION_KEY, "true");
      } catch {}
      notifyPreloaderDone();
    }, 1750);

    return () => {
      clearTimeout(tExit);
      clearTimeout(tDone);
      document.body.style.overflow = "";
    };
  }, []);

  const handleSkip = () => {
    setPhase("done");
    document.body.style.overflow = "";
    try {
      window.sessionStorage?.setItem(PRELOADER_SESSION_KEY, "true");
    } catch {}
    notifyPreloaderDone();
  };

  if (!mounted || phase === "done") return null;

  return (
    <motion.div
      id="site-preloader"
      onClick={handleSkip}
      initial={{ y: "0%" }}
      animate={{ y: phase === "exit" ? "-100%" : "0%" }}
      transition={{
        duration: 0.7,
        ease: [0.76, 0, 0.24, 1],
      }}
      className={`fixed inset-0 h-[100dvh] w-screen z-[9999999] bg-[#060B18] flex items-center justify-center select-none touch-none ${
        phase === "exit" ? "pointer-events-none" : "pointer-events-auto cursor-pointer"
      }`}
      aria-label="Axiom One Research Loading"
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{
          opacity: phase === "exit" ? 0 : 1,
          y: phase === "exit" ? -14 : 0,
        }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex flex-col items-center px-6"
      >
        {/* Architectural Emblem + Wordmark */}
        <div className="flex items-center gap-3.5">
          <AxiomLogo variant="light" showText={false} />
          <div className="flex flex-col">
            <span className="font-butler text-2xl sm:text-[28px] font-normal tracking-[0.04em] text-white leading-none">
              Axiom One
            </span>
            <span className="font-caviar text-[10px] font-semibold uppercase tracking-[0.34em] text-slate-400 mt-1.5 leading-none">
              Research
            </span>
          </div>
        </div>

        {/* Crisp 1px Hairline Progress Rule */}
        <div className="mt-6 w-44 sm:w-52 h-[1px] bg-white/10 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "left center" }}
            className="h-full w-full bg-[#2563EB]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
