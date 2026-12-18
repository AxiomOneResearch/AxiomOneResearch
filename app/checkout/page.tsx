"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/cart/store";
import CheckoutClient from "@/components/checkout/CheckoutClient";
import { takePendingRedirectOrder } from "@/lib/checkout/pendingRedirectOrder";

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  // Zustand's `persist` middleware only attaches `.persist` once it detects a real
  // `window`/localStorage, which isn't available during Next's server render pass — so this
  // must never be read synchronously during the initial render, only after mount.
  const [hasHydrated, setHasHydrated] = useState(false);
  // Placing an order clears the cart, which would otherwise satisfy the
  // "cart is empty" redirect below at the same moment CheckoutClient is
  // navigating to the confirmation page — this flag lets that navigation win
  // instead of getting clobbered by a redirect back to /shop.
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    setHasHydrated(useCartStore.persist?.hasHydrated() ?? true);
    const unsub = useCartStore.persist?.onFinishHydration(() => setHasHydrated(true));
    return unsub;
  }, []);

  useEffect(() => {
    if (!hasHydrated || items.length !== 0 || orderPlaced) return;
    // Came back here (typically the browser's back button, not the gateway's own "cancel and
    // return" link) after the axiomonepay redirect already cleared the cart for an order that
    // isn't necessarily paid. Send them to that order's own confirmation page — it already knows
    // how to show a still-pending order and offer a way to retry — instead of silently bouncing
    // to /shop as if the order never happened.
    const pendingOrderId = takePendingRedirectOrder();
    router.replace(pendingOrderId ? `/order-confirmation/${pendingOrderId}` : "/shop");
  }, [hasHydrated, items.length, orderPlaced, router]);

  if (!hasHydrated) {
    return <div className="min-h-screen bg-[#060B18]" />;
  }

  if (items.length === 0 && !orderPlaced) {
    return null;
  }

  return <CheckoutClient onOrderPlaced={() => setOrderPlaced(true)} />;
}
