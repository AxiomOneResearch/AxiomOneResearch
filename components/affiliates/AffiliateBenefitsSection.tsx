import { Activity, CheckCircle2, DollarSign, Link2, TrendingUp } from "lucide-react";

interface AffiliateBenefitsSectionProps {
  cookieDurationDays?: number;
  minimumPayoutThreshold?: number;
}

export default function AffiliateBenefitsSection({
  cookieDurationDays = 30,
  minimumPayoutThreshold = 50,
}: AffiliateBenefitsSectionProps) {
  const features = [
    {
      icon: <Link2 className="w-5 h-5 text-[#60A5FA]" />,
      topRightText: "LINK + COUPON\nCODE TRACKING",
      titleMain: "DUAL",
      titleMainColor: "text-white font-butler text-3xl mb-1",
      titleSub: "ATTRIBUTION: LINK AND CODE BOTH TRACKED",
      description: `Most programs track a referral link and nothing else. We track both independently — your link carries a ${cookieDurationDays}-day cookie, and your personal discount code earns credit whenever someone uses it, with no expiry.`,
      badges: ["LINK TRACKING", "CODE TRACKING", "NEVER MISS A SALE"],
    },
    {
      icon: <DollarSign className="w-5 h-5 text-[#60A5FA]" />,
      topRightText: "PAID ON EVERY\nQUALIFYING SALE",
      titleMain: `$${minimumPayoutThreshold}`,
      titleMainColor: "text-white font-butler text-4xl mb-1",
      titleSub: "LOW PAYOUT THRESHOLD",
      description: `A payout threshold decides whether you actually get paid or merely accrue an unreleased balance. Programs that set it at $100+ mean smaller scientific creators wait months. Ours is $${minimumPayoutThreshold}, disbursed monthly.`,
      badges: ["NO EARNINGS CAP", "MONTHLY PAYOUTS", "LOW THRESHOLD"],
    },
    {
      icon: <Activity className="w-5 h-5 text-[#60A5FA]" />,
      topRightText: "LIVE RESEARCH\nDASHBOARD",
      titleMain: "REAL-TIME",
      titleMainColor: "text-white font-butler text-3xl mb-1",
      titleSub: "LIVE DATA, NOT A MONTHLY REPORT",
      description:
        "Clicks, conversions, and pending commissions update in your dashboard as they happen, so you can see what is converting while your research content is actively being read.",
      badges: ["LIVE CLICKS", "CONVERSION RATE", "PENDING EARNINGS"],
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-[#60A5FA]" />,
      topRightText: "BUILT-IN AUDIENCE\nSAVINGS",
      titleMain: "HIGH",
      titleMainColor: "text-white font-butler text-3xl mb-1",
      titleSub: "A DISCOUNT YOUR AUDIENCE ACTUALLY USES",
      description:
        "Referred customers receive an authentic discount at checkout, so your recommendation delivers concrete laboratory value rather than just an empty tracking link.",
      badges: ["LOW FRICTION", "EASY SHARE", "BUILT TO CONVERT"],
    },
  ];

  return (
    <section className="bg-[#0A1120] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-[#93C5FD] text-[11px] font-bold uppercase tracking-[0.14em] mb-3">
            Program Advantages
          </div>
          <h2 className="about-fade text-3xl md:text-4xl lg:text-[42px] font-butler font-normal text-white tracking-tight">
            What Sets Our Partner Program Apart
          </h2>
          <p className="about-fade text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            Engineered specifically for scientific educators, biochemistry publishers, and peptide research communities.
          </p>
        </div>

        <div className="about-stagger grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="about-stagger-item bg-[#181C24] p-6 sm:p-8 rounded-2xl border border-white/15 hover:border-[#2563EB]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-[#060B18] border border-blue-400/25 rounded-xl">
                  {feature.icon}
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold tracking-[0.14em] text-[#93C5FD] uppercase whitespace-pre-line leading-tight block">
                    {feature.topRightText}
                  </span>
                </div>
              </div>

              <div className="mb-4">
                <h3 className={`tracking-tight ${feature.titleMainColor}`}>{feature.titleMain}</h3>
                <h4 className="text-sm sm:text-base font-bold text-[#60A5FA] tracking-wide leading-tight">
                  {feature.titleSub}
                </h4>
                <div className="w-10 h-0.5 bg-[#2563EB] mt-3 rounded-full" />
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {feature.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-white/10">
                {feature.badges.map((badge, bIdx) => (
                  <div
                    key={bIdx}
                    className="flex items-center gap-1.5 bg-[#060B18] px-2.5 py-1 rounded-full border border-white/10"
                  >
                    <CheckCircle2 className="w-3 h-3 text-[#60A5FA] shrink-0" />
                    <span className="text-[9px] font-bold text-slate-200 tracking-wider uppercase">
                      {badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
