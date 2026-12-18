import { timingSafeEqual } from "node:crypto";
import { getPayload } from "payload";
import config from "@payload-config";

/**
 * Server-side helpers for talking to the Axiomone Payments gateway, shared by the checkout
 * action and the webhook route. Deliberately NOT a 'use server' file: nothing in here should be
 * callable from a browser.
 */

export type AxiomonepayStatus = {
  status: string;
  amount: number;
  currency: string;
  metadata?: Record<string, string>;
  amountRefunded?: number;
};

/**
 * The reference Stripe holds for an order, and what Axiomone Payments pings come back with: the
 * order number customers see (#1281), so what is shown in the Stripe dashboard matches the real
 * order. This site's internal database id never leaves this site.
 */
export function gatewayReference(order: { id: number | string; orderNumber?: string | null }): string {
  return String(order.orderNumber || order.id);
}

/**
 * Finds the order a gateway reference (see gatewayReference) belongs to. Orders are matched on
 * their order number only: a reference is never treated as a database id, so a number that
 * happens to equal another order's id cannot reach the wrong order. A number that matches more
 * than one order is refused rather than guessed at. Only an order that has no number at all is
 * referenced by its id.
 */
export async function findOrderByGatewayReference(reference: unknown) {
  const value = typeof reference === "string" || typeof reference === "number" ? String(reference).trim() : "";
  if (!value) return null;
  const payload = await getPayload({ config });
  const byNumber = await payload.find({
    collection: "orders",
    where: { orderNumber: { equals: value } },
    limit: 2,
    depth: 0,
    overrideAccess: true,
  });
  if (byNumber.docs.length === 1) return byNumber.docs[0];
  if (byNumber.docs.length > 1) {
    console.error(`findOrderByGatewayReference: order number ${value} matches ${byNumber.docs.length} orders; refusing`);
    return null;
  }
  const asId = await findOrderForGateway(value);
  return asId && !asId.orderNumber ? asId : null;
}

/**
 * Loads an order for a gateway ping. Payload throws NotFound for an id that does not exist, and a
 * non-numeric id would fail as a database error; for a ping both simply mean "no such order",
 * which must be reported as such (a retry could never succeed) rather than as a server error.
 */
export async function findOrderForGateway(orderId: string | number) {
  const numericId = Number(orderId);
  if (!Number.isInteger(numericId) || numericId <= 0) return null;
  const payload = await getPayload({ config });
  try {
    return await payload.findByID({ collection: "orders", id: numericId, depth: 0, overrideAccess: true });
  } catch (error: any) {
    if (error?.status === 404 || error?.name === "NotFound") return null;
    throw error;
  }
}

/** True when the request carries Axiomone Payments' shared secret as a bearer token. */
export function isAuthorizedAxiomonepayRequest(req: Request): boolean {
  const secret = process.env.AXIOMONEPAY_API_SECRET;
  if (!secret) return false;
  const supplied = Buffer.from(req.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

/** Authenticated status lookup — the real, current PaymentIntent state straight from Stripe. */
export async function fetchAxiomonepayStatus(paymentIntentId: string): Promise<AxiomonepayStatus | null> {
  try {
    const response = await fetch(`${process.env.AXIOMONEPAY_API_BASE_URL}/payments/status`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.AXIOMONEPAY_API_SECRET}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ paymentIntentId }),
    });
    if (!response.ok) return null;
    return (await response.json()) as AxiomonepayStatus;
  } catch {
    return null;
  }
}

/**
 * Releases a still-pending order's reservation (stock, coupon) when its payment failed or could
 * not be started. Setting `status: 'cancelled'` is all that's needed — the afterChange hook on
 * Orders (lib/orders/lifecycle.ts) reverses the stock/coupon reservation automatically. A
 * finalized order, or one that has moved past pending, is left alone.
 */
export async function cancelUnfinalizedOrder(orderId: string | number) {
  try {
    const payload = await getPayload({ config });
    const order = await payload.findByID({ collection: "orders", id: Number(orderId), depth: 0, overrideAccess: true });
    if (order && !order.isFinalized && order.status === "pending") {
      await payload.update({ collection: "orders", id: Number(orderId), data: { status: "cancelled" }, overrideAccess: true });
    }
  } catch (err) {
    console.error(`Failed to cancel unfinalized Axiomone Payments order ${orderId}:`, err);
  }
}

