import { isAuthorizedAxiomonepayRequest } from "@/lib/payments/axiomonepayGateway";

// Ping endpoint from Axiomone Payments' own Stripe webhook. The body is only ever used to learn
// which order to act on, never trusted as the actual payment verdict. A 'succeeded' ping triggers
// a fresh authenticated status check against Axiomone Payments' /api/payments/status before
// anything is finalized. A 'failed' ping is a card decline, which the customer can retry on the
// same payment, so it cancels the still-pending order only once the gateway confirms the payment
// itself is canceled. A 'refunded' ping re-reads the refunded amount from the gateway and marks
// the order refunded only for a full refund.
//
// Not to be confused with app/api/webhooks/stripe/route.ts, which handles this site's OWN direct
// Stripe account (manually-sent Payment Links, disputes). This route only ever hears from the
// separate Axiomone Payments gateway.
export async function POST(req: Request) {
  if (!isAuthorizedAxiomonepayRequest(req)) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const { orderId, eventType } = await req.json();
    if (!orderId || !eventType) {
      return new Response("Missing orderId or eventType", { status: 400 });
    }

    if (eventType === "succeeded" || eventType === "refunded" || eventType === "failed") {
      // The ping names the order by the number customers see, which is the reference Axiomone
      // Payments holds. It is resolved to the order here; this site's internal ids are never
      // accepted from a ping, and an unknown order will never become known, so say so (the
      // gateway does not retry a 4xx).
      const { findOrderByGatewayReference } = await import("@/lib/payments/axiomonepayGateway");
      const order = await findOrderByGatewayReference(orderId);
      if (!order) return new Response("Order not found", { status: 404 });
      const internalId = String(order.id);

      if (eventType === "succeeded") {
        const { syncAxiomonepayPaymentStatus } = await import("@/lib/payments/axiomonepayGateway");
        const result = await syncAxiomonepayPaymentStatus(internalId);
        // Anything but "not found" failed for a reason other than "not paid yet": let the
        // gateway retry.
        if (result.error) return new Response(result.error, { status: result.notFound ? 404 : 500 });
      } else if (eventType === "refunded") {
        const { syncAxiomonepayRefund } = await import("@/lib/payments/axiomonepayGateway");
        const result = await syncAxiomonepayRefund(internalId);
        if (result.error) return new Response(result.error, { status: result.notFound ? 404 : 500 });
      } else {
        // A decline can still be retried on the same payment, so this only cancels once the
        // gateway confirms the payment itself is canceled (see handleAxiomonepayFailure).
        const { handleAxiomonepayFailure } = await import("@/lib/payments/axiomonepayGateway");
        const result = await handleAxiomonepayFailure(internalId);
        if (result.error) return new Response(result.error, { status: result.notFound ? 404 : 500 });
      }
    }

    return new Response("Webhook handled successfully", { status: 200 });
  } catch (error: any) {
    console.error("Axiomone Payments webhook error:", error);
    return new Response(`Webhook Error: ${error.message}`, { status: 400 });
  }
}
