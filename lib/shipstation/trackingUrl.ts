// Builds a public tracking-carrier URL from a carrier code + tracking number, for the shipped
// email's link. ShipStation's carrier codes (stamps_com, ups, fedex, usps, dhl_express, ...) are
// matched loosely since webhook payloads vary by account configuration.
export function buildTrackingUrl(carrier: string | null | undefined, trackingNumber: string | null | undefined): string | null {
  if (!trackingNumber) return null;
  const c = (carrier || "").toLowerCase();

  if (c.includes("ups")) return `https://www.ups.com/track?tracknum=${encodeURIComponent(trackingNumber)}`;
  if (c.includes("fedex")) return `https://www.fedex.com/fedextrack/?trknbr=${encodeURIComponent(trackingNumber)}`;
  if (c.includes("usps") || c.includes("stamps")) {
    return `https://tools.usps.com/go/TrackConfirmAction?tLabels=${encodeURIComponent(trackingNumber)}`;
  }
  if (c.includes("dhl")) return `https://www.dhl.com/en/express/tracking.html?AWB=${encodeURIComponent(trackingNumber)}`;

  // Unknown carrier — ShipStation's own hosted tracking page works for anything it shipped.
  return `https://www.shipstation.com/track/${encodeURIComponent(trackingNumber)}`;
}
