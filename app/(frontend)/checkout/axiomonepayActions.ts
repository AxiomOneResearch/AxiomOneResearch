"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { headers, cookies } from "next/headers";
import { createPayloadOrder, type CreateOrderInput } from "./actions";
import { openOrReuseAxiomonepayPaymentIntent } from "@/lib/payments/axiomonepayGateway";
import { getPayloadUser } from "@/lib/auth/getPayloadUser";
import { tokenGrantsOrderAccess } from "@/lib/orders/orderAccessToken";
import { orderAccessCookieName } from "@/lib/orders/orderAccessCookie";

// Everything exported from a 'use server' file is callable from any browser, so the helpers that
// must stay server-only (cancelling an order, talking to the gateway) live in
// lib/payments/axiomonepayGateway.ts instead.

/**
 * Creates the pending order (same reservation/dedupe path as every other payment method), then
 * asks Axiomone Payments to open a PaymentIntent for it. The order's own number is passed as
 * `orderId` so the status check / webhook ping can find it back.
 */
export async function createAxiomonepayPayment(
  input: Omit<CreateOrderInput, "paymentMethod">
): Promise<{ orderId?: string; redirectUrl?: string; error?: string; reason?: string }> {
  const orderRes = await createPayloadOrder({ ...input, paymentMethod: "axiomonepay" });
  if (!orderRes.ok) {
    return { error: orderRes.message, reason: orderRes.reason };
  }

  const payload = await getPayload({ config });
  const order: any = await payload.findByID({
    collection: "orders",
    id: Number(orderRes.orderId),
    depth: 0,
    overrideAccess: true,
  });
  if (!order) {
    return { error: "Order not found after creation" };
  }

  const headersList = await headers();
  const origin = headersList.get("origin") || `https://${headersList.get("host")}`;

  const result = await openOrReuseAxiomonepayPaymentIntent(
    { ...order, guestEmail: order.guestEmail || input.guestEmail },
    origin
  );
  if ("error" in result) {
    // Paid (or paying) already — vanishingly unlikely for a brand-new order, but handle it the
    // same way resumeAxiomonepayPayment does: send them to the confirmation page.
    if (result.alreadyPaid) return { orderId: orderRes.orderId, redirectUrl: `${origin}/order-confirmation/${order.id}` };
    return { error: result.error };
  }
  return { orderId: orderRes.orderId, redirectUrl: result.redirectUrl };
}

/**
 * For a customer returning to an order they already started but never paid for — typically the
 * browser's back button from the gateway's payment page, instead of its own "cancel and return"
 * link. Gets them a fresh payment link for that SAME order (reusing its existing PaymentIntent if
 * still payable, or opening a new one) rather than sending them through checkout again, which
 * would reserve a second, duplicate order for the same cart.
 */
export async function resumeAxiomonepayPayment(
  orderId: string
): Promise<{ redirectUrl?: string; error?: string }> {
  if (!/^[1-9][0-9]{0,18}$/.test(orderId)) return { error: "Invalid order id." };

  const payload = await getPayload({ config });
  const order: any = await payload.findByID({
    collection: "orders",
    id: Number(orderId),
    depth: 0,
    overrideAccess: true,
  }).catch(() => null);
  if (!order) return { error: "Order not found." };

  // Same capability check order-confirmation uses to decide whether to show this order at all:
  // the HttpOnly cookie set at checkout, or (for a logged-in visit) being its owner or an admin.
  // Re-checked here regardless of which UI called this — a server action is a callable endpoint,
  // not just a button, so it must not trust that only an authorized page renders the button.
  const cookieName = orderAccessCookieName(order.id);
  const cookieToken = cookieName ? (await cookies()).get(cookieName)?.value : undefined;
  let authorized = tokenGrantsOrderAccess(cookieToken, order.id);
  if (!authorized) {
    const user = await getPayloadUser();
    const ownerId = typeof order.owner === "object" && order.owner !== null ? order.owner.id : order.owner;
    authorized = !!user && (
      String(ownerId) === String(user.id) ||
      (!!order.guestEmail && !!user.email && String(order.guestEmail).toLowerCase() === String(user.email).toLowerCase()) ||
      user.role === "admin"
    );
  }
  if (!authorized) return { error: "Order not found." };

  if (order.paymentMethod !== "axiomonepay") return { error: "This order isn't paid by card through Axiomone Payments." };
  if (order.paymentStatus === "captured") return { error: "This order has already been paid." };
  if (order.status === "cancelled" || order.status === "refunded") {
    return { error: "This order was cancelled and can't be paid for anymore." };
  }

  const headersList = await headers();
  const origin = headersList.get("origin") || `https://${headersList.get("host")}`;
  const result = await openOrReuseAxiomonepayPaymentIntent(order, origin);
  if ("error" in result) return { error: result.error };
  return { redirectUrl: result.redirectUrl };
}
