"use client";

import { useState } from "react";
import { resumeAxiomonepayPayment } from "@/app/(frontend)/checkout/axiomonepayActions";

/**
 * Sends the customer straight back to a payable link for THIS order — reusing its reservation
 * and, where possible, its existing PaymentIntent — instead of routing them through checkout
 * again, which would create a second, duplicate order for the same cart.
 */
export default function ResumePaymentButton({ orderId }: { orderId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleClick() {
    setIsLoading(true);
    setError(null);
    const result = await resumeAxiomonepayPayment(orderId);
    if (!result.redirectUrl) {
      setError(result.error || "Couldn't reopen payment for this order. Please try again.");
      setIsLoading(false);
      return;
    }
    window.location.href = result.redirectUrl;
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={handleClick}
        disabled={isLoading}
        className="inline-block px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors"
      >
        {isLoading ? "Opening payment\u2026" : "Resume Payment"}
      </button>
      {error && <p className="text-xs text-red-400 mt-2">{error}</p>}
    </div>
  );
}
