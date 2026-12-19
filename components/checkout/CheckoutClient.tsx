"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Lock, Tag, Truck, X, ShieldCheck, Check } from "lucide-react";

import { useCartStore, useCartSubtotal } from "@/lib/cart/store";
import { DEFAULT_COUNTRY } from "@/lib/shipping/constants";
import {
  createPayloadOrder,
  getActiveProcessingFees,
  getPaymentMethodSettings,
  getShippingMethods,
  verifyCoupon,
  type CreateOrderInput,
  type PaymentMethodOption,
  type PaymentMethodSetting,
  type ProcessingFeeOption,
  type ShippingMethodOption,
} from "@/app/(frontend)/checkout/actions";
import { createAxiomonepayPayment } from "@/app/(frontend)/checkout/axiomonepayActions";
import { setPendingRedirectOrder } from "@/lib/checkout/pendingRedirectOrder";
import { safeProductImageUrl } from "@/lib/products/productImage";
import Footer from "@/components/Footer";

const addressSchema = z.object({
  line1: z.string().min(1, "Address is required"),
  line2: z.string().optional(),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  postalCode: z.string().min(1, "ZIP / postal code is required"),
  country: z.string().min(1, "Country is required"),
});

const billingAddressSchema = z.object({
  line1: z.string().optional(),
  line2: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  postalCode: z.string().optional(),
  country: z.string().optional(),
});

