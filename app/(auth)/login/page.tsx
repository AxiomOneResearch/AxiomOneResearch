"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { AlertCircle, ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";

function GoogleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v2.98h3.89c2.28-2.1 3.53-5.2 3.53-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.92l-3.89-2.98c-1.08.72-2.45 1.15-4.04 1.15-3.11 0-5.74-2.1-6.68-4.92H1.3v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.32 14.33A7.2 7.2 0 0 1 4.9 12c0-.81.14-1.6.4-2.33V6.58H1.3A11.98 11.98 0 0 0 0 12c0 1.93.46 3.76 1.3 5.42l4.02-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.35.61 4.6 1.8l3.45-3.45C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.3 6.58l4.02 3.09c.94-2.82 3.57-4.92 6.68-4.92z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password. Please try again.");
        setIsSubmitting(false);
        return;
      }

      router.push("/account");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-[#FFFFFF] font-caviar flex items-center justify-center p-4 sm:p-8 md:p-12 select-none">
      {/* Subtle Top-Left Return Link */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-8 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-[4px] bg-[#F4F6F5] hover:bg-white border border-stone-300 text-xs font-bold uppercase tracking-wider text-[#466053] transition-all shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to site</span>
        </Link>
      </div>

      {/* Centered Split-Card Container */}
      <div className="w-full max-w-[900px] min-h-[560px] rounded-xl overflow-hidden bg-[#F4F6F5] border border-stone-300 shadow-[0_24px_65px_-18px_rgba(7,20,43,0.22)] grid grid-cols-1 md:grid-cols-2">
        {/* Left Half: Axiom One Deep Navy Showcase */}
        <div className="relative min-h-[240px] md:min-h-[560px] w-full overflow-hidden bg-[#466053]">
          <Image
            src="/login-showcase.jpg"
            alt="Axiom One Research laboratory"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 450px"
            className="object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#466053]/80 via-[#466053]/40 to-[#466053]/75 pointer-events-none"
          />
          <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 py-12 text-center">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#60A5FA] mb-2">
              AXIOM ONE RESEARCH
            </span>
            <span className="font-butler text-white text-2xl sm:text-3xl font-normal tracking-wide">
              WELCOME
            </span>
          </div>
        </div>

        {/* Right Half: Minimalist Underline Login Form */}
        <div className="bg-[#F4F6F5] px-8 sm:px-12 md:px-14 py-10 sm:py-12 flex flex-col justify-between">
          <div className="my-auto w-full max-w-[300px] mx-auto">
            <h1 className="font-butler text-center text-3xl sm:text-[32px] font-normal tracking-tight text-[#466053] mb-10">
              Login
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-md bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                  <span>{error}</span>
                </div>
              )}

              {/* Email (Underline Style) */}
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full bg-transparent border-0 border-b border-stone-300 focus:border-[#7C9A82] py-2 text-base sm:text-sm text-[#466053] placeholder:text-slate-400 focus:outline-none transition-colors"
                />
              </div>

              {/* Password + Inline Forgot Password (Underline Style) */}
              <div className="relative">
                <label htmlFor="password" className="sr-only">
                  Password
                </label>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-transparent border-0 border-b border-stone-300 focus:border-[#7C9A82] py-2 pr-36 text-base sm:text-sm text-[#466053] placeholder:text-slate-400 focus:outline-none transition-colors"
                />
                <div className="absolute right-0 bottom-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-[#466053] transition-colors p-0.5 cursor-pointer"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <Link
                    href="/forgot-password"
                    className="text-[11px] font-bold text-[#7C9A82] hover:underline whitespace-nowrap"
                  >
                    Forgot password?
                  </Link>
                </div>
              </div>

              {/* Primary Deep Navy Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-8 py-3.5 px-6 rounded-[4px] bg-[#466053] hover:bg-[#374D42] active:scale-[0.99] disabled:opacity-60 text-white font-bold text-xs uppercase tracking-[0.14em] transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>

            {/* Compact Google OAuth Option */}
            <div className="mt-6">
              <div className="relative flex items-center justify-center mb-4">
                <div className="w-full border-t border-[#466053]/10" />
                <span className="bg-white px-2.5 text-[11px] text-[#8A827A] whitespace-nowrap">
                  or
                </span>
                <div className="w-full border-t border-[#466053]/10" />
              </div>

              <button
                type="button"
                onClick={() => signIn("google", { callbackUrl: "/account" })}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[4px] border border-stone-300 hover:border-[#466053] bg-white hover:bg-stone-50 text-xs font-semibold text-[#466053] transition-all cursor-pointer"
              >
                <GoogleIcon className="w-3.5 h-3.5" />
                <span>Continue with Google</span>
              </button>
            </div>
          </div>

          {/* Bottom Footer Link */}
          <p className="text-center text-xs text-slate-600 pt-8">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-[#7C9A82] hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