/**
 * Handles a 'failed' ping. A declined card is NOT the end of a payment: the same hosted page can
 * be retried with another card. Cancelling the order on every decline would release its stock,
 * and a successful retry would then mark it paid with nothing reserved. So the ping is verified
 * with the gateway like every other: the order is cancelled only when the PaymentIntent itself
 * has been canceled, which is final.
 */
export async function handleAxiomonepayFailure(
  orderId: string
): Promise<{ error?: string; notFound?: boolean; action?: "cancelled" | "kept" }> {
  try {
    const order = await findOrderForGateway(orderId);
    if (!order) return { error: "Order not found", notFound: true };
    if (order.paymentMethod !== "axiomonepay" || !order.axiomonepayPaymentIntentId) return { action: "kept" };
    if (order.isFinalized || order.status !== "pending") return { action: "kept" };

    const data = await fetchAxiomonepayStatus(order.axiomonepayPaymentIntentId);
    if (!data) return { error: "Failed to reach Axiomone Payments for status check" };
    if (data.metadata?.orderId !== gatewayReference(order)) {
      console.error(
        `handleAxiomonepayFailure: order mismatch (order ${gatewayReference(order)}, PaymentIntent belongs to ${data.metadata?.orderId})`
      );
      return { error: "Order/payment mismatch" };
    }
    if (data.status !== "canceled") return { action: "kept" };

    await cancelUnfinalizedOrder(orderId);
    return { action: "cancelled" };
  } catch (error: any) {
    console.error("Failed to handle Axiomone Payments failure ping:", error);
    return { error: error.message };
  }
}

// PaymentIntent states where the customer can still (re)try paying on the hosted page.
const PAYABLE_STATUSES = ["requires_payment_method", "requires_confirmation", "requires_action"];
// States where money has been, or is about to be, taken.
const PAID_OR_PAYING_STATUSES = ["succeeded", "processing", "requires_capture"];

export type ExistingPayment = { kind: "reuse"; paymentIntentId: string } | { kind: "already_paid" } | { kind: "create" };

/**
 * An order must only ever have ONE PaymentIntent. Checkout's duplicate-click guard can hand back
 * the same pending order for a repeat "Place order" submit, and a fresh PaymentIntent for it
 * would replace the stored one — leaving the earlier one (which the customer may still have open
 * in another tab, and which Stripe's webhook still reports against this order) payable but no
 * longer the one we verify, so a real payment could land and never be recorded. So: if the order
 * already has a PaymentIntent for the right order and amount, keep using it.
 */
export async function findExistingAxiomonepayPayment(order: {
  id: number | string;
  orderNumber?: string | null;
  total?: number | null;
  axiomonepayPaymentIntentId?: string | null;
}): Promise<ExistingPayment> {
  const paymentIntentId = order.axiomonepayPaymentIntentId;
  if (!paymentIntentId) return { kind: "create" };

  const existing = await fetchAxiomonepayStatus(paymentIntentId);
  if (!existing) return { kind: "create" };

  const expectedCents = Math.round((order.total || 0) * 100);
  if (existing.metadata?.orderId !== gatewayReference(order) || existing.amount !== expectedCents) {
    return { kind: "create" };
  }

  if (PAYABLE_STATUSES.includes(existing.status)) return { kind: "reuse", paymentIntentId };
  if (PAID_OR_PAYING_STATUSES.includes(existing.status)) return { kind: "already_paid" };
  return { kind: "create" }; // canceled — that PaymentIntent is dead, a new one is needed
}

export type OpenPaymentResult =
  | { orderId: string; redirectUrl: string }
  | { error: string; alreadyPaid?: boolean };

/**
 * Gets a payable `/pay?pi=...` link for an order that already exists: reuses its PaymentIntent if
 * still payable (see findExistingAxiomonepayPayment), sends it to the confirmation page if already
 * paid, or asks the gateway for a new one. Shared by the two places that need this —
 * createAxiomonepayPayment (right after creating the order) and resumeAxiomonepayPayment (an
 * existing order the customer is returning to, e.g. after using the browser's back button from
 * the gateway's payment page without paying) — so an order only ever gets this logic once.
 */
