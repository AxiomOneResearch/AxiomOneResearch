import { NextRequest, NextResponse } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import { pushOrderToShipStation, MAX_SYNC_ATTEMPTS } from "@/lib/shipstation/sync";

export const dynamic = "force-dynamic";

/**
 * Runs every 30 minutes (see vercel.json). Retries orders whose push to ShipStation failed, plus
 * any order staff flagged with "Retry sync". Caps retries at MAX_SYNC_ATTEMPTS so a permanently
 * broken order (bad address, ShipStation down) doesn't retry forever.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const payload = await getPayload({ config });

  const due = await payload.find({
    collection: "orders",
    where: {
      and: [
        { paymentStatus: { equals: "captured" } },
        { status: { not_in: ["cancelled", "refunded"] } },
        {
          or: [
            { shipstationRetry: { equals: true } },
            {
              and: [
                { shipstationSyncStatus: { in: ["failed", "pending"] } },
                { shipstationSyncAttempts: { less_than: MAX_SYNC_ATTEMPTS } },
              ],
            },
          ],
        },
      ],
    },
    limit: 100,
    depth: 0,
    overrideAccess: true,
  });

  let retried = 0;
  for (const order of due.docs as any[]) {
    if (order.shipstationRetry) {
      await payload
        .update({ collection: "orders", id: order.id, data: { shipstationRetry: false } as any, overrideAccess: true })
        .catch(() => {});
    }
    await pushOrderToShipStation(payload, order).catch((err) =>
      console.error(`ShipStation retry failed for order ${order.id}:`, err)
    );
    retried++;
  }

  return NextResponse.json({ checked: due.docs.length, retried });
}
