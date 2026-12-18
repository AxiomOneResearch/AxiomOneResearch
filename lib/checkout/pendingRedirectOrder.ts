"use client";

/**
 * Axiomonepay's checkout step leaves the site entirely (a real cross-origin redirect to the
 * payment gateway), after already clearing the cart. If the customer uses the browser's back
 * button instead of the gateway's own "Cancel and return" link, they land back on /checkout with
 * an empty cart and no React state survives the round trip — so there is nothing there to tell
 * the checkout page an order was just created. This is the one durable (survives a full page
 * reload) record of that order, read by /checkout to send them somewhere useful — the order's own
 * confirmation page, which already knows how to show a still-pending axiomonepay order — instead
 * of silently bouncing them to /shop as if nothing happened.
 */
const STORAGE_KEY = "axp_pending_redirect_order";
const MAX_AGE_MS = 60 * 60 * 1000; // stale after an hour; don't resurrect a long-abandoned order

export function setPendingRedirectOrder(orderId: string): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ orderId, ts: Date.now() }));
  } catch {
    // Storage unavailable (private browsing, quota, etc.) — losing this is a worse back-button
    // experience, not a broken checkout, so it's safe to just drop it.
  }
}

/** Reads and clears the marker in one step, so it can only ever redirect once. */
export function takePendingRedirectOrder(): string | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);
    if (!raw) return null;
    const { orderId, ts } = JSON.parse(raw) as { orderId?: string; ts?: number };
    if (!orderId || typeof ts !== "number" || Date.now() - ts > MAX_AGE_MS) return null;
    return orderId;
  } catch {
    return null;
  }
}