export async function openOrReuseAxiomonepayPaymentIntent(order: {
  id: number | string;
  orderNumber?: string | null;
  total?: number | null;
  guestEmail?: string | null;
  axiomonepayPaymentIntentId?: string | null;
}, origin: string): Promise<OpenPaymentResult> {
  const AXIOMONEPAY_API_BASE_URL = process.env.AXIOMONEPAY_API_BASE_URL;
  const AXIOMONEPAY_API_SECRET = process.env.AXIOMONEPAY_API_SECRET;
  const AXIOMONEPAY_CHECKOUT_URL = process.env.NEXT_PUBLIC_AXIOMONEPAY_CHECKOUT_URL;
  if (!AXIOMONEPAY_API_BASE_URL || !AXIOMONEPAY_API_SECRET || !AXIOMONEPAY_CHECKOUT_URL) {
    console.error(
      "Axiomone Payments is not configured: AXIOMONEPAY_API_BASE_URL, AXIOMONEPAY_API_SECRET and NEXT_PUBLIC_AXIOMONEPAY_CHECKOUT_URL are all required"
    );
    return { error: "Card payments are unavailable right now. Please choose another payment method." };
  }

  const existing = await findExistingAxiomonepayPayment(order);
  if (existing.kind === "reuse") {
    return { orderId: String(order.id), redirectUrl: `${AXIOMONEPAY_CHECKOUT_URL}?pi=${existing.paymentIntentId}` };
  }
  if (existing.kind === "already_paid") {
    return { error: "This order has already been paid.", alreadyPaid: true };
  }

  const payload = await getPayload({ config });
  try {
    const response = await fetch(`${AXIOMONEPAY_API_BASE_URL}/payments/create`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${AXIOMONEPAY_API_SECRET}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // The order number the customer sees (#1281). It is the one reference Stripe holds and
        // the one Axiomone Payments pings come back with, so the Stripe dashboard matches the
        // real order. This site's internal database id is never sent.
        orderId: gatewayReference(order),
        amount: order.total,
        currency: "usd",
        returnUrl: `${origin}/order-confirmation/${order.id}`,
        customerEmail: order.guestEmail || undefined,
        // Shown as the transaction description in the Stripe dashboard, e.g. "AOR Order #1042".
        description: `AOR Order #${order.orderNumber || order.id}`,
      }),
    });

    // The gateway answers with JSON on success and plain text on failure.
    const raw = await response.text();
    let data: { paymentIntentId?: string } = {};
    try {
      data = JSON.parse(raw);
    } catch {
      // Not JSON — `raw` carries the gateway's error message.
    }

    if (!response.ok || !data.paymentIntentId) {
      // Release the reservation immediately rather than leaving a dead pending order sitting on
      // reserved stock/coupon.
      await cancelUnfinalizedOrder(order.id);
      console.error("Axiomone Payments session creation failed:", raw || response.status);
      return { error: "Failed to initialize payment. Please try again." };
    }

    // Stored for support/reconciliation lookups and for the status-check fallback.
    await payload.update({
      collection: "orders",
      id: order.id,
      data: { axiomonepayPaymentIntentId: data.paymentIntentId } as any,
      overrideAccess: true,
    });

    return { orderId: String(order.id), redirectUrl: `${AXIOMONEPAY_CHECKOUT_URL}?pi=${data.paymentIntentId}` };
  } catch (error: any) {
    await cancelUnfinalizedOrder(order.id);
    console.error("Axiomone Payments session creation threw:", error);
    return { error: "Failed to reach the payment page. Please try again." };
  }
}

/**
 * Keeps this site in step with a refund issued from the Stripe dashboard. Like every other
 * Axiomone Payments ping this never trusts the webhook body: the refunded amount is re-read from
 * the gateway. A full refund marks the order refunded (which runs the normal refund side effects
 * via the afterChange hook — restock, coupon release, customer email). A partial refund only
 * leaves an internal note, since what to do about the goods is a human decision.
 */
