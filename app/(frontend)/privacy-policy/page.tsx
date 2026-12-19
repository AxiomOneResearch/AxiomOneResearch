import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Privacy Policy | Axiom One Research";
const DESCRIPTION =
  "How Axiom One Research collects, safeguards, and processes researcher account records, order manifests, and site telemetry.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/privacy-policy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/privacy-policy`,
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

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Data Governance"
      title="Privacy Policy"
      intro="Axiom One Research protects the privacy of every laboratory, university department, and qualified investigator we serve. This policy outlines what data we collect, how it is used, and the safeguards applied across our platform."
      lastUpdated="December 14, 2026"
    >
      <div>
        <h2>1. Data Minimization Principle</h2>
        <p>
          As a United States supplier of research-grade peptide reagents, Axiom One Research collects only the records
          needed to verify researcher eligibility, dispatch insulated shipments, maintain lot-level traceability, and meet
          applicable regulatory obligations.
        </p>
      </div>

      <div>
        <h2>2. Categories of Information Collected</h2>
        <p>Depending on your activity on Axiom One Research, we may process the following records:</p>
        <ul>
          <li>
            <strong>Account &amp; Lab Profile:</strong> Full name, laboratory or academic affiliation, department, work
            email, telephone number, and hashed login credentials.
          </li>
          <li>
            <strong>Order &amp; Dispatch Records:</strong> Receiving lab address, billing contact, selected compound SKUs,
            vial sizes, and payment tokens. Card numbers are processed strictly by PCI-DSS Level 1 gateways and never
            reside on our servers.
          </li>
          <li>
            <strong>Technical &amp; COA Inquiries:</strong> Correspondence regarding batch Certificates of Analysis,
            cold-chain transit, and analytical documentation.
          </li>
          <li>
            <strong>Partner &amp; Affiliate Records:</strong> Payout preferences, tax documentation, referral attribution
            logs, and commission settlement statements.
          </li>
          <li>
            <strong>Session Telemetry:</strong> IP address, browser type, device category, referrer path, and essential
            cookies required for cart persistence and account authentication.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Purpose of Processing</h2>
        <p>Axiom One Research processes collected records solely for fulfillment, support, and compliance:</p>
        <ul>
          <li>Verifying minimum age eligibility (&ge;21 years) and laboratory purchaser status.</li>
          <li>Packing, labeling, and tracking cold-chain parcels from dispatch through delivery.</li>
          <li>Preserving lot chain-of-custody records and batch recall readiness.</li>
          <li>Attributing eligible affiliate referrals within the standard 30-day window.</li>
          <li>Screening against payment fraud, chargebacks, or unauthorized non-research orders.</li>
          <li>Delivering transactional receipts, carrier tracking links, and COA updates.</li>
        </ul>
      </div>

      <div>
        <h2>4. Cookies &amp; Measurement Tools</h2>
        <p>
          Axiom One Research uses browser cookies and local storage to support core storefront functionality and
          diagnose site performance:
        </p>
        <ul>
          <li>
            <strong>Essential Session Cookies:</strong> Maintain signed-in sessions, shopping cart items, and checkout
            state.
          </li>
          <li>
            <strong>Referral Storage:</strong> Stores partner referral codes for up to 30 days without tracking browsing
            activity on external domains.
          </li>
          <li>
            <strong>Diagnostics &amp; Analytics:</strong> We use the tools listed below to monitor reliability and layout
            usability. We do not sell data to third-party advertising networks.
          </li>
        </ul>
        <h3>Google Analytics</h3>
        <p>
          Google Analytics records page visits, traffic sources, and aggregate device metrics. Sensitive query strings—such
          as single-use order access tokens—are removed before URLs are logged.
        </p>
        <h3>Microsoft Clarity</h3>
        <p>
          Microsoft Clarity captures aggregate heatmaps and session replays to spot interface issues. Recorded sessions
          may capture:
        </p>
        <ul>
          <li>Visited pages and navigation paths.</li>
          <li>Pointer movement, clicks, taps, scroll depth, and session duration.</li>
          <li>Viewport size, browser, operating system, and approximate region.</li>
          <li>A returning-visitor identifier generated by Microsoft.</li>
        </ul>
        <p>
          Clarity is disabled entirely on account, checkout, order confirmation, login, registration, password-reset,
          admin, affiliate, and military verification routes, and sensitive fields are masked.
        </p>
      </div>

      <div>
        <h2>5. Limited Third-Party Sharing</h2>
        <p>
          <strong>Axiom One Research never sells, rents, or trades customer data.</strong> Information is shared only with
          essential service providers under strict confidentiality agreements:
        </p>
        <ul>
          <li>Express carriers (such as FedEx and UPS) solely for parcel routing and delivery.</li>
          <li>PCI-compliant payment processors for transaction authorization.</li>
          <li>Transactional email services for receipts, tracking alerts, and password resets.</li>
          <li>Law enforcement or regulators only when compelled by valid legal process.</li>
        </ul>
      </div>

      <div>
        <h2>6. Security &amp; Retention</h2>
        <p>
          All connections to Axiom One Research use 256-bit TLS encryption, role-based database controls, and
          multi-factor administrative access. Records are retained only as long as required for tax, audit, and batch
          traceability compliance.
        </p>
      </div>

      <div>
        <h2>7. Your Privacy Rights</h2>
        <p>Subject to applicable law (including CCPA/CPRA and GDPR), you may request:</p>
        <ul>
          <li>A copy of the personal records associated with your account.</li>
          <li>Correction of inaccurate contact or institutional shipping details.</li>
          <li>Account deletion, subject to mandatory retention for completed chemical orders.</li>
          <li>Unsubscribing from optional research updates at any time.</li>
        </ul>
        <p>
          To submit a privacy request, visit our <a href="/contact-us">Contact page</a> or email{" "}
          <strong>orders@axiomoneresearch.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
