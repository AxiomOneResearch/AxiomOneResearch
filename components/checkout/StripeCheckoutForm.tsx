"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";
import { useCartStore } from "@/lib/cart/store";
import {
  createPayloadOrder,
  createPaymentIntent,
  syncPaymentStatus,
  type CreateOrderInput,
} from "@/app/checkout/actions";

type StripeCheckoutFormProps = {
  amount: number;
  orderInput: Omit<CreateOrderInput, "paymentMethod">;
  onOrderPlaced?: () => void;
};

export default function StripeCheckoutForm({ amount, orderInput, onOrderPlaced }: StripeCheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setError(null);

    try {
      const { error: submitError } = await elements.submit();
      if (submitError) {
        setError(submitError.message || "Please check your payment details and try again.");
        setIsProcessing(false);
        return;
      }

      const result = await createPayloadOrder({
        ...orderInput,
        paymentMethod: "stripe",
      });
      if (!result.ok) {
        setError(result.message);
        setIsProcessing(false);
        return;
      }
      const { orderId } = result;

      const { clientSecret } = await createPaymentIntent(Math.round(amount * 100), orderId);

      if (!clientSecret) {
        setError("Could not initialize payment. Please try again.");
        setIsProcessing(false);
        return;
      }

      const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/order-confirmation/${orderId}`,
        },
        redirect: "if_required",
      });

      if (confirmError) {
        setError(confirmError.message || "Your payment could not be processed.");
        setIsProcessing(false);
        return;
      }

      if (paymentIntent?.status === "succeeded") {
        await syncPaymentStatus(paymentIntent.id, orderId);
      }

      onOrderPlaced?.();
      useCartStore.getState().clear();
      router.push(`/order-confirmation/${orderId}`);
    } catch (err) {
      console.error("Stripe checkout failed:", err);
      setError("Something went wrong while processing your payment. Please try again.");
      setIsProcessing(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <PaymentElement options={{ layout: "tabs" }} />

      {error && (
        <div className="text-xs text-red-300 bg-red-950/50 border border-red-500/30 p-3 rounded-md">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={!stripe || !elements || isProcessing}
        className="w-full py-4.5 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-all rounded-[4px] shadow-[0_8px_24px_rgba(37,99,235,0.3)] active:scale-98 cursor-pointer"
      >
        {isProcessing ? "PROCESSING PAYMENT…" : `PAY AND PLACE ORDER — $${amount.toFixed(2)}`}
      </button>
    </form>
  );
}
