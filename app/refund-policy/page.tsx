import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Refund & Return Policy | Axiom One Research";
const DESCRIPTION =
  "Axiom One Research policy for transit-damaged replacements, unopened vial RMAs, pre-dispatch cancellations, and refund timelines.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/refund-policy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/refund-policy`,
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

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Order Assurance"
      title="Refund & Return Policy"
      intro="Lyophilized research reagents require uninterrupted cold-chain custody and intact tamper seals. Axiom One Research maintains strict standards for returns, replacements, and order cancellations."
      lastUpdated="December 14, 2026"
    >
      <div>
        <h2>1. Seal Integrity &amp; Custody</h2>
        <p>
          Axiom One Research supplies analytical reagents solely for laboratory research. Once a vial leaves our
          facility, external handling or temperature exposure can compromise sterility and lot reliability. For this
          reason, <strong>opened, unsealed, or reconstituted vials are never eligible for return</strong>.
        </p>
        <p>
          This policy guarantees that every vial shipped from our inventory is freshly synthesized and never restocked
          from an uncontrolled environment.
        </p>
      </div>

      <div>
        <h2>2. Damaged or Incorrect Shipments (7-Day Guarantee)</h2>
        <p>
          If a parcel arrives with broken glass, compromised crimp seals, missing vials, or an item differing from your
          order manifest, Axiom One Research will provide a free replacement or full refund:
        </p>
        <ul>
          <li>
            <strong>Reporting Window:</strong> Contact our support team within <strong>7 calendar days</strong> of
            delivery via our <a href="/contact-us">Contact page</a>.
          </li>
          <li>
            <strong>Photo Evidence:</strong> Include your order number, a brief note, and clear photos of the outer box,
            affected vial(s), and printed batch label.
          </li>
          <li>
            <strong>Resolution:</strong> Once verified, we will ship an expedited replacement at no charge or refund 100%
            to your original payment method.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Unopened Vial Returns &amp; RMA (14-Day Window)</h2>
        <p>Unopened orders placed in error may qualify for return under the following conditions:</p>
        <ul>
          <li>The return request is submitted within <strong>14 calendar days</strong> of courier delivery.</li>
          <li>
            All vials remain factory-sealed with intact tamper-evident caps, unpunctured stoppers, and original
            insulated packaging.
          </li>
          <li>
            An approved <strong>Return Merchandise Authorization (RMA)</strong> number is issued before shipping. Parcels
            returned without an RMA cannot be processed.
          </li>
          <li>
            Approved unopened returns undergo quarantine inspection and carry a 15% restocking and disposal fee. Return
            express postage is covered by the sender.
          </li>
        </ul>
      </div>

      <div>
        <h2>4. Pre-Dispatch Cancellations</h2>
        <p>
          Orders may be cancelled for a full 100% refund any time <strong>prior to pack-out and carrier handoff</strong>.
          Once a shipment enters thermal packing or courier transit, it cannot be intercepted and falls under the return
          terms above. For urgent cancellations, include &ldquo;URGENT CANCELLATION&rdquo; in your message subject.
        </p>
      </div>

      <div>
        <h2>5. Non-Eligible Items</h2>
        <p>Refunds or replacements cannot be issued in the following cases:</p>
        <ul>
          <li>Vials with removed caps, punctured stoppers, or reconstituted solutions.</li>
          <li>Degradation resulting from improper post-delivery storage (e.g., failing to store at -20&deg;C).</li>
          <li>Custom-synthesized sequences, unless independent testing falls below our &ge;99% purity standard.</li>
          <li>Delays caused by international customs holds, regulatory inspection, or incorrect shipping addresses.</li>
          <li>Original shipping charges, unless the issue resulted from an Axiom One Research fulfillment error.</li>
        </ul>
      </div>

      <div>
        <h2>6. Refund Processing Time</h2>
        <p>
          Approved refunds are issued immediately to the original payment method upon inspection or approval. Depending on
          your financial institution, credits typically appear within <strong>5 to 10 business days</strong>.
        </p>
      </div>

      <div>
        <h2>7. Support &amp; Lot Assistance</h2>
        <p>
          For assistance with transit damage, RMA requests, or batch documentation, reach us through the{" "}
          <a href="/contact-us">Contact page</a> or email <strong>orders@axiomoneresearch.com</strong>.
        </p>
      </div>
    </LegalPageLayout>
  );
}
