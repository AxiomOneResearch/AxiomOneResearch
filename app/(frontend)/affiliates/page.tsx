import Link from "next/link";
import { getPayload } from "payload";
import config from "@payload-config";
import {
  AlertTriangle,
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  Clock,
  DollarSign,
  FlaskConical,
  LineChart,
  LogIn,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { getPayloadUser } from "@/lib/auth/getPayloadUser";
import { getAffiliateForUser } from "@/lib/affiliate/getAffiliateForUser";
import type { AffiliateSettings } from "@/lib/types/affiliate";
import ApplyForm from "@/components/affiliates/ApplyForm";
import AffiliateBenefitsSection from "@/components/affiliates/AffiliateBenefitsSection";
import AboutPageAnimator from "@/components/about/AboutPageAnimator";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import { siteUrl } from "@/lib/siteUrl";

const PAGE_URL = `${siteUrl}/affiliates`;
const TITLE = "Peptide Affiliate Program | 10% Commission | Axiom One Research";
const DESCRIPTION =
  "Earn 10% commission promoting research-grade peptides. 30-day cookie, dual link and code tracking, $50 minimum payout, paid monthly. Apply free in minutes.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Peptide Affiliate Program | Axiom One Research",
    description:
      "Earn 10% commission with a 30-day cookie, dual link and code attribution, a $50 minimum payout and monthly payments. Research use only positioning throughout.",
    url: PAGE_URL,
    siteName: "Axiom One Research",
    type: "website",
    images: [{ url: `${siteUrl}/assets/axiom-affiliate-hero.jpg` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/axiom-affiliate-hero.jpg`],
  },
};

export const dynamic = "force-dynamic";

async function getAffiliateSettings(): Promise<AffiliateSettings> {
  const fallback: AffiliateSettings = {
    defaultCommissionRate: 10,
    defaultCommissionType: "percentage",
    defaultCookieDurationDays: 30,
    defaultPendingPeriodDays: 14,
    defaultMinimumPayoutThreshold: 50,
    defaultCommissionOn: "subtotal_after_coupon",
  };
  try {
    const payload = await getPayload({ config });
    const settings = await payload.findGlobal({ slug: "affiliate-settings" });
    return (settings as unknown as AffiliateSettings) ?? fallback;
  } catch (err) {
    console.error("Failed to load affiliate settings:", err);
    return fallback;
  }
}

const processSteps = [
  {
    number: "01",
    title: "Apply For Approval",
    description:
      "Submit the verified application form. There is no fee and no minimum follower requirement. We review each application against our Research Use Only content standards.",
  },
  {
    number: "02",
    title: "Receive Link & Code",
    description:
      "Upon approval, your partner portal issues an authenticated referral link and custom discount code. Both track independently and activate immediately.",
  },
  {
    number: "03",
    title: "Publish Compliant Content",
    description:
      "Share with your scientific readers, laboratory subscribers, or academic network. Official product photography and purity data sheets are provided.",
  },
  {
    number: "04",
    title: "Automated Monthly Payouts",
    description:
      "Commissions accrue in real time as orders settle. Once your balance clears the threshold, payments disburse automatically each month.",
  },
];

const purposeFeatures = [
  {
    icon: TrendingUp,
    title: "Commission On Every Qualified Sale",
    description: "Earn predictable revenue on every verified peptide order, backed by solid-phase synthesis quality.",
  },
  {
    icon: BadgePercent,
    title: "Audience Discount Incentive",
    description: "Referred laboratory customers receive checkout savings, making your referral naturally compelling.",
  },
  {
    icon: LineChart,
    title: "Real-Time Analytical Tracking",
    description: "Observe real-time impressions, conversions, and settled commissions directly within your dashboard.",
  },
  {
    icon: DollarSign,
    title: "Reliable Monthly Disbursements",
    description: "Cleared balances are paid on an orderly monthly schedule with full reporting transparency.",
  },
];

const prohibitedPractices = [
  "No medical, therapeutic, diagnostic, or human-use claims regarding any research peptide",
  "No athletic performance enhancement, cosmetic, or weight-loss outcome framing",
  "No PPC bidding on “Axiom One” or trademarked brand terms in paid search",
  "No unauthorized alteration of the Axiom One Research seal, logos, or Certificate of Analysis files",
  "No therapeutic promises, health claims, or consumer ingestion recommendations",
  "No deceptive income representations or multi-tier recruitment tactics",
];

const contentStandards = [
  "Maintain an analytical, scientific tone strictly aligned with Research Use Only (RUO) standards",
  "Prominently disclose the affiliate relationship in accordance with FTC endorsement rules",
  "Direct traffic exclusively to active catalog items and lot-verified compound URLs",
  "Consistently reiterate that compounds are intended solely for in-vitro laboratory investigation",
  "Utilize only verified marketing materials and analytical documentation provided in your portal",
];

function buildJsonLd(
  settings: AffiliateSettings,
  commissionLabel: string,
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        inLanguage: "en-US",
        breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Affiliate Program", item: PAGE_URL },
        ],
      },
      {
        "@type": "HowTo",
        "@id": `${PAGE_URL}#howto`,
        name: "How to join the Axiom One Research affiliate program",
        description:
          "The four steps to join the Axiom One Research peptide affiliate program, from application through to monthly commission payout.",
        step: processSteps.map((step, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: step.title,
          text: step.description,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "What commission rate does the Axiom One Research affiliate program pay?",
            acceptedAnswer: {
              "@type": "Answer",
              text: `${commissionLabel} of order value on every qualifying sale, with no cap and no tiering. We track referrals through both your referral link, which carries a ${settings.defaultCookieDurationDays}-day cookie, and your personal discount code, which has no expiry.`,
            },
          },
          ...faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        ],
      },
    ],
  };
}

