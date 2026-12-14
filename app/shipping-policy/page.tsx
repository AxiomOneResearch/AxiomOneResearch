import LegalPageLayout from "@/components/legal/LegalPageLayout";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Shipping & Handling Policy | Axiom One Research";
const DESCRIPTION =
  "Axiom One Research dispatch timelines, temperature-buffered packaging, discreet laboratory mailers, and tracking details.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/shipping-policy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/shipping-policy`,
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

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Cold-Chain Logistics"
      title="Shipping & Handling Policy"
      intro="Every Axiom One Research shipment is assembled under controlled packaging protocols to preserve peptide stability, vacuum-seal integrity, and lot traceability from our US facility to your laboratory."
      lastUpdated="December 14, 2026"
    >
      <div>
        <h2>1. Dispatch Schedule</h2>
        <p>
          Catalog compounds are held in climate-controlled cryogenic storage in the United States. After payment
          confirmation and destination screening, in-stock orders are packed and handed to our carriers within{" "}
          <strong>1 to 3 business days</strong> (Monday through Friday, excluding US federal holidays).
        </p>
        <p>
          Custom synthesis orders and bulk institutional reservations follow dedicated lead times confirmed during
          quotation.
        </p>
      </div>

      <div>
        <h2>2. Temperature-Buffered Packaging</h2>
        <p>
          While lyophilized peptide cakes remain stable during short domestic transit, Axiom One Research protects
          every parcel from ambient heat and UV exposure:
        </p>
        <ul>
          <li>Type-1 borosilicate vials sealed with PTFE-lined stoppers and tamper-evident crimp caps.</li>
          <li>Insulated thermal liners or protective foam-lined enclosures.</li>
          <li>Refrigerated gel coolants to buffer temperature fluctuations in transit.</li>
          <li>
            <strong>Upon Receipt:</strong> Place vials immediately into a laboratory freezer at <strong>-20&deg;C</strong>{" "}
            (or <strong>-80&deg;C</strong> for long-term archival storage). Avoid leaving parcels in direct sunlight or
            warm receiving docks.
          </li>
        </ul>
      </div>

      <div>
        <h2>3. Carriers &amp; Transit Estimates</h2>
        <p>All parcels ship via tracked national couriers (FedEx and UPS) to minimize time in transit:</p>
        <ul>
          <li><strong>Standard Tracked Delivery:</strong> Typically 2 to 4 business days across the continental US.</li>
          <li><strong>Priority Express:</strong> 1 to 2 business days expedited service for time-sensitive assays.</li>
          <li>
            <strong>Checkout Rates:</strong> Exact carrier options, fees, and delivery windows are calculated at checkout
            based on your destination.
          </li>
        </ul>
      </div>

      <div>
        <h2>4. Domestic &amp; International Delivery</h2>
        <p>
          Axiom One Research ships to all 50 US states and eligible international research jurisdictions where permitted
          by export law:
        </p>
        <ul>
          <li>
            <strong>US Domestic Orders:</strong> Dispatched directly from our US facility with no customs clearance. We
            do not ship to P.O. Boxes or unattended drop lockers where cold-chain custody cannot be verified.
          </li>
          <li>
            <strong>International Orders:</strong> Recipients are solely responsible for verifying local import rules
            and paying any customs duties, VAT, or brokerage fees.
          </li>
          <li>
            Axiom One Research is not liable for parcels delayed, held, or seized by foreign customs authorities.
          </li>
        </ul>
      </div>

      <div>
        <h2>5. Tracking &amp; Documentation</h2>
        <p>
          Once scanned by the carrier, an automated confirmation email with your tracking link is dispatched. You can
          also review order manifests and lot records inside your <a href="/account">Account Portal</a>.
        </p>
      </div>

      <div>
        <h2>6. Delayed or Lost Parcels</h2>
        <p>If a shipment experiences a transit exception, our logistics desk will assist promptly:</p>
        <ul>
          <li>
            If tracking shows no scan movement for 5 consecutive business days, contact us via our{" "}
            <a href="/contact-us">Contact page</a> to initiate a carrier trace.
          </li>
          <li>
            Confirmed lost or transit-damaged shipments are replaced by Axiom One Research at no additional cost.
          </li>
        </ul>
      </div>

      <div>
        <h2>7. Discreet Exterior Packaging</h2>
        <p>
          To safeguard institutional privacy and high-value reagents, all orders ship in plain, reinforced outer cartons
          with no compound names or chemical labels printed on the exterior.
        </p>
      </div>
    </LegalPageLayout>
  );
}
