"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import AxiomLogo from "@/components/icons/AxiomLogo";

interface AuthShellProps {
  mode?: "signin" | "signup" | "recovery";
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: string;
  footerText?: string;
  footerLinkText?: string;
  footerLinkHref?: string;
  showcaseImage?: string;
  showcaseTitle?: React.ReactNode;
  showcaseSubtitle?: string;
  children: React.ReactNode;
}

export default function AuthShell({
  mode = "signin",
  title,
  subtitle,
  footerText,
  footerLinkText,
  footerLinkHref,
  showcaseImage = "/assets/axiom-auth-bg.jpg",
  children,
}: AuthShellProps) {
  const isTabbed = mode === "signin" || mode === "signup";
  const isSignIn = mode === "signin";

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center md:justify-start p-4 sm:p-6 md:pl-8 lg:pl-14 xl:pl-20 overflow-hidden select-none bg-[#0B162C] font-caviar">
      {/* FULLSCREEN BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Image
          src={showcaseImage}
          alt="Axiom One Research Retatrutide 10 MG on coastal rocks"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center md:object-right pointer-events-none opacity-85"
        />
        <div className="absolute inset-0 bg-[#060B18]/35 pointer-events-none" />
        <div className="hidden md:block absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-[#060B18]/75 via-[#060B18]/35 to-transparent pointer-events-none" />
      </div>

      {/* Back to Home Button */}
      <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-[4px] bg-[#060B18]/80 backdrop-blur-md hover:bg-[#2563EB] border border-white/20 text-xs font-bold uppercase tracking-wider text-white transition-all shadow-md group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to site</span>
        </Link>
      </div>

      {/* FLOATING FROSTED CARD */}
      <div className="relative z-20 w-full max-w-[420px] rounded-2xl bg-[#14171D]/78 backdrop-blur-2xl border border-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.55)] p-6 sm:p-9 text-white">
        
        {/* Top Center: Axiom One Logo */}
        <div className="flex justify-center mb-6">
          <Link
            href="/"
            aria-label="Axiom One Research — Home"
            className="transition-transform hover:scale-105 active:scale-95"
          >
            <AxiomLogo showText={false} variant="light" />
          </Link>
        </div>

        {/* Tab Switcher: "Sign In" | "Sign Up" */}
        {isTabbed ? (
          <div className="grid grid-cols-2 border-b border-white/10 mb-6 text-center text-sm font-medium">
            <Link
              href="/login"
              className={`pb-3 relative transition-colors ${
                isSignIn
                  ? "text-white font-semibold"
                  : "text-white/45 hover:text-white/80"
              }`}
            >
              <span>Sign In</span>
              {isSignIn && (
                <span className="absolute bottom-0 inset-x-3 h-[2px] bg-[#2563EB] rounded-full" />
              )}
            </Link>
            <Link
              href="/register"
              className={`pb-3 relative transition-colors ${
                !isSignIn
                  ? "text-white font-semibold"
                  : "text-white/45 hover:text-white/80"
              }`}
            >
              <span>Sign Up</span>
              {!isSignIn && (
                <span className="absolute bottom-0 inset-x-3 h-[2px] bg-[#2563EB] rounded-full" />
              )}
            </Link>
          </div>
        ) : (
          <div className="text-center mb-6">
            {title && (
              <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-1.5">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Form Body */}
        {children}

        {/* Footer Prompt */}
        {footerText && footerLinkHref && footerLinkText && (
          <div className="mt-6 pt-2 text-center text-xs text-white/50">
            <span>{footerText}</span>{" "}
            <Link
              href={footerLinkHref}
              className="font-semibold text-white hover:underline transition-colors"
            >
              {footerLinkText}
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