const checkoutSchema = z
  .object({
    guestEmail: z.email("Enter a valid email address"),
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    phone: z.string().min(7, "Enter a valid phone number"),
    shippingAddress: addressSchema,
    billingSameAsShipping: z.boolean(),
    billingAddress: billingAddressSchema,
    researchAgreement: z.boolean().refine((val) => val === true, "You must confirm RUO terms to place an order"),
  })
  .superRefine((data, ctx) => {
    if (!data.billingSameAsShipping) {
      const fields: Array<keyof typeof data.billingAddress> = [
        "line1",
        "city",
        "state",
        "postalCode",
        "country",
      ];
      for (const field of fields) {
        if (!data.billingAddress?.[field]) {
          ctx.addIssue({
            code: "custom",
            message: "This field is required",
            path: ["billingAddress", field],
          });
        }
      }
    }
  });

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutClient({ onOrderPlaced }: { onOrderPlaced?: () => void }) {
  const router = useRouter();
  const { data: session } = useSession();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartSubtotal();

  const [shippingMethods, setShippingMethods] = useState<ShippingMethodOption[]>([]);
  const [selectedMethodName, setSelectedMethodName] = useState<string | null>(null);
  const [isLoadingShipping, setIsLoadingShipping] = useState(true);

  const [fees, setFees] = useState<ProcessingFeeOption[]>([]);
  const [selectedFeeIds, setSelectedFeeIds] = useState<string[]>([]);

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    freeShipping: boolean;
  } | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isVerifyingCoupon, setIsVerifyingCoupon] = useState(false);

  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodSetting[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodOption | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      guestEmail: session?.user?.email || "",
      firstName: session?.user?.firstName || "",
      lastName: session?.user?.lastName || "",
      phone: "",
      shippingAddress: {
        line1: "",
        line2: "",
        city: "",
        state: "",
        postalCode: "",
        country: DEFAULT_COUNTRY,
      },
      billingSameAsShipping: true,
      billingAddress: {
        line1: "",
        line2: "",
        city: "",
        state: "",
        postalCode: "",
        country: DEFAULT_COUNTRY,
      },
      researchAgreement: true,
    },
  });

  const billingSameAsShipping = watch("billingSameAsShipping");
  const shippingCountry = watch("shippingAddress.country") || DEFAULT_COUNTRY;

  useEffect(() => {
    let cancelled = false;
    setIsLoadingShipping(true);
    getShippingMethods(shippingCountry, subtotal)
      .then((methods) => {
        if (cancelled) return;
        setShippingMethods(methods);
        setSelectedMethodName((current) => {
          if (current && methods.some((m) => m.method === current)) return current;
          return methods[0]?.method ?? null;
        });
      })
      .catch(() => {
        if (!cancelled) setShippingMethods([]);
      })
      .finally(() => {
        if (!cancelled) setIsLoadingShipping(false);
      });
    return () => {
      cancelled = true;
    };
  }, [shippingCountry, subtotal]);

  useEffect(() => {
    getActiveProcessingFees()
      .then(setFees)
      .catch(() => setFees([]));
  }, []);

  useEffect(() => {
    getPaymentMethodSettings()
      .then((methods) => {
        setPaymentMethods(methods);
        setPaymentMethod((current) => {
          if (current && methods.some((m) => m.value === current)) return current;
          return methods[0]?.value ?? null;
        });
      })
      .catch(() => setPaymentMethods([]));
  }, []);

  const selectedShippingMethod = useMemo(
    () => shippingMethods.find((m) => m.method === selectedMethodName) ?? shippingMethods[0] ?? null,
    [shippingMethods, selectedMethodName]
  );

  const discount = appliedCoupon?.discount ?? 0;
  const subtotalAfterDiscount = Math.max(0, subtotal - discount);
  const shippingCost = appliedCoupon?.freeShipping ? 0 : selectedShippingMethod?.price ?? 0;

  const mandatoryFees = fees.filter((f) => !f.isOptional);
  const optionalFees = fees.filter((f) => f.isOptional);

  function feeAmount(fee: ProcessingFeeOption): number {
    return fee.type === "percentage" ? (subtotalAfterDiscount * fee.amount) / 100 : fee.amount;
  }

  const mandatoryFeeTotal = mandatoryFees.reduce((sum, f) => sum + feeAmount(f), 0);
  const optionalFeeTotal = optionalFees
    .filter((f) => selectedFeeIds.includes(f.id))
    .reduce((sum, f) => sum + feeAmount(f), 0);
  const feeTotal = mandatoryFeeTotal + optionalFeeTotal;

  const total = Math.max(0, subtotalAfterDiscount + shippingCost + feeTotal);

  async function handleApplyCoupon() {
    if (!couponInput.trim()) return;
    setIsVerifyingCoupon(true);
    setCouponError(null);
    try {
      const result = await verifyCoupon(couponInput, subtotal);
      if (result.valid) {
        setAppliedCoupon({ code: result.code, discount: result.discount, freeShipping: result.freeShipping });
        setCouponError(null);
      } else {
        setAppliedCoupon(null);
        setCouponError(result.message);
      }
    } catch {
      setCouponError("Could not verify coupon. Please try again.");
    } finally {
      setIsVerifyingCoupon(false);
    }
  }

  function handleRemoveCoupon() {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponError(null);
  }

  function toggleOptionalFee(id: string) {
    setSelectedFeeIds((current) =>
      current.includes(id) ? current.filter((f) => f !== id) : [...current, id]
    );
  }

  function buildOrderInput(formData: CheckoutFormValues): Omit<CreateOrderInput, "paymentMethod"> {
    const shippingAddress = formData.shippingAddress;
    const billingAddress = formData.billingSameAsShipping
      ? formData.shippingAddress
      : {
          line1: formData.billingAddress?.line1 || "",
          line2: formData.billingAddress?.line2 || "",
          city: formData.billingAddress?.city || "",
          state: formData.billingAddress?.state || "",
          postalCode: formData.billingAddress?.postalCode || "",
          country: formData.billingAddress?.country || DEFAULT_COUNTRY,
        };

    return {
      items: useCartStore.getState().items.map((line) => ({
        productId: line.productId,
        variantSku: line.variantSku,
        variantTitle: line.variantTitle,
        quantity: line.quantity,
        priceSnapshot: line.priceSnapshot,
        productSnapshot: line.product,
      })),
      shippingAddress,
      billingAddress,
      shippingMethod: {
        method: selectedShippingMethod?.method || "Standard Shipping",
        price: shippingCost,
      },
      couponCode: appliedCoupon?.code || null,
      selectedFeeIds,
      guestEmail: formData.guestEmail,
      userId: session?.user?.id ?? null,
      customerFirstName: formData.firstName,
      customerLastName: formData.lastName,
      customerPhone: formData.phone,
    };
  }

  const onContinueToPayment = handleSubmit(
    async (formData) => {
      setSubmitError(null);
      if (!paymentMethod) {
        setSubmitError("Please select a payment method.");
        return;
      }
      setIsSubmitting(true);
      try {
        const orderInput = buildOrderInput(formData);

        if (paymentMethod === "axiomonepay") {
          const result = await createAxiomonepayPayment(orderInput);
          if (!result.redirectUrl) {
            setSubmitError(result.error || "Something went wrong while placing your order. Please try again.");
            setIsSubmitting(false);
            return;
          }
          onOrderPlaced?.();
          if (result.orderId) setPendingRedirectOrder(result.orderId);
          useCartStore.getState().clear();
          window.location.href = result.redirectUrl;
          return;
        }

        const result = await createPayloadOrder({ ...orderInput, paymentMethod });
        if (!result.ok) {
          setSubmitError(result.message);
          setIsSubmitting(false);
          return;
        }
        onOrderPlaced?.();
        useCartStore.getState().clear();
        router.push(`/order-confirmation/${result.orderId}`);
      } catch (err) {
        console.error("Failed to place order:", err);
        setSubmitError("Something went wrong while placing your order. Please try again.");
        setIsSubmitting(false);
      }
    },
    (formErrors) => {
      console.warn("Checkout validation errors:", formErrors);
      // Auto-scroll to the first invalid field so user gets immediate visual feedback
      const keys = Object.keys(formErrors);
      if (keys.length > 0) {
        const firstKey = keys[0];
        const el =
          document.querySelector(`[name="${firstKey}"]`) ||
          document.querySelector(`[name^="${firstKey}"]`) ||
          document.querySelector(`[name*="${firstKey}"]`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          (el as HTMLElement).focus?.();
        }
      }
    }
  );

  const itemCount = items.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#060B18] text-white font-caviar antialiased relative overflow-x-clip">
      {/* Ambient Royal Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_75%_60%_at_50%_-10%,rgba(37,99,235,0.24),rgba(30,64,175,0.08)_55%,transparent_100%)]"
      />
      <div className="relative px-4 sm:px-8 md:px-12 lg:px-16 pt-10 sm:pt-14 pb-20 max-w-7xl mx-auto">
        {/* EDITORIAL HEADER */}
        <div className="mb-8 sm:mb-12">
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#60A5FA] mb-2">
            Axiom One Research · Secure Dispatch
          </span>
          <h1 className="font-butler text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white">
            Checkout
          </h1>
        </div>

        <form
          onSubmit={onContinueToPayment}
          className="grid grid-cols-1 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_460px] gap-10 lg:gap-14 items-start"
        >
          {/* ========================================================================= */}
          {/* LEFT COLUMN: INFORMATION, DELIVERY & PAYMENT                              */}
          {/* ========================================================================= */}
          <div className="flex flex-col gap-10 sm:gap-12">
            {/* 1. INFORMATION SECTION */}
            <section>
              <div className="flex items-baseline justify-between border-b border-[#3B82F6]/30 pb-3 mb-6">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#2563EB]/25 border border-[#60A5FA]/40 text-xs font-bold text-[#93C5FD]">
                    01
                  </span>
                  Information
                </h2>
                {!session && (
                  <Link
                    href="/login?callbackUrl=/checkout"
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    Already have an account? <span className="underline font-medium text-[#60A5FA]">Log in</span>
                  </Link>
                )}
              </div>

              {/* Personal Information */}
              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#93C5FD] mb-4">
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="First name"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("firstName")}
                    />
                    {errors.firstName && (
                      <p className="text-xs text-red-400 mt-1">{errors.firstName.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Last name"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("lastName")}
                    />
                    {errors.lastName && (
                      <p className="text-xs text-red-400 mt-1">{errors.lastName.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="Phone number"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("phone")}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-400 mt-1">{errors.phone.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("guestEmail")}
                    />
                    {errors.guestEmail && (
                      <p className="text-xs text-red-400 mt-1">{errors.guestEmail.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipping Information */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#93C5FD] mb-4">
                  Shipping Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Country / Region"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("shippingAddress.country")}
                    />
                    {errors.shippingAddress?.country && (
                      <p className="text-xs text-red-400 mt-1">{errors.shippingAddress.country.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="City"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("shippingAddress.city")}
                    />
                    {errors.shippingAddress?.city && (
                      <p className="text-xs text-red-400 mt-1">{errors.shippingAddress.city.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Address line 1"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("shippingAddress.line1")}
                    />
                    {errors.shippingAddress?.line1 && (
                      <p className="text-xs text-red-400 mt-1">{errors.shippingAddress.line1.message}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="Apartment, suite, unit (optional)"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("shippingAddress.line2")}
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="State / Province"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("shippingAddress.state")}
                    />
                    {errors.shippingAddress?.state && (
                      <p className="text-xs text-red-400 mt-1">{errors.shippingAddress.state.message}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Zip / Postal code"
                      className="w-full bg-[#0D182E]/80 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:bg-[#101E3A] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                      {...register("shippingAddress.postalCode")}
                    />
                    {errors.shippingAddress?.postalCode && (
                      <p className="text-xs text-red-400 mt-1">{errors.shippingAddress.postalCode.message}</p>
                    )}
                  </div>
                </div>

                {/* Billing address checkbox */}
                <div className="mt-5 pt-3">
                  <label className="inline-flex items-center gap-2.5 text-sm text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded border-white/30 bg-transparent text-[#2563EB] accent-[#2563EB]"
                      {...register("billingSameAsShipping")}
                    />
                    <span>Billing address same as shipping</span>
                  </label>
                </div>

                {/* Billing Address Details if unchecked */}
                {!billingSameAsShipping && (
                  <div className="mt-6 p-5 border border-[#3B82F6]/30 bg-gradient-to-b from-[#0E1930] to-[#0A1224] rounded-xl">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#93C5FD] mb-4">
                      Billing Address
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Billing address"
                          className="w-full bg-[#081022]/90 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                          {...register("billingAddress.line1")}
                        />
                        {errors.billingAddress?.line1 && (
                          <p className="text-xs text-red-400 mt-1">{errors.billingAddress.line1.message}</p>
                        )}
                      </div>
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          placeholder="Apartment, suite (optional)"
                          className="w-full bg-[#081022]/90 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                          {...register("billingAddress.line2")}
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="City"
                          className="w-full bg-[#081022]/90 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                          {...register("billingAddress.city")}
                        />
                        {errors.billingAddress?.city && (
                          <p className="text-xs text-red-400 mt-1">{errors.billingAddress.city.message}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="State"
                          className="w-full bg-[#081022]/90 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                          {...register("billingAddress.state")}
                        />
                        {errors.billingAddress?.state && (
                          <p className="text-xs text-red-400 mt-1">{errors.billingAddress.state.message}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="ZIP / Postal code"
                          className="w-full bg-[#081022]/90 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                          {...register("billingAddress.postalCode")}
                        />
                        {errors.billingAddress?.postalCode && (
                          <p className="text-xs text-red-400 mt-1">{errors.billingAddress.postalCode.message}</p>
                        )}
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Country"
                          className="w-full bg-[#081022]/90 border border-[#3B82F6]/25 rounded-md px-3.5 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]/40 transition-colors dark-glass-input"
                          {...register("billingAddress.country")}
                        />
                        {errors.billingAddress?.country && (
                          <p className="text-xs text-red-400 mt-1">{errors.billingAddress.country.message}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>

            {/* 2. DELIVERY SECTION */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-5 pb-3 border-b border-[#3B82F6]/30 flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#2563EB]/25 border border-[#60A5FA]/40 text-xs font-bold text-[#93C5FD]">
                  02
                </span>
                Delivery
              </h2>

              {isLoadingShipping ? (
                <div className="flex items-center gap-2 py-4 text-sm text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin text-[#60A5FA]" />
                  Calculating courier options…
                </div>
              ) : (
                <div className="space-y-3">
                  {shippingMethods.map((method) => {
                    const isFree = appliedCoupon?.freeShipping && !method.isInternational;
                    const displayPrice = isFree ? 0 : method.price;
                    const isSelected = selectedMethodName === method.method;
                    return (
                      <label
                        key={method.method}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-lg border transition-all cursor-pointer group select-none ${
                          isSelected
                            ? "bg-[#102042] border-[#3B82F6] shadow-[0_0_20px_rgba(37,99,235,0.2)]"
                            : "bg-[#0B1426]/75 border-white/10 hover:border-[#3B82F6]/40"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shippingMethodOption"
                            className="w-4 h-4 accent-[#3B82F6] cursor-pointer"
                            checked={isSelected}
                            onChange={() => setSelectedMethodName(method.method)}
                          />
                          <div>
                            <span className={`text-base tracking-tight ${isSelected ? "font-bold text-white" : "font-normal text-slate-200"}`}>
                              {method.method}
                            </span>
                            {method.estimatedDays && (
                              <p className="text-xs text-slate-400">
                                Delivery within {method.estimatedDays} business day{method.estimatedDays === 1 ? "" : "s"}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className={`text-sm font-semibold ${displayPrice === 0 ? "text-emerald-400" : "text-[#93C5FD]"}`}>
                          {displayPrice === 0 ? "Free" : `$${displayPrice.toFixed(2)}`}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </section>

            {/* 3. OPTIONAL ADD-ONS (IF CONFIGURED) */}
            {optionalFees.length > 0 && (
              <section>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-4 pb-2 border-b border-white/15">
                  Laboratory Add-ons
                </h2>
                <div className="divide-y divide-white/10 border-b border-white/10">
                  {optionalFees.map((fee) => (
                    <label key={fee.id} className="flex items-center justify-between py-3 cursor-pointer group select-none">
                      <span className="flex items-center gap-3 text-base text-slate-200">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded accent-[#2563EB] cursor-pointer"
                          checked={selectedFeeIds.includes(fee.id)}
                          onChange={() => toggleOptionalFee(fee.id)}
                        />
                        {fee.name}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {fee.type === "percentage" ? `${fee.amount}%` : `$${fee.amount.toFixed(2)}`}
                      </span>
                    </label>
                  ))}
                </div>
              </section>
            )}

            {/* 4. PAYMENT SECTION */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-5 pb-3 border-b border-[#3B82F6]/30 flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#2563EB]/25 border border-[#60A5FA]/40 text-xs font-bold text-[#93C5FD]">
                  03
                </span>
                Payment
              </h2>

              {paymentMethods.length === 0 && (
                <div className="text-xs text-red-300 bg-red-950/50 border border-red-500/30 p-3 mb-6 rounded-md">
                  No payment methods are currently available. Please check back shortly.
                </div>
              )}

              <div className="space-y-3 mb-6">
                {paymentMethods.map((pm) => {
                  const isSelected = paymentMethod === pm.value;
                  return (
                    <label
                      key={pm.value}
                      className={`flex items-center justify-between px-4 py-4 rounded-lg border transition-all cursor-pointer group select-none ${
                        isSelected
                          ? "bg-[#102042] border-[#3B82F6] shadow-[0_0_20px_rgba(37,99,235,0.2)]"
                          : "bg-[#0B1426]/75 border-white/10 hover:border-[#3B82F6]/40"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethodSelection"
                          className="w-4 h-4 accent-[#3B82F6] cursor-pointer"
                          checked={isSelected}
                          onChange={() => setPaymentMethod(pm.value)}
                        />
                        <div>
                          <p className={`text-base ${isSelected ? "font-bold text-white" : "font-normal text-slate-200"}`}>
                            {pm.label}
                          </p>
                          <p className="text-xs text-slate-400">
                            {pm.description}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs uppercase tracking-wider font-bold border ${
                          isSelected
                            ? "bg-[#2563EB]/30 border-[#60A5FA]/60 text-white"
                            : "bg-[#2563EB]/10 border-[#3B82F6]/25 text-[#93C5FD]"
                        }`}
                      >
                        {pm.label}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Research agreement checkbox */}
              <div className="mb-6">
                <label className="flex items-start gap-2.5 text-sm text-slate-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    {...register("researchAgreement")}
                    className="w-4 h-4 mt-0.5 rounded border-white/30 text-[#2563EB] accent-[#2563EB]"
                  />
                  <span>
                    I confirm that all items are ordered strictly for laboratory in-vitro research use only (RUO) and agree to data processing policies.
                  </span>
                </label>
                {errors.researchAgreement && (
                  <p className="text-xs text-red-400 mt-1">{errors.researchAgreement.message}</p>
                )}
              </div>

              {/* Validation errors summary near the button */}
              {Object.keys(errors).length > 0 && (
                <div className="text-xs font-semibold text-red-300 bg-red-950/50 border border-red-500/30 p-3 mb-4 rounded-md">
                  Please complete the required details above before placing your order.
                </div>
              )}

              {submitError && (
                <div className="text-xs text-red-300 bg-red-950/50 border border-red-500/30 p-3 mb-6 rounded-md">
                  {submitError}
                </div>
              )}

              {/* PAY AND PLACE ORDER BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting || !paymentMethod}
                className="group relative w-full py-4 px-6 bg-gradient-to-r from-[#2563EB] via-[#1D4ED8] to-[#1E40AF] hover:from-[#3B82F6] hover:via-[#2563EB] hover:to-[#1D4ED8] disabled:opacity-50 disabled:cursor-not-allowed text-white border border-[#60A5FA]/40 hover:border-[#93C5FD]/60 rounded-md shadow-[0_10px_28px_rgba(37,99,235,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_14px_34px_rgba(37,99,235,0.5),inset_0_1px_0_rgba(255,255,255,0.25)] transition-all duration-200 active:scale-[0.99] cursor-pointer flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-blue-100" />
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
                      Processing Order…
                    </span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-blue-200 group-hover:text-white transition-colors" />
                    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
                      Pay and Place Order
                    </span>
                    <span className="h-3.5 w-px bg-white/30" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-semibold tracking-wider text-blue-100">
                      ${total.toFixed(2)}
                    </span>
                  </>
                )}
              </button>
            </section>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: SHOPPING BAG & ORDER SUMMARY                                */}
          {/* ========================================================================= */}
          <div className="lg:sticky lg:top-28 bg-gradient-to-b from-[#0F1B36] to-[#0A1224] border border-[#3B82F6]/30 rounded-xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(15,40,95,0.4)]">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white pb-3 border-b border-[#3B82F6]/25 mb-4 flex items-center justify-between">
              <span>Shopping Bag</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#2563EB]/25 border border-[#60A5FA]/40 text-xs font-bold text-[#93C5FD]">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            </h2>

            {/* Item List with Dividers & Portrait Thumbnails */}
            <div className="divide-y divide-white/10 border-b border-white/10 max-h-[380px] overflow-y-auto pr-1">
              {items.map((line) => (
                <div key={line.lineId} className="py-4 flex gap-4 items-center justify-between">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-14 h-18 sm:w-16 sm:h-20 shrink-0 bg-white border border-white/15 rounded overflow-hidden flex items-center justify-center relative">
                      {line.product.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={safeProductImageUrl(line.product.imageUrl)}
                          alt={line.product.name}
                          className="w-full h-full max-h-full max-w-full object-contain p-1"
                        />
                      ) : (
                        <span className="text-[9px] text-slate-400 font-mono">VIAL</span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-semibold uppercase text-white truncate">
                        {line.product.name}
                      </p>
                      <div className="text-xs text-slate-400 space-y-0.5 mt-0.5">
                        {line.variantTitle && <p>Size: {line.variantTitle}</p>}
                        <p>Quantity: {line.quantity}</p>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-sm sm:text-base font-bold text-white">
                      ${(line.priceSnapshot * line.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Promocode Input Row */}
            <div className="py-4 border-b border-white/10">
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-[#060B18] border border-white/15 rounded px-3 py-2 text-sm">
                  <span className="text-slate-200 font-medium">
                    Code <strong className="font-bold text-[#60A5FA]">{appliedCoupon.code}</strong> applied (-${appliedCoupon.discount.toFixed(2)})
                  </span>
                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="text-slate-400 hover:text-white ml-2"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Promocode"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 bg-[#060B18] border border-white/20 rounded-[4px] px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={isVerifyingCoupon}
                    className="px-5 py-2.5 bg-white hover:bg-blue-50 disabled:opacity-50 text-[#060B18] rounded-[4px] text-sm font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                  >
                    {isVerifyingCoupon ? "…" : "APPLY"}
                  </button>
                </div>
              )}
              {couponError && <p className="text-xs text-red-400 mt-1">{couponError}</p>}
            </div>

            {/* Cost Breakdown */}
            <div className="py-4 space-y-2.5 text-sm text-slate-300 border-b border-white/10">
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-white font-medium">
                  {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount</span>
                  <span className="font-medium">-${discount.toFixed(2)}</span>
                </div>
              )}

              {mandatoryFees.map((fee) => (
                <div key={fee.id} className="flex justify-between">
                  <span>
                    {fee.name}
                    {fee.type === "percentage" ? ` (${fee.amount}%)` : ""}
                  </span>
                  <span className="text-white font-medium">${feeAmount(fee).toFixed(2)}</span>
                </div>
              ))}

              {optionalFees
                .filter((fee) => selectedFeeIds.includes(fee.id))
                .map((fee) => (
                  <div key={fee.id} className="flex justify-between">
                    <span>
                      {fee.name}
                      {fee.type === "percentage" ? ` (${fee.amount}%)` : ""}
                    </span>
                    <span className="text-white font-medium">${feeAmount(fee).toFixed(2)}</span>
                  </div>
                ))}
            </div>

            {/* Total Row */}
            <div className="mt-4 px-4 py-3.5 rounded-lg bg-[#2563EB]/15 border border-[#3B82F6]/30 flex items-baseline justify-between text-white">
              <span className="text-sm font-semibold uppercase tracking-wider text-[#93C5FD]">Total</span>
              <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                ${total.toFixed(2)}
              </span>
            </div>

            {/* Trust Assurance Bar */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#60A5FA]" /> Encrypted Checkout
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#60A5FA]" /> RUO Verified
              </span>
              <span>•</span>
              <span>Cold-Chain Transit</span>
            </div>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
}
