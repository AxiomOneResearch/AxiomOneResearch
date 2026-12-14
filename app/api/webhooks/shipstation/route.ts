import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { SHIPSTATION_API_HOST } from "@/lib/shipstation/client";
import { ORDER_KEY_PREFIX } from "@/lib/shipstation/sync";
import { buildTrackingUrl } from "@/lib/shipstation/trackingUrl";

export const dynamic = "force-dynamic";

// ShipStation's webhook body only says "something changed, go fetch resource_url" — it never
// carries shipment data itself, so this always makes a second request back to ShipStation.
type ShipStationWebhookBody = { resource_url?: string; resource_type?: string };

/**
 * ShipStation SHIP_NOTIFY webhook: POST /api/webhooks/shipstation?token=...
 * Token is a shared secret in the query string (ShipStation can't sign webhook bodies), checked
 * against SHIPSTATION_WEBHOOK_TOKEN (falls back to CRON_SECRET so one fewer secret is required).
 */
export async function POST(req: NextRequest) {
  const expected = process.env.SHIPSTATION_WEBHOOK_TOKEN || process.env.CRON_SECRET;
  const token = req.nextUrl.searchParams.get("token");
  if (!expected || token !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: ShipStationWebhookBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  if (body.resource_type !== "SHIP_NOTIFY" || !body.resource_url) {
    return NextResponse.json({ received: true, ignored: true });
  }

  // Only ever fetch ShipStation's own API host — a tampered resource_url pointing anywhere else
  // is refused rather than fetched, even with a valid token.
  let resourceHost: string;
  try {
    resourceHost = new URL(body.resource_url).host;
  } catch {
    return NextResponse.json({ error: "Invalid resource_url" }, { status: 400 });
  }
  if (resourceHost !== SHIPSTATION_API_HOST) {
    return NextResponse.json({ error: "Untrusted resource_url host" }, { status: 400 });
  }

  const key = process.env.SHIPSTATION_API_KEY || "";
  const secret = process.env.SHIPSTATION_API_SECRET || "";
  const res = await fetch(body.resource_url, {
    headers: { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}` },
  });
  if (!res.ok) {
    return NextResponse.json({ error: "Failed to fetch shipment resource" }, { status: 502 });
  }
  const resource = await res.json();
  const shipments: any[] = Array.isArray(resource?.shipments) ? resource.shipments : [];

  const payload = await getPayload({ config });
  let updated = 0;

  for (const shipment of shipments) {
    const orderKey: string | undefined = shipment.orderKey;
    if (!orderKey || !orderKey.startsWith(ORDER_KEY_PREFIX)) continue; // not this site's order
    const orderId = Number(orderKey.slice(ORDER_KEY_PREFIX.length).split("-")[0]);
    if (!Number.isFinite(orderId)) continue;

    const order: any = await payload
      .findByID({ collection: "orders", id: orderId, depth: 0, overrideAccess: true })
      .catch(() => null);
    if (!order) continue;

    const trackingLink = buildTrackingUrl(shipment.carrierCode, shipment.trackingNumber);

    await payload
      .update({
        collection: "orders",
        id: orderId,
        data: {
          carrier: shipment.carrierCode ?? order.carrier,
          trackingNumber: shipment.trackingNumber ?? order.trackingNumber,
          shippedAt: shipment.shipDate ?? new Date().toISOString(),
          trackingLink: trackingLink ?? order.trackingLink,
          fulfillmentStatus: "fulfilled",
        } as any,
        overrideAccess: true,
      })
      .then(() => updated++)
      .catch((err) => console.error(`Failed to apply ShipStation shipment to order ${orderId}:`, err));
  }

  return NextResponse.json({ received: true, updated });
}
