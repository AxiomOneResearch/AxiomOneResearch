import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import MilitaryDiscountSection from "@/components/MilitaryDiscountSection";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Military & Veteran Discount | Amino Based";
const DESCRIPTION =
  "Active duty, reserve, and veteran researchers get 30% off with a verified Military ID. Submit your verification to receive a one-time discount code.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/military-discount` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/military-discount`,
    siteName: "Amino Based",
    type: "website",
    images: [{ url: `${siteUrl}/email/welcome-hero-amino.jpg` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/email/welcome-hero-amino.jpg`],
  },
};

export default function MilitaryDiscountPage() {
  return (
    // data-clarity-mask is in the INITIAL HTML. The route is now excluded, so a
    // visitor landing here directly is never recorded at all — but the footer,
    // the nav and MilitaryDiscountBanner all link here, and those are
    // client-side navigations that leave an already-running recorder in place.
    // The form below collects a full name, an email and a military/veteran ID,
    // and renders the chosen file's NAME as page text, which Clarity's input
    // masking would not cover. Masked at the root because an excluded route has
    // no recording value left to preserve, so over-masking is the safe side.
    <main className="min-h-screen bg-[#FFFFFF] text-[#466053] font-caviar" data-clarity-mask="true">
      {/* Hero */}
      <section className="relative bg-[#F4F6F5] overflow-hidden pt-10 sm:pt-14 pb-14 px-6 md:px-12 lg:px-24 border-b border-stone-300/80">
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* Wayfinding Breadcrumbs */}
          <div className="flex justify-center mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Military & Veteran Verification" },
              ]}
            />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 mb-6 rounded-[4px] bg-[#466053] text-white text-[11px] font-bold uppercase tracking-[0.16em]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#60A5FA]" />
            Honoring Our Heroes
          </div>

          <h1 className="font-butler font-normal text-4xl md:text-6xl text-[#466053] leading-[1.12] mb-6">
            Military &amp; Veteran Discount
          </h1>

          <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            Active duty, reserve, and veteran researchers receive 30% off with a
            verified Military ID. Submit a photo of your ID below and our team
            will review it and email you a one-time discount code.
          </p>
        </div>
      </section>

      <MilitaryDiscountSection showForm={true} />

      <Footer />
    </main>
  );
}
