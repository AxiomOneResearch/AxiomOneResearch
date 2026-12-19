import { ShieldAlert } from "lucide-react";
import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Medical Disclaimer & RUO Compliance | Axiom One Research";
const DESCRIPTION =
  "Mandatory Research Use Only (RUO) notice: Axiom One Research compounds are supplied strictly for in-vitro laboratory research and never for human or veterinary use.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/medical-disclaimer` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/medical-disclaimer`,
    siteName: "Axiom One Research",
    type: "website",
    images: [{ url: `${siteUrl}/assets/axiom-og-sunlit-desk.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/axiom-og-sunlit-desk.png`],
  },
};

export default function MedicalDisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Compliance Notice"
      title="Medical Disclaimer"
      intro="Review this mandatory Research Use Only (RUO) compliance disclosure before browsing, ordering, or handling any analytical compounds supplied by Axiom One Research."
      lastUpdated="December 14, 2026"
    >
      {/* Prominent RUO Compliance Alert Box */}
      <div className="bg-[#E6E5E3] border border-[#1D4ED8]/25 rounded-xl p-5 sm:p-6 mb-10 not-prose">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#07142B] flex items-center justify-center shrink-0 text-[#60A5FA]">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-[#07142B] uppercase tracking-wider">
              Mandatory Research Use Only (RUO) Notice
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              Every peptide sequence, lyophilized compound, and analytical standard supplied by Axiom One Research is
              intended strictly for <strong>in-vitro laboratory research, cellular assays, receptor modeling, and
              chromatographic calibration</strong>. None of our materials are intended for clinical, medical, human, or
              veterinary use.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2>1. Strict Research Use Only (RUO) Classification</h2>
        <p>
          All materials distributed by Axiom One Research (&ldquo;the Company&rdquo;) are chemical research reagents
          supplied exclusively for <strong>in-vitro laboratory experimentation</strong>. They are{" "}
          <strong>not drugs, human medications, dietary supplements, cosmetics, foods, or compounded
          pharmaceuticals</strong> under Section 503A or 503B of the Federal Food, Drug, and Cosmetic Act.
        </p>
        <p>
          Under no circumstances may any Axiom One Research compound be administered to humans or animals via injection,
          ingestion, inhalation, topical application, or any other biological route.
        </p>
      </div>

      <div>
        <h2>2. No FDA Evaluation or Therapeutic Claims</h2>
        <p>
          Compounds, molecular descriptions, and technical summaries on this site have not been evaluated, cleared, or
          approved by the <strong>United States Food and Drug Administration (FDA)</strong>, the European Medicines
          Agency (EMA), or any other regulatory agency.
        </p>
        <p>
          Axiom One Research products are not intended to diagnose, treat, cure, mitigate, or prevent any disease,
          metabolic condition, or medical disorder.
        </p>
      </div>

      <div>
        <h2>3. Qualified Purchaser Warranties</h2>
        <p>
          Orders are restricted to qualified adults (&ge;21 years of age), university investigators, biotech
          laboratories, and contract research organizations (CROs). By purchasing, you affirm that:
        </p>
        <ul>
          <li>You possess the training and institutional authorization required to handle biochemical reagents safely.</li>
          <li>Your laboratory maintains proper engineering controls, fume hoods, eyewash stations, and waste disposal.</li>
          <li>You will never repackage, market, or resell Axiom One Research materials for consumer or clinical use.</li>
          <li>You accept full legal responsibility for complying with all biosafety and chemical-handling statutes.</li>
        </ul>
      </div>

      <div>
        <h2>4. Laboratory Handling &amp; Assumption of Risk</h2>
        <p>
          Biochemical reagents involve inherent handling hazards. Storage, reconstitution, and experimental protocols
          must be executed solely by trained personnel wearing appropriate <strong>Personal Protective Equipment
          (PPE)</strong>, including lab coats, nitrile gloves, and safety eyewear.
        </p>
        <p>
          The purchaser assumes complete responsibility for safe storage, containment, reconstitution, and regulatory
          disposal of all materials obtained from Axiom One Research.
        </p>
      </div>

      <div>
        <h2>5. Technical Literature Is Not Medical Advice</h2>
        <p>
          Nothing published on the Axiom One Research website, in our research articles, on Certificate of Analysis (COA)
          sheets, or in support correspondence constitutes medical, clinical, or dosing advice. Published molecular
          weights, sequences, and pathway summaries are provided strictly for academic and analytical reference.
        </p>
      </div>

      <div>
        <h2>6. Documentation &amp; Compliance Inquiries</h2>
        <p>
          If your institutional biosafety or compliance office requires Safety Data Sheets (SDS) or lot-specific HPLC/MS
          records, reach out via our <a href="/contact-us">Contact page</a> or email{" "}
          <strong>orders@axiomoneresearch.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