export default async function AffiliatesPage() {
  const [user, settings] = await Promise.all([getPayloadUser(), getAffiliateSettings()]);
  const affiliate = user ? await getAffiliateForUser(user.id) : null;

  const isPercentage = settings.defaultCommissionType === "percentage";
  const commissionLabel = isPercentage
    ? `${settings.defaultCommissionRate}%`
    : `$${settings.defaultCommissionRate}`;

  const avgOrder = 150;
  const perReferralCommission = isPercentage
    ? (avgOrder * settings.defaultCommissionRate) / 100
    : settings.defaultCommissionRate;

  const faqs = [
    {
      question: "How does the Axiom One Research partner program work?",
      answer: `You apply, undergo content review, and receive your verified tracking link and custom coupon code. When researchers order within your ${settings.defaultCookieDurationDays}-day cookie window, you earn ${commissionLabel} commission.`,
    },
    {
      question: "How are commission disbursements processed?",
      answer: `Approved earnings are disbursed on a monthly cadence once your cleared balance reaches $${settings.defaultMinimumPayoutThreshold}, paid directly through your preferred payment option in the dashboard.`,
    },
    {
      question: "How long is the conversion holding window?",
      answer: `Referrals remain pending for ${settings.defaultPendingPeriodDays} days after delivery to accommodate returns or order adjustments, after which they are verified and included in the next monthly distribution.`,
    },
    {
      question: "Are scientific educators and boutique blogs eligible?",
      answer:
        "Yes. We welcome academic publishers, biochemistry newsletter writers, scientific podcasters, and analytical research portals. We review for scientific integrity and RUO compliance rather than raw follower count.",
    },
    {
      question: "How does dual attribution link and coupon tracking function?",
      answer:
        "Our attribution system monitors clicks via cookie and tracks custom coupon codes independently, ensuring you receive full credit whether a customer clicks your link or enters your code at checkout.",
    },
    {
      question: "What is the cookie attribution duration?",
      answer: `Your referral tracking link features a ${settings.defaultCookieDurationDays}-day persistent cookie window, ensuring that returning laboratory buyers within that month-long timeframe credit your account.`,
    },
    {
      question: "Can affiliates offer exclusive audience discount codes?",
      answer:
        "Yes. Every accepted partner is issued a personalized promotional discount code that gives referred researchers a discount while securing your attribution.",
    },
    {
      question: "How is attribution resolved when multiple channels interact?",
      answer:
        "Attribution defaults to the direct coupon code entered at purchase. If no code is entered, the active referral link cookie within the 30-day window receives the commission.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#060B18] text-white font-caviar pt-10 sm:pt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(settings, commissionLabel, faqs)) }}
      />

      <AboutPageAnimator>
        {/* ========================================================= */}
        {/* 1. HERO SECTION                                           */}
        {/* ========================================================= */}
        <section className="px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <Breadcrumbs
                items={[
                  { label: "Home", href: "/" },
                  { label: "Affiliate Program" },
                ]}
              />
            </div>

            <div className="about-fade inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-[#93C5FD] text-xs font-bold uppercase tracking-[0.14em] mb-6">
              <ShieldCheck className="w-4 h-4 text-[#60A5FA] shrink-0" />
              <span>Axiom One Research Partner Network</span>
            </div>

            <h1 className="about-fade font-butler text-4xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.08] mb-5">
              Peptide Research <span className="italic text-[#60A5FA]">Affiliate Program</span>
            </h1>

            <p className="about-fade text-slate-300 text-sm sm:text-base md:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
              Partner with a verified United States peptide synthesis supplier. Earn{" "}
              <strong className="text-white font-bold">{commissionLabel} commission</strong> on every
              qualifying referral of{" "}
              <Link href="/shop" className="text-[#60A5FA] font-semibold underline underline-offset-4 hover:text-white">
                ≥99% HPLC verified research peptides
              </Link>
              . Dual attribution tracks both your {settings.defaultCookieDurationDays}-day link and indefinite
              discount code.
            </p>

            <div className="about-fade flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
              <Link
                href="#apply"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-[4px] bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-[0_8px_24px_rgba(37,99,235,0.32)] group"
              >
                <span>Apply to the Program</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[4px] bg-[#181C24] hover:border-[#2563EB] text-white border border-white/15 text-xs sm:text-sm font-semibold transition-all"
              >
                <FlaskConical className="w-4 h-4 text-[#60A5FA]" />
                <span>Explore Research Catalog</span>
              </Link>
            </div>

            <div className="about-fade flex flex-wrap items-center justify-center gap-2.5 text-[11px] font-semibold text-slate-200 uppercase tracking-wider">
              <span className="px-3 py-1.5 rounded-full bg-[#181C24] border border-white/15">
                {commissionLabel} Commission
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#181C24] border border-white/15">
                {settings.defaultCookieDurationDays}-Day Cookie
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#181C24] border border-white/15">
                Dual Link + Code Tracking
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#181C24] border border-white/15">
                ${settings.defaultMinimumPayoutThreshold} Low Payout
              </span>
              <span className="px-3 py-1.5 rounded-full bg-[#181C24] border border-white/15">
                Monthly Disbursements
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. GENERATED HERO VISUAL BANNER                           */}
        {/* ========================================================= */}
        <section className="px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
          <div className="about-fade max-w-6xl mx-auto relative rounded-2xl overflow-hidden border border-white/15 bg-[#0A1120] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            <img
              src="/assets/axiom-affiliate-hero.jpg"
              alt="Axiom One Research crystal-clear peptide vials and HPLC analytical spectrum"
              className="w-full h-[260px] sm:h-[360px] lg:h-[440px] object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060B18]/85 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
              <span className="px-3.5 py-1.5 rounded-[4px] bg-[#060B18]/85 backdrop-blur-md border border-white/15 text-[11px] font-bold uppercase tracking-wider text-[#93C5FD]">
                US Synthesized · ≥99% Purity Benchmarked
              </span>
              <span className="px-3.5 py-1.5 rounded-[4px] bg-[#060B18]/85 backdrop-blur-md border border-white/15 text-[11px] font-bold uppercase tracking-wider text-slate-200">
                Lot-Matched COAs Included
              </span>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. PROGRAM ADVANTAGES (4 CARDS)                           */}
        {/* ========================================================= */}
        <AffiliateBenefitsSection
          cookieDurationDays={settings.defaultCookieDurationDays}
          minimumPayoutThreshold={settings.defaultMinimumPayoutThreshold}
        />

        {/* ========================================================= */}
        {/* 4. PROGRAM TERMS AT A GLANCE                              */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#060B18]">
          <div className="about-fade max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#60A5FA] mb-2">
                Operational Overview
              </div>
              <h2 className="text-3xl md:text-4xl font-butler font-normal text-white tracking-tight mb-3">
                Program Terms at a Glance
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                Clear and transparent guidelines for academic publishers, scientific creators, and laboratory affiliates.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/15 bg-[#181C24] shadow-[0_18px_45px_rgba(0,0,0,0.3)]">
              <table className="w-full text-left text-sm">
                <tbody>
                  {[
                    ["Commission rate", `${commissionLabel} of order subtotal on every qualifying referral`],
                    ["Earnings cap", "None — unlimited scaling on high-volume laboratory orders"],
                    ["Cookie duration", `${settings.defaultCookieDurationDays} calendar days from initial referral click`],
                    ["Attribution model", "Independent referral link and coupon code tracking"],
                    ["Code expiration", "None — your custom discount code remains active indefinitely"],
                    ["Audience discount", "Referred buyers receive checkout savings automatically"],
                    ["Minimum payout threshold", `$${settings.defaultMinimumPayoutThreshold} minimum balance for release`],
                    ["Payout schedule", "Monthly automatic disbursements"],
                    ["Cost to join", "100% Free — no membership or software charges"],
                    ["Audience size requirement", "None — applications are evaluated on content compliance and fit"],
                    ["Review process", "Manual review by scientific partnership team against RUO criteria"],
                    ["Approved channels", "Research blogs, newsletters, academic portals, podcasts, laboratory communities"],
                    ["Prohibited promotion", "Human consumption claims, medical/diagnostic advice, branded PPC bidding"],
                  ].map(([term, detail], i) => (
                    <tr key={term} className={i % 2 === 1 ? "bg-[#0A1120]/50" : undefined}>
                      <th
                        scope="row"
                        className="px-6 py-4 font-bold text-white align-top whitespace-nowrap border-b border-white/10 text-xs sm:text-sm"
                      >
                        {term}
                      </th>
                      <td className="px-6 py-4 text-slate-300 align-top border-b border-white/10 text-xs sm:text-sm">
                        {detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 5. PARTNER SHOWCASE WITH GENERATED COLD-CHAIN LAB IMAGE   */}
        {/* ========================================================= */}
        <section className="bg-[#0A1120] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-white/10">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-[#93C5FD] text-[11px] font-bold uppercase tracking-[0.14em]">
                Built for Scientific Authority
              </div>
              <h2 className="font-butler text-3xl sm:text-4xl font-normal text-white leading-tight">
                Institutional Cold-Chain Standards Your Audience Can Verify
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Every Axiom One Research compound ships lyophilized under vacuum with batch-matched RP-HPLC and LC-MS Certificates of Analysis—giving scientific educators verifiable data rather than marketing hype.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {purposeFeatures.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#181C24] border border-white/15 p-5 space-y-2"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#060B18] border border-blue-400/25 flex items-center justify-center text-[#60A5FA]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="text-sm font-bold text-white">{item.title}</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#060B18] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <img
                  src="/assets/axiom-affiliate-partner.jpg"
                  alt="Chilled stainless-steel analytical workstation with peptide vial racks"
                  className="w-full h-[320px] sm:h-[420px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060B18]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs">
                  <span className="text-white font-semibold">Cold-Chain Lyophilized Fulfillment</span>
                  <span className="text-[#60A5FA] font-bold uppercase tracking-wider">US Direct</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 6. 4-STEP PROCESS                                         */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#060B18]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#60A5FA] mb-2">
                Onboarding Workflow
              </p>
              <h2 className="font-butler text-3xl sm:text-4xl font-normal text-white">
                How the Partnership Works
              </h2>
            </div>

            <div className="about-stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step) => (
                <div
                  key={step.number}
                  className="about-stagger-item bg-[#181C24] border border-white/15 hover:border-[#2563EB]/60 rounded-2xl p-6 transition-colors flex flex-col gap-3"
                >
                  <span className="font-butler text-3xl text-[#60A5FA]">{step.number}</span>
                  <h3 className="text-base font-bold text-white">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 7. COMMISSION PROJECTION PREVIEW                          */}
        {/* ========================================================= */}
        <section className="bg-[#0A1120] py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-white/10">
          <div className="max-w-5xl mx-auto rounded-2xl bg-[#181C24] border border-white/15 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#60A5FA]">
                Transparent Payout Math
              </p>
              <h2 className="font-butler text-2xl sm:text-3xl font-normal text-white">
                Estimated Monthly Earnings
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                At {commissionLabel} per qualifying order (illustrative ${avgOrder} average laboratory order = ${perReferralCommission.toFixed(2)} earned per referral):
              </p>
            </div>
            <div className="lg:col-span-6 space-y-2.5">
              {[
                { referrals: "10 monthly orders", total: (perReferralCommission * 10).toFixed(0) },
                { referrals: "25 monthly orders", total: (perReferralCommission * 25).toFixed(0) },
                { referrals: "50 monthly orders", total: (perReferralCommission * 50).toFixed(0) },
              ].map((tier) => (
                <div
                  key={tier.referrals}
                  className="flex justify-between items-center px-4 py-3 rounded-xl bg-[#060B18] border border-white/10 text-xs sm:text-sm"
                >
                  <span className="text-slate-300">{tier.referrals}</span>
                  <span className="font-bold text-[#60A5FA]">${tier.total} / mo</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 8. COMPLIANCE STANDARDS & PROHIBITED PRACTICES            */}
        {/* ========================================================= */}
        <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#060B18]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="about-stagger-item bg-[#181C24] rounded-2xl p-7 sm:p-8 border border-white/15 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-[#60A5FA]">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
                    Approved Standards
                  </p>
                  <h3 className="font-butler text-2xl text-white">Required Partner Guidelines</h3>
                </div>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {contentStandards.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-stagger-item bg-[#181C24] rounded-2xl p-7 sm:p-8 border border-white/15 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-500/15 border border-red-400/30 flex items-center justify-center text-red-400">
                  <XCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-red-400">
                    Strict Compliance
                  </p>
                  <h3 className="font-butler text-2xl text-white">Prohibited Practices</h3>
                </div>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {prohibitedPractices.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 9. PARTNER APPLICATION SECTION                            */}
        {/* ========================================================= */}
        <section id="apply" className="bg-[#0A1120] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10 scroll-mt-24">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#60A5FA] mb-2">
                Join the Network
              </div>
              <h2 className="about-fade font-butler text-3xl sm:text-4xl text-white font-normal tracking-tight mb-4">
                Apply to the Partner Program
              </h2>
              <p className="about-fade text-slate-300 text-sm md:text-base leading-relaxed mb-8">
                Applications take approximately 2–3 minutes. If your readership values analytical purity (≥99% HPLC)
                and you represent compounds within rigorous RUO standards, we invite you to apply.
              </p>

              <div className="about-stagger grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="about-stagger-item bg-[#181C24] border border-white/15 rounded-2xl p-4 text-center">
                  <BadgePercent className="w-5 h-5 text-[#60A5FA] mx-auto mb-1.5" />
                  <div className="font-butler text-2xl font-normal text-white">{commissionLabel}</div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">Commission</p>
                </div>
                <div className="about-stagger-item bg-[#181C24] border border-white/15 rounded-2xl p-4 text-center">
                  <Clock className="w-5 h-5 text-[#60A5FA] mx-auto mb-1.5" />
                  <div className="font-butler text-2xl font-normal text-white">
                    {settings.defaultCookieDurationDays}d
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">Cookie</p>
                </div>
                <div className="about-stagger-item bg-[#181C24] border border-white/15 rounded-2xl p-4 text-center">
                  <DollarSign className="w-5 h-5 text-[#60A5FA] mx-auto mb-1.5" />
                  <div className="font-butler text-2xl font-normal text-white">
                    ${settings.defaultMinimumPayoutThreshold}
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">Min Payout</p>
                </div>
              </div>
            </div>

            <div className="about-fade bg-[#181C24] border border-white/15 rounded-2xl p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
              {!user && (
                <div className="text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-[#60A5FA] mx-auto mb-4">
                    <LogIn className="w-6 h-6" />
                  </div>
                  <h3 className="font-butler text-2xl text-white font-normal mb-2">
                    Create Account to Apply
                  </h3>
                  <p className="text-slate-300 text-sm mb-6 max-w-sm mx-auto leading-relaxed">
                    To link your application to an authenticated partner dashboard, please sign in or register a free
                    research account.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                      href="/register?callbackUrl=/affiliates"
                      className="px-6 py-3 rounded-[4px] text-xs font-bold uppercase tracking-wider text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-all shadow-[0_8px_20px_rgba(37,99,235,0.3)]"
                    >
                      Create Partner Account
                    </Link>
                    <Link
                      href="/login?callbackUrl=/affiliates"
                      className="px-6 py-3 rounded-[4px] text-xs font-semibold uppercase tracking-wider text-slate-200 bg-[#060B18] hover:border-[#2563EB] border border-white/15 transition-colors"
                    >
                      Sign In
                    </Link>
                  </div>
                </div>
              )}

              {user && affiliate && (
                <div className="text-center py-4">
                  <div className="w-14 h-14 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-[#60A5FA] mx-auto mb-4">
                    <LineChart className="w-6 h-6" />
                  </div>
                  <h3 className="font-butler text-2xl text-white font-normal mb-2">
                    {affiliate.status === "approved" ? "Active Partner Account" : "Application Under Review"}
                  </h3>
                  <p className="text-slate-300 text-sm mb-6 max-w-sm mx-auto">
                    {affiliate.status === "approved" &&
                      "Access your live partner dashboard to generate tracking links and inspect analytical conversions."}
                    {affiliate.status === "pending" &&
                      "Your partner application is currently undergoing manual review by our compliance team."}
                    {affiliate.status === "suspended" &&
                      "Your partner account is currently suspended. Please contact institutional support."}
                    {affiliate.status === "rejected" &&
                      "Your partner application was not approved for content compliance at this time."}
                  </p>
                  {affiliate.status === "approved" && (
                    <Link
                      href="/affiliates/dashboard"
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-[4px] text-xs font-bold uppercase tracking-wider text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-all shadow-[0_8px_20px_rgba(37,99,235,0.3)]"
                    >
                      <span>Open Partner Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}

              {user && !affiliate && (
                <>
                  <div className="mb-6 pb-4 border-b border-white/10">
                    <h3 className="font-butler text-2xl text-white font-normal">
                      Partner Application
                    </h3>
                    <p className="text-xs text-slate-300 mt-1">
                      Applying as <strong className="text-white">{user.email}</strong>
                    </p>
                  </div>
                  <ApplyForm />
                </>
              )}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 10. FAQ SECTION                                           */}
        {/* ========================================================= */}
        <FAQSection
          badgeText="Affiliate Program FAQ"
          title={
            <>
              Frequently Asked <span className="text-[#60A5FA] italic font-normal">Questions</span>
            </>
          }
          subtitle="Key details regarding commission attribution, monthly disbursements, and content compliance."
          faqs={faqs}
        />

        {/* ========================================================= */}
        {/* 11. COMPLIANCE & LEGAL NOTICE                             */}
        {/* ========================================================= */}
        <section className="bg-[#060B18] text-slate-300 py-10 px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="max-w-5xl mx-auto rounded-xl bg-[#181C24] border border-white/15 p-5 sm:p-6 flex items-start gap-3 text-xs leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-[#60A5FA] shrink-0 mt-0.5" />
            <p>
              <strong className="text-white uppercase mr-1.5">Research Use Only (RUO) Compliance:</strong>
              All compounds synthesized and distributed by Axiom One Research are intended solely for in-vitro laboratory research and analytical applications. Partners must refrain from making therapeutic, medical, diagnostic, or human consumption claims.
            </p>
          </div>
        </section>
      </AboutPageAnimator>

      <Footer />
    </main>
  );
}