export async function syncAxiomonepayRefund(
  orderId: string
): Promise<{ error?: string; notFound?: boolean; action?: "refunded" | "partial_noted" | "none" }> {
  try {
    const payload = await getPayload({ config });
    const order = await findOrderForGateway(orderId);
    if (!order) return { error: "Order not found", notFound: true };

    const paymentIntentId = order.axiomonepayPaymentIntentId;
    if (!paymentIntentId) return { error: "No payment reference on this order" };

    const data = await fetchAxiomonepayStatus(paymentIntentId);
    if (!data) return { error: "Failed to reach Axiomone Payments for status check" };

    if (!data.metadata?.orderId || data.metadata.orderId !== gatewayReference(order)) {
      console.error(
        `syncAxiomonepayRefund: order mismatch (order ${gatewayReference(order)}, PaymentIntent belongs to ${data.metadata?.orderId})`
      );
      return { error: "Order/payment mismatch" };
    }

    const refunded = data.amountRefunded || 0;
    if (data.status !== "succeeded" || refunded <= 0) return { action: "none" };

    if (refunded >= data.amount) {
      if (order.paymentStatus === "refunded" && (order.status === "refunded" || order.status === "cancelled")) {
        return { action: "none" };
      }
      // A cancelled order has already released its stock/coupon, and the status machine has no
      // cancelled → refunded step; only the payment state changes.
      const update: Record<string, string> =
        order.status === "cancelled" ? { paymentStatus: "refunded" } : { status: "refunded", paymentStatus: "refunded" };
      await payload.update({ collection: "orders", id: order.id, data: update as any, overrideAccess: true });
      return { action: "refunded" };
    }

    const noteText = `Partial refund of $${(refunded / 100).toFixed(2)} (of $${(data.amount / 100).toFixed(2)}) was issued in Stripe via Axiomone Payments. Order status left unchanged.`;
    const notes = Array.isArray(order.notes) ? order.notes : [];
    if (notes.some((n: any) => n?.note === noteText)) return { action: "none" };
    await payload.update({
      collection: "orders",
      id: order.id,
      data: { notes: [...notes, { type: "internal", note: noteText }] } as any,
      overrideAccess: true,
    });
    return { action: "partial_noted" };
  } catch (error: any) {
    console.error("Failed to sync Axiomone Payments refund:", error);
    return { error: error.message };
  }
}

/**
 * Fallback status check for when the customer lands back on the confirmation page before the
 * webhook ping has arrived. Never trusts anything the client passes beyond the orderId; the real
 * status/amount always comes from an authenticated call back to Axiomone Payments'
 * /api/payments/status, which reads it straight from Stripe. Marking the order paid here is just
 * a plain payload.update — Orders.ts's afterChange hook (handleOrderLifecycle) does the rest:
 * finalizing the order, recording affiliate commission, and pushing to ShipStation.
 */
export async function syncAxiomonepayPaymentStatus(
  orderId: string | number
): Promise<{ success?: boolean; status?: string; error?: string; notFound?: boolean }> {
  try {
    const payload = await getPayload({ config });
    const order = await findOrderForGateway(orderId);
    if (!order) return { error: "Order not found", notFound: true };

    // Only orders placed through Axiomone Payments can be settled by this check.
    if (order.paymentMethod !== "axiomonepay") return { error: "Not an Axiomone Payments order" };
    if (order.paymentStatus === "captured") return { success: true, status: "succeeded" };

    const paymentIntentId = order.axiomonepayPaymentIntentId;
    if (!paymentIntentId) return { error: "No payment reference on this order" };

    const data = await fetchAxiomonepayStatus(paymentIntentId);
    if (!data) return { error: "Failed to reach Axiomone Payments for status check" };

    // Never trust the caller-supplied orderId beyond using it to look up the order above — the
    // order to finalize is only ever the one Axiomone Payments' own PaymentIntent metadata names.
    const trueReference = data.metadata?.orderId;
    if (!trueReference || trueReference !== gatewayReference(order)) {
      console.error(
        `syncAxiomonepayPaymentStatus: order mismatch (order ${gatewayReference(order)}, PaymentIntent belongs to ${trueReference})`
      );
      return { error: "Order/payment mismatch" };
    }

    if (data.status !== "succeeded") {
      return { success: false, status: data.status };
    }

    const expectedCents = Math.round((order.total || 0) * 100);
    if (data.amount !== expectedCents) {
      console.error(`syncAxiomonepayPaymentStatus: amount mismatch for order ${orderId} (paid ${data.amount}, expected ${expectedCents})`);
      return { error: "Payment amount does not match order total" };
    }

    // beforeChange keeps status in sync; afterChange finalizes the order (stock stays reserved,
    // affiliate commission recorded, ShipStation push) and emails the customer.
    await payload.update({
      collection: "orders",
      id: order.id,
      data: { paymentStatus: "captured", status: "paid" } as any,
      overrideAccess: true,
    });

    return { success: true, status: "succeeded" };
  } catch (error: any) {
    console.error("Failed to sync Axiomone Payments payment status:", error);
    return { error: error.message };
  }
}
