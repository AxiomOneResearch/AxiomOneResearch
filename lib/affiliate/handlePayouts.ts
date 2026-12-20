import type { Payload, PayloadRequest } from "payload";
import { sql } from "@payloadcms/db-postgres/drizzle";

async function txDb(payload: Payload, req?: PayloadRequest) {
  const adapter: any = payload.db;
  const transactionID = req?.transactionID ? await req.transactionID : undefined;
  return (transactionID !== undefined && adapter.sessions?.[transactionID]?.db) || adapter.drizzle;
}

const idOf = (v: unknown) => (v && typeof v === "object" ? (v as any).id : v);

/**
 * Keeps `Affiliates` balances and `AffiliateConversions` statuses in sync when an admin
 * updates a `payout-requests` record (especially when marking it `paid`).
 */
export async function handlePayoutRequestChange(args: {
  doc: any;
  previousDoc?: any;
  operation: "create" | "update";
  payload: Payload;
  req?: PayloadRequest;
}): Promise<void> {
  const { doc, previousDoc, operation, payload, req } = args;
  const affiliateId = idOf(doc.affiliate);
  const amount = Math.max(0, Number(doc.amount) || 0);
  if (!affiliateId || amount <= 0) return;

  const db = await txDb(payload, req);

  if (operation === "create") {
    if (doc.status === "pending" || doc.status === "approved") {
      await db.execute(sql`
        UPDATE affiliates SET
          total_commission_requested = COALESCE(total_commission_requested, 0) + ${amount}
        WHERE id = ${affiliateId}
      `);
    }
    return;
  }

  const prevStatus = previousDoc?.status;
  const nextStatus = doc.status;
  if (prevStatus === nextStatus) return;

  const wasOpen = prevStatus === "pending" || prevStatus === "approved";

  if (nextStatus === "paid" && prevStatus !== "paid") {
    await db.execute(sql`
      UPDATE affiliates SET
        total_commission_approved = GREATEST(COALESCE(total_commission_approved, 0) - ${amount}, 0),
        total_commission_paid = COALESCE(total_commission_paid, 0) + ${amount},
        total_commission_requested = ${
          wasOpen
            ? sql`GREATEST(COALESCE(total_commission_requested, 0) - ${amount}, 0)`
            : sql`COALESCE(total_commission_requested, 0)`
        }
      WHERE id = ${affiliateId}
    `);

    // Mark oldest approved conversions as paid up to the disbursed amount (FIFO).
    const approvedConvs = await payload
      .find({
        collection: "affiliate-conversions",
        where: {
          affiliate: { equals: affiliateId },
          status: { equals: "approved" },
        },
        sort: "createdAt",
        limit: 200,
        depth: 0,
        overrideAccess: true,
      })
      .catch(() => null);

    let remainingCents = Math.round(amount * 100);
    const nowIso = new Date().toISOString();
    for (const conv of (approvedConvs?.docs ?? []) as any[]) {
      const convCents = Math.round((Number(conv.commissionAmount) || 0) * 100);
      if (convCents <= 0 || convCents > remainingCents) continue;
      await db.execute(sql`
        UPDATE affiliate_conversions SET
          status = 'paid',
          paid_at = ${nowIso}
        WHERE id = ${conv.id} AND status = 'approved'
      `);
      remainingCents -= convCents;
      if (remainingCents <= 0) break;
    }
  } else if (nextStatus === "rejected" && wasOpen) {
    await db.execute(sql`
      UPDATE affiliates SET
        total_commission_requested = GREATEST(COALESCE(total_commission_requested, 0) - ${amount}, 0)
      WHERE id = ${affiliateId}
    `);
  }
}

/**
 * Marks linked `affiliate-conversions` as `paid` and updates `Affiliates` totals when an
 * `affiliate-payouts` record transitions to `paid`.
 */
export async function handleAffiliatePayoutChange(args: {
  doc: any;
  previousDoc?: any;
  operation: "create" | "update";
  payload: Payload;
  req?: PayloadRequest;
}): Promise<void> {
  const { doc, previousDoc, operation, payload, req } = args;
  if (doc.status !== "paid") return;
  if (operation === "update" && previousDoc?.status === "paid") return;

  const affiliateId = idOf(doc.affiliate);
  const amountDollars = Math.round(Number(doc.totalAmountCents) || 0) / 100;
  if (!affiliateId || amountDollars <= 0) return;

  const db = await txDb(payload, req);

  await db.execute(sql`
    UPDATE affiliates SET
      total_commission_approved = GREATEST(COALESCE(total_commission_approved, 0) - ${amountDollars}, 0),
      total_commission_paid = COALESCE(total_commission_paid, 0) + ${amountDollars}
    WHERE id = ${affiliateId}
  `);

  const convIds = Array.isArray(doc.conversions)
    ? doc.conversions.map(idOf).filter((id: unknown) => id !== null && id !== undefined)
    : [];

  const paidAtIso = doc.paidAt || new Date().toISOString();
  for (const convId of convIds) {
    await db.execute(sql`
      UPDATE affiliate_conversions SET
        status = 'paid',
        payout_id = ${doc.id},
        paid_at = ${paidAtIso}
      WHERE id = ${convId} AND status = 'approved'
    `);
  }
}
