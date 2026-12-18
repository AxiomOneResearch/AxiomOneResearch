import type { Payload, PayloadRequest } from "payload";
import { sql } from "@payloadcms/db-postgres/drizzle";
import { releaseStock, stockLinesFromOrder } from "./inventory";
import { releaseCouponUsage } from "./coupons";
import { trackAffiliateConversion } from "@/lib/affiliate/trackConversion";
import { pushOrderToShipStation, cancelShipStationOrder } from "@/lib/shipstation/sync";

/**
 * The raw drizzle client to run a hand-written query on, for `reverseOrder` below. Never the
 * adapter's bare default (payload.db.drizzle): see the note on `isFinalized` in lib/orders/state.ts
 * for why a second query against the *order's own row* inside this hook can deadlock forever.
 * `reverseOrder`'s queries touch affiliate_conversions/affiliates rows instead, which nothing else
 * in this request holds a lock on, so they don't hit that failure mode — this helper still routes
 * them onto the request's own transaction so they commit/roll back atomically with it when possible.
 */
async function txDb(payload: Payload, req?: PayloadRequest) {
  const adapter: any = payload.db;
  const transactionID = req?.transactionID ? await req.transactionID : undefined;
  return (transactionID !== undefined && adapter.sessions?.[transactionID]?.db) || adapter.drizzle;
}

const idOf = (v: any) => (v && typeof v === "object" ? v.id : v);

/**
 * Runs once when an order's payment is confirmed, whichever path confirmed it (Stripe webhook,
 * client-side sync, or an admin marking it paid). No DB write happens here — `isFinalized` is
 * stamped atomically by the Orders `beforeChange` hook as part of the same row write that flips
 * `paymentStatus` to `captured` (see lib/orders/state.ts), so this function can't double-run off
 * of that. `trackAffiliateConversion` additionally guards itself against creating a duplicate
 * conversion for the same order, so this is safe even if two requests raced to confirm payment.
 */
export async function finalizeOrder(payload: Payload, order: any): Promise<boolean> {
  await trackAffiliateConversion({
    payload,
    orderId: order.id,
    orderSubtotal: Number(order.subtotal) || 0,
    orderDiscount: Number(order.discountTotal) || 0,
    couponCode: order.couponCode,
    customerEmail: order.guestEmail,
    customerUserId: idOf(order.owner),
  }).catch((err) => console.error("Affiliate conversion tracking failed:", err));

  return true;
}

/** Undoes what an order consumed when it is cancelled or refunded: stock, coupon use, commissions. */
export async function reverseOrder(payload: Payload, order: any, reason: "order_cancelled" | "order_refunded", req?: PayloadRequest): Promise<void> {
  const db = await txDb(payload, req);

  await releaseStock(payload, stockLinesFromOrder(order)).catch((err) =>
    console.error(`Failed to release stock for order ${order.id}:`, err)
  );

  if (order.couponCode) {
    await releaseCouponUsage(payload, String(order.couponCode), Number(order.discountTotal) || 0).catch((err) =>
      console.error(`Failed to release coupon for order ${order.id}:`, err)
    );
  }

  // Reverse any commission earned on this order and take it back out of the affiliate's totals.
  const conversions = await payload
    .find({
      collection: "affiliate-conversions",
      where: { order: { equals: order.id }, status: { in: ["pending", "approved"] } },
      limit: 20,
      depth: 0,
      overrideAccess: true,
    })
    .catch(() => null);

  for (const conv of conversions?.docs ?? []) {
    const amount = Number(conv.commissionAmount) || 0;
    const eligible = Number(conv.eligibleSubtotal) || 0;
    const wasPending = conv.status === "pending";
    await db
      .execute(sql`
        UPDATE affiliate_conversions
        SET status = 'reversed', reversed_at = now(), reversed_reason = ${reason}
        WHERE id = ${conv.id} AND status IN ('pending', 'approved')`)
      .catch((err: unknown) => console.error("Failed to reverse conversion:", err));
    await db
      .execute(
        wasPending
          ? sql`UPDATE affiliates SET
                total_commission_pending = GREATEST(COALESCE(total_commission_pending, 0) - ${amount}, 0),
                total_revenue = GREATEST(COALESCE(total_revenue, 0) - ${eligible}, 0)
                WHERE id = ${idOf(conv.affiliate)}`
          : sql`UPDATE affiliates SET
                total_commission_approved = GREATEST(COALESCE(total_commission_approved, 0) - ${amount}, 0),
                total_revenue = GREATEST(COALESCE(total_revenue, 0) - ${eligible}, 0)
                WHERE id = ${idOf(conv.affiliate)}`
      )
      .catch((err: unknown) => console.error("Failed to adjust affiliate totals:", err));
  }
}

/** Orders `afterChange` entry point: reacts to payment confirmation and to cancel/refund. */
export async function handleOrderLifecycle(args: {
  doc: any;
  previousDoc?: any;
  operation: "create" | "update";
  payload: Payload;
  req?: PayloadRequest;
}): Promise<void> {
  const { doc, previousDoc, operation, payload, req } = args;
  if (operation !== "update" || !previousDoc) return;

  if (previousDoc.paymentStatus !== "captured" && doc.paymentStatus === "captured") {
    // Independent of each other: a failure in one must not block the other from running.
    await finalizeOrder(payload, doc).catch((err) => console.error(`Order finalize failed for order ${doc.id}:`, err));
    await pushOrderToShipStation(payload, doc, req).catch((err) =>
      console.error(`ShipStation push failed for order ${doc.id}:`, err)
    );
  }

  const wasReversed = previousDoc.status === "cancelled" || previousDoc.status === "refunded";
  if (!wasReversed && (doc.status === "cancelled" || doc.status === "refunded")) {
    await reverseOrder(payload, doc, doc.status === "refunded" ? "order_refunded" : "order_cancelled", req);
    await cancelShipStationOrder(payload, doc).catch((err) =>
      console.error(`ShipStation cancel failed for order ${doc.id}:`, err)
    );
  }
}
