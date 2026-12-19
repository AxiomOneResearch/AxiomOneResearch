import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Terms & Conditions | Axiom One Research";
const DESCRIPTION =
  "Terms governing access to Axiom One Research, researcher eligibility, Research Use Only (RUO) restrictions, payments, and liability.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/terms-and-conditions` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/terms-and-conditions`,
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

export default function TermsAndConditionsPage() {
  return (
    <LegalPageLayout
      eyebrow="Terms of Service"
      title="Terms & Conditions"
      intro="These Terms & Conditions govern all access, account registration, institutional purchasing, and use of research-grade compounds supplied by Axiom One Research."
      lastUpdated="December 14, 2026"
    >
      <div>
        <h2>1. Agreement to Terms</h2>
        <p>
          By accessing, registering on, or placing an order with Axiom One Research (&ldquo;we,&rdquo; &ldquo;our,&rdquo;
          or &ldquo;the Company&rdquo;), you (&ldquo;Purchaser,&rdquo; &ldquo;Researcher,&rdquo; or
          &ldquo;Institution&rdquo;) agree to be bound by these Terms &amp; Conditions. If you do not accept all terms
          below, you must exit this site and refrain from purchasing any materials.
        </p>
      </div>

      <div>
        <h2>2. Eligibility &amp; Research Use Only (RUO)</h2>
        <p>
          Axiom One Research supplies reagents strictly for controlled <em>in-vitro</em> laboratory research, academic
          assays, receptor binding studies, and analytical calibration. By placing an order, you warrant that:
        </p>
        <ul>
          <li>You are at least 21 years of age and legally competent to enter into binding agreements.</li>
          <li>
            You are a qualified researcher, laboratory technician, or accredited institution equipped with appropriate
            safety controls to handle biochemical reagents.
          </li>
          <li>
            All purchased compounds will be used exclusively for lawful laboratory experimentation and will never be
            administered to humans or animals, or used as drugs, foods, cosmetics, or diagnostics.
          </li>
          <li>
            You will comply with all local, state, federal, and international laws governing reagent possession and
            disposal.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Analytical Standards &amp; Batch COAs</h2>
        <p>
          Axiom One Research peptides are synthesized via solid-phase peptide synthesis (SPPS) and verified by
          reverse-phase HPLC (&ge;99.0% minimum purity threshold) and mass spectrometry (ESI-MS) for molecular weight
          confirmation.
        </p>
        <p>
          Batch-specific Certificates of Analysis are published in our Certificates directory. Purchasers remain
          responsible for validating compound suitability within their own experimental protocols.
        </p>
      </div>

      <div>
        <h2>4. Pricing &amp; Order Acceptance</h2>
        <p>
          Catalog prices are quoted in US Dollars ($USD) and are subject to change without notice. Automated order
          receipts confirm submission only and do not constitute final acceptance until compliance screening is complete.
        </p>
        <p>
          Axiom One Research reserves the right to cancel and refund any order at its sole discretion, including orders
          with unverified credentials, non-laboratory destinations, pricing errors, or suspected payment fraud.
        </p>
      </div>

      <div>
        <h2>5. Risk of Loss &amp; Inspection</h2>
        <p>
          Orders ship in temperature-buffered protective packaging. Title and risk of loss pass to the purchaser upon
          carrier handoff. You agree to inspect seals, vials, and lot numbers upon arrival and transfer items promptly to
          -20&deg;C storage.
        </p>
      </div>

      <div>
        <h2>6. Intellectual Property</h2>
        <p>
          All materials on this site—including analytical charts, calculator tools, technical articles, trademarks,
          imagery, and interface design—are the exclusive property of Axiom One Research. Automated scraping or
          unauthorized reproduction is strictly prohibited.
        </p>
      </div>

      <div>
        <h2>7. Affiliate &amp; Partner Compliance</h2>
        <p>
          Participants in the Axiom One Research Partner Program must adhere to FTC disclosure guidelines and Research
          Use Only (RUO) messaging rules. Any claim suggesting human clinical, therapeutic, or off-label use results in
          immediate termination and forfeiture of unpaid commissions.
        </p>
      </div>

      <div>
        <h2>8. Disclaimer of Warranties</h2>
        <p>
          All reagents, analytical documentation, and digital tools are provided strictly on an &ldquo;as is&rdquo; and
          &ldquo;as available&rdquo; basis. Axiom One Research disclaims all implied warranties, including
          merchantability, fitness for a specific experimental purpose, and non-infringement.
        </p>
      </div>

      <div>
        <h2>9. Limitation of Liability &amp; Indemnification</h2>
        <p>
          To the fullest extent permitted by law, Axiom One Research and its personnel shall not be liable for indirect,
          incidental, consequential, or punitive damages arising from storage, handling, or experimental outcomes. Total
          liability for any claim is capped at the purchase price paid for the specific lot at issue.
        </p>
        <p>
          You agree to indemnify and hold Axiom One Research harmless from any claims, losses, or legal expenses arising
          from misuse, unauthorized resale, or breach of these Terms.
        </p>
      </div>

      <div>
        <h2>10. Governing Law &amp; Severability</h2>
        <p>
          These Terms are governed by the laws of the United States and the state in which Axiom One Research operates,
          without regard to conflict-of-law principles. If any provision is held unenforceable, the remaining provisions
          remain in full force.
        </p>
      </div>
    </LegalPageLayout>
  );
}
