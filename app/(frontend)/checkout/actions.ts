"use server";

import { getPayload } from "payload";
import config from "@payload-config";
import { FREE_SHIPPING_THRESHOLD, DEFAULT_COUNTRY } from "@/lib/shipping/constants";
import { getNextOrderNumber } from "@/lib/orders/counter";
import { findProductByAnyId } from "@/lib/orders/findProduct";
import { reserveStock, releaseStock, type StockLine } from "@/lib/orders/inventory";
import { reserveCouponUsage, releaseCouponUsage } from "@/lib/orders/coupons";
import { getEffectivePrice } from "@/lib/types/shop";
import { cookies } from "next/headers";

import { signOrderAccessToken } from "@/lib/orders/orderAccessToken";
import {
  buildOrderAccessCookieOptions,
  checkoutCookieMaxAgeSeconds,
  orderAccessCookieName,
} from "@/lib/orders/orderAccessCookie";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type ShippingMethodOption = {
  method: string;
  price: number;
  estimatedDays?: number | null;
  isInternational?: boolean | null;
};

export type ProcessingFeeOption = {
  id: string;
  name: string;
  amount: number;
  type: "fixed_amount" | "percentage";
  isOptional: boolean;
};

export type CouponVerification =
  | { valid: true; code: string; discount: number; freeShipping: boolean; type: string }
  | { valid: false; message: string };

export type AddressInput = {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type CheckoutItemInput = {
  productId: string | number;
  variantSku?: string;
  variantTitle?: string;
  quantity: number;
  priceSnapshot: number;
  productSnapshot?: unknown;
};

export type PaymentMethodOption =
  | "stripe"
  | "zelle"
  | "venmo"
  | "cashapp"
  | "amex"
  | "circoflows"
  | "stripe_link"
  | "axiomonepay";

export type CreateOrderInput = {
  items: CheckoutItemInput[];
  shippingAddress: AddressInput;
  billingAddress: AddressInput;
  shippingMethod: { method: string; price: number };
  couponCode?: string | null;
  selectedFeeIds?: string[];
  paymentMethod: PaymentMethodOption;
  guestEmail?: string | null;
  userId?: string | number | null;
  customerFirstName?: string;
  customerLastName?: string;
  customerPhone?: string;
};

// ---------------------------------------------------------------------------
// Shipping
// ---------------------------------------------------------------------------

const FALLBACK_DOMESTIC_METHODS: ShippingMethodOption[] = [
  { method: "Standard Shipping", price: 25, estimatedDays: 5, isInternational: false },
  { method: "Express Shipping", price: 50, estimatedDays: 2, isInternational: false },
];

const FALLBACK_INTERNATIONAL_METHOD: ShippingMethodOption = {
  method: "International Shipping",
  price: 50,
  estimatedDays: 14,
  isInternational: true,
};

export async function getShippingMethods(
  country: string,
  subtotal: number
): Promise<ShippingMethodOption[]> {
  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "shippingzones",
    limit: 1,
    overrideAccess: true,
  });

  const zone = docs[0] as any;
  const rawMethods: any[] = Array.isArray(zone?.methods) && zone.methods.length > 0 ? zone.methods : [];

  const allMethods = rawMethods.length > 0
    ? rawMethods.map((m) => ({
        method: String(m.method),
        price: Number(m.price) || 0,
        estimatedDays: m.estimatedDays ?? null,
        isInternational: !!m.isInternational,
        minOrderAmount: typeof m.minOrderAmount === "number" ? m.minOrderAmount : null,
      }))
    : [
        ...FALLBACK_DOMESTIC_METHODS.map((m) => ({ ...m, minOrderAmount: null })),
        { ...FALLBACK_INTERNATIONAL_METHOD, minOrderAmount: null },
      ];

  // International: a single method entirely replaces the domestic set and ignores
  // minOrderAmount / free-shipping-threshold rules.
  if (country && country !== DEFAULT_COUNTRY) {
    const intl = allMethods.find((m) => m.isInternational);
    const resolved = intl ?? FALLBACK_INTERNATIONAL_METHOD;
    return [
      {
        method: resolved.method,
        price: resolved.price,
        estimatedDays: resolved.estimatedDays,
        isInternational: true,
      },
    ];
  }

  const domestic = allMethods.filter((m) => !m.isInternational);
  const visible = domestic.filter((m) => !m.minOrderAmount || subtotal >= m.minOrderAmount);
  const pool = visible.length > 0 ? visible : domestic;

  if (pool.length === 0) {
    return [FALLBACK_DOMESTIC_METHODS[0]];
  }

  // Waive the price of the cheapest ("standard") domestic method once the free
  // shipping subtotal threshold has been met.
  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    const cheapest = pool.reduce((a, b) => (b.price < a.price ? b : a), pool[0]);
    return pool.map((m) => ({
      method: m.method,
      price: m.method === cheapest.method ? 0 : m.price,
      estimatedDays: m.estimatedDays,
      isInternational: m.isInternational,
    }));
  }

  return pool.map((m) => ({
    method: m.method,
    price: m.price,
    estimatedDays: m.estimatedDays,
    isInternational: m.isInternational,
  }));
}

// ---------------------------------------------------------------------------
// Processing fees
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Payment methods
// ---------------------------------------------------------------------------

export type PaymentMethodSetting = {
  value: PaymentMethodOption;
  label: string;
  description: string;
};

// Reads fresh on every call (no caching) — a save in /pb-console takes effect on the very next
// checkout page load and the very next order submission, with nothing to redeploy or invalidate.
export async function getPaymentMethodSettings(): Promise<PaymentMethodSetting[]> {
  const payload = await getPayload({ config });
  const settings = await payload.findGlobal({ slug: "payment-methods-settings", overrideAccess: true });
  const rows: any[] = Array.isArray((settings as any)?.methods) ? (settings as any).methods : [];

  return rows
    .filter((row) => row?.enabled && row?.method)
    .map((row) => ({
      value: row.method as PaymentMethodOption,
      label: String(row.label ?? row.method),
      description: String(row.description ?? ""),
    }));
}

export async function getActiveProcessingFees(): Promise<ProcessingFeeOption[]> {
  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "processing-fees",
    where: { isActive: { equals: true } },
    limit: 100,
    overrideAccess: true,
  });

  return (docs as any[]).map((fee) => ({
    id: String(fee.id),
    name: String(fee.name),
    amount: Number(fee.amount) || 0,
    type: fee.type === "percentage" ? "percentage" : "fixed_amount",
    isOptional: !!fee.isOptional,
  }));
}

// ---------------------------------------------------------------------------
// Coupons
// ---------------------------------------------------------------------------

export async function verifyCoupon(code: string, subtotal: number): Promise<CouponVerification> {
  const normalized = (code || "").trim().toUpperCase();
  if (!normalized) {
    return { valid: false, message: "Please enter a coupon code." };
  }

  const payload = await getPayload({ config });

  const { docs } = await payload.find({
    collection: "coupons",
    where: { code: { equals: normalized } },
    limit: 1,
    overrideAccess: true,
  });

  const coupon = docs[0] as any;
  if (!coupon) {
    return { valid: false, message: "Invalid coupon code." };
  }
  if (!coupon.isActive) {
    return { valid: false, message: "This coupon is no longer active." };
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
    return { valid: false, message: "This coupon has expired." };
  }
  if (typeof coupon.minSpend === "number" && coupon.minSpend > 0 && subtotal < coupon.minSpend) {
    return {
      valid: false,
      message: `This coupon requires a minimum order of $${coupon.minSpend.toFixed(2)}.`,
    };
  }
  if (
    typeof coupon.usageLimit === "number" &&
    coupon.usageLimit > 0 &&
    (Number(coupon.usageCount) || 0) >= coupon.usageLimit
  ) {
    return { valid: false, message: "This coupon has reached its usage limit." };
  }

  const freeShipping = !!coupon.freeShipping || coupon.type === "free_shipping";
  let discount = 0;

  switch (coupon.type) {
    case "percentage":
      discount = (subtotal * (Number(coupon.value) || 0)) / 100;
      break;
    case "fixed_amount":
      discount = Number(coupon.value) || 0;
      break;
    case "store_credit":
      discount = Number(coupon.remainingBalance ?? coupon.storeCreditAmount) || 0;
      break;
    default:
      discount = 0;
  }

  discount = Math.max(0, Math.min(discount, subtotal));

  return { valid: true, code: normalized, discount, freeShipping, type: String(coupon.type) };
}

// ---------------------------------------------------------------------------
// Order creation
// ---------------------------------------------------------------------------

/**
 * Either the created order, or an explicit, user-actionable refusal. A refusal is returned rather
 * than thrown so checkout can show a specific message instead of a generic failure. Every refusal
 * is produced before any stock or coupon is reserved, so no order exists and nothing needs undoing.
 */
export type CreateOrderResult =
  | { ok: true; orderId: string; orderNumber: string; total: number }
  | {
      ok: false;
      reason: "shipping_options_changed" | "out_of_stock" | "payment_method_disabled" | "server_error";
      message: string;
      availableMethods?: ShippingMethodOption[];
    };
// ---------------------------------------------------------------------------

export async function createPayloadOrder(
  input: CreateOrderInput
): Promise<CreateOrderResult> {
  try {
    return await createPayloadOrderImpl(input);
  } catch (err) {
    // Next masks server-action errors in production; log the real cause so it shows in Vercel logs.
    console.error("createPayloadOrder failed:", {
      paymentMethod: input.paymentMethod,
      itemCount: input.items?.length,
      productIds: input.items?.map((i) => i.productId),
      message: err instanceof Error ? err.message : String(err),
      data: (err as any)?.data,
      stack: err instanceof Error ? err.stack : undefined,
    });
    return {
      ok: false,
      reason: "server_error",
      message: err instanceof Error ? err.message : "Failed to place order. Please try again.",
    };
  }
}

async function createPayloadOrderImpl(
  input: CreateOrderInput
): Promise<CreateOrderResult> {
  const payload = await getPayload({ config });

  // Never trust the client's choice of payment method either — it's just a radio button value in
  // the same editable form submission. Re-check it against the admin-configured enabled list, so
  // disabling a method in /pb-console actually blocks orders placed with it, not just hides it.
  const enabledPaymentMethods = await getPaymentMethodSettings();
  if (!enabledPaymentMethods.some((m) => m.value === input.paymentMethod)) {
    return {
      ok: false,
      reason: "payment_method_disabled",
      message: "That payment method is no longer available. Please choose another.",
    };
  }

  // Never trust item prices from the client — the cart is plain localStorage state and
  // trivially editable. Re-fetch each product (and matching variant, if any) from the
  // database and price every line item from that, ignoring `item.priceSnapshot` entirely.
  const verifiedItems = await Promise.all(
    input.items.map(async (item) => {
      const product = await findProductByAnyId(payload, item.productId);
      if (!product) {
        throw new Error(`Product ${item.productId} no longer exists.`);
      }

      let unitPrice = getEffectivePrice(product.price as number, product.salePrice as number | undefined);
      if (product.hasVariants && item.variantSku) {
        const variant = (product.variants as any[] | undefined)?.find((v) => v.sku === item.variantSku);
        if (!variant) {
          throw new Error(`Variant ${item.variantSku} not found on product ${product.name}.`);
        }
        unitPrice = getEffectivePrice(variant.price, variant.salePrice);
      }

      return { ...item, priceSnapshot: unitPrice, productId: product.id };
    })
  );

  const subtotal = verifiedItems.reduce(
    (sum, item) => sum + item.priceSnapshot * item.quantity,
    0
  );

  let discountTotal = 0;
  let freeShipping = false;
  // Only a coupon that actually verified is recorded/counted; an invalid code is silently ignored.
  let appliedCouponCode: string | null = null;

  if (input.couponCode) {
    const verification = await verifyCoupon(input.couponCode, subtotal);
    if (verification.valid) {
      discountTotal = verification.discount;
      freeShipping = verification.freeShipping;
      appliedCouponCode = verification.code;
    }
  }

  const subtotalAfterDiscount = Math.max(0, subtotal - discountTotal);
  // Never trust the client's shipping price. It arrives in the same editable payload as the item
  // prices, which are already re-derived from the database above; shipping was the one money field
  // still taken on trust, so "Express Shipping" at price 0 was accepted as-is. Re-resolve the
  // quoted method by name against the authoritative list for this destination and price it there.
  const requestedShippingMethod = String(input.shippingMethod?.method ?? "");
  const availableShippingMethods = await getShippingMethods(
    input.shippingAddress?.country || DEFAULT_COUNTRY,
    subtotal
  );
  const resolvedShippingMethod = availableShippingMethods.find(
    (m) => m.method === requestedShippingMethod
  );
  if (!resolvedShippingMethod) {
    // The quoted method is gone — typically a CMS price or zone change between page load and submit
    // moved the order across a free-shipping or minimum-order threshold. Refuse explicitly instead of
    // throwing, and never substitute a different or dearer method without the customer agreeing.
    return {
      ok: false,
      reason: "shipping_options_changed",
      message:
        "Shipping options for your address have changed since you started checkout. Please review the shipping choices and place your order again.",
      availableMethods: availableShippingMethods,
    };
  }
  // Pulled out as plain values: the narrowing above does not reach into the nested insertOrder closure.
  const shippingMethodName: string = resolvedShippingMethod.method;
  const shippingTotal = freeShipping ? 0 : Math.max(0, Number(resolvedShippingMethod.price) || 0);

  const activeFees = await getActiveProcessingFees();
  const appliedFees: Array<{
    feeId: number;
    feeName: string;
    amount: number;
    feeType: "fixed_amount" | "percentage";
    percentage: number | null;
  }> = [];
  let feeTotal = 0;

  for (const fee of activeFees) {
    const shouldApply = !fee.isOptional || (input.selectedFeeIds ?? []).includes(fee.id);
    if (!shouldApply) continue;
    const rawAmount = fee.type === "percentage" ? subtotalAfterDiscount * (fee.amount / 100) : fee.amount;
    // Percentage fees land on fractions of a cent (e.g. 54.98 * 0.05 = 2.7490000000000006);
    // round to cents so the stored/displayed total is always a clean dollar amount.
    const amount = Math.round(rawAmount * 100) / 100;
    feeTotal += amount;
    appliedFees.push({
      feeId: Number(fee.id),
      feeName: fee.name,
      amount,
      feeType: fee.type,
      percentage: fee.type === "percentage" ? fee.amount : null,
    });
  }

  const taxTotal = 0;
  const total = Math.round(Math.max(0, subtotalAfterDiscount + shippingTotal + feeTotal + taxTotal) * 100) / 100;

  // Hold the stock and the coupon use *before* creating the order. Both are atomic, so concurrent
  // checkouts can't oversell or exceed a coupon's usage limit; they're rolled back if anything
  // below fails, and released again if the order is later cancelled or refunded.
  const stockLines: StockLine[] = verifiedItems.map((item) => ({
    productId: item.productId as number | string,
    variantSku: item.variantSku ?? null,
    quantity: Number(item.quantity) || 1,
  }));
  await reserveStock(
    payload,
    stockLines,
    Object.fromEntries(verifiedItems.map((i) => [String(i.productId), (i.productSnapshot as any)?.name || ""]))
  );

  let couponReserved = false;
  if (appliedCouponCode) {
    couponReserved = await reserveCouponUsage(payload, appliedCouponCode, discountTotal);
    if (!couponReserved) {
      await releaseStock(payload, stockLines).catch(() => {});
      throw new Error("This coupon has reached its usage limit.");
    }
  }

  try {
    return await insertOrder();
  } catch (err) {
    await releaseStock(payload, stockLines).catch((e) => console.error("Failed to release stock:", e));
    if (couponReserved && appliedCouponCode) {
      await releaseCouponUsage(payload, appliedCouponCode, discountTotal).catch(() => {});
    }
    throw err;
  }

  async function insertOrder(): Promise<CreateOrderResult> {
  const orderNumber = await getNextOrderNumber(payload);

  const orderItems = verifiedItems.map((item) => ({
    product: item.productId,
    variantTitle: item.variantTitle,
    variant: item.variantSku,
    price: item.priceSnapshot,
    quantity: item.quantity,
    productSnapshot: item.productSnapshot ?? null,
  }));

  const isGuest = !input.userId;
  const normalizedGuestEmail = input.guestEmail?.trim().toLowerCase() || undefined;

  const order: any = await payload.create({
    collection: "orders",
    data: {
      orderNumber,
      // Payload's relationship validator requires a real `number` for a numeric-ID collection like
      // `users` — a numeric-looking string (what the session always carries) is rejected outright.
      owner: isGuest ? undefined : Number(input.userId),
      guestEmail: isGuest ? normalizedGuestEmail : undefined,
      customerFirstName: input.customerFirstName,
      customerLastName: input.customerLastName,
      customerPhone: input.customerPhone,
      items: orderItems,
      shippingAddress: input.shippingAddress,
      billingAddress: input.billingAddress,
      status: "pending",
      paymentStatus: "unpaid",
      fulfillmentStatus: "unfulfilled",
      subtotal,
      discountTotal,
      shippingTotal,
      taxTotal,
      feeTotal,
      total,
      appliedFees,
      shippingMethod: shippingMethodName,
      paymentMethod: input.paymentMethod,
      couponCode: appliedCouponCode || undefined,
      orderSource: "web",
      isFinalized: false,
    } as any,
    overrideAccess: true,
  });

  // Capability for the receipt page: order ids are sequential, so the confirmation route cannot
  // authorise on the id alone (guests have no session to check). The token is now set as an
  // HttpOnly cookie instead of being returned to the browser, so it never reaches the URL — and
  // therefore never reaches browser history, access logs, the Referer header or analytics.
  //
  // This runs in a Server Action, one of the two places Next allows a cookie to be set; a Server
  // Component cannot. Setting it here also means the cookie is already in place before Stripe
  // redirects back from a 3DS challenge.
  const cookieName = orderAccessCookieName(order.id);
  const cookieOptions = buildOrderAccessCookieOptions({
    orderId: order.id,
    maxAgeSeconds: checkoutCookieMaxAgeSeconds(),
  });
  //
  // Isolated on purpose. By this point the order row exists, stock and coupon usage are reserved,
  // and for a card payment the intent may already be confirmed — the point of no return has
  // passed. Letting a cookie failure reach the outer catch would report "server_error" for an
  // order that was genuinely placed, and the customer's natural response is to pay again.
  //
  // Losing the cookie costs convenience, not access: the confirmation email carries its own
  // token, and a signed-in owner or an admin is authorised without it. So this failure is logged
  // and the order still returns ok. Only this write is guarded — order creation, inventory and
  // coupon errors are all raised before here and still propagate untouched. The log records the
  // order id and the error only, never the token or the cookie value.
  try {
    if (cookieName && cookieOptions) {
      (await cookies()).set(cookieName, signOrderAccessToken(order.id), cookieOptions);
    }
  } catch (err) {
    console.error("Order access cookie could not be set; order was still created", {
      orderId: String(order.id),
      message: err instanceof Error ? err.message : String(err),
    });
  }

  return {
    ok: true,
    orderId: String(order.id),
    orderNumber,
    total,
  };
  }
}

// ---------------------------------------------------------------------------
// Stripe
//
// The embedded card-checkout flow (PaymentIntent + Elements) was removed: the team
// decided on manual invoicing instead. Payment is now always confirmed by a human —
// see the "zelle" / "venmo" / "cashapp" / "amex" / "circoflows" / "stripe_link" manual
// payment methods above, and the admin's paymentStatus field. The Stripe webhook route
// (app/api/webhooks/stripe/route.ts) and the "stripe_link" option both stay, for staff
// who manually send a Stripe Payment Link and want dispute/refund alerts on it.
//
// "axiomonepay" is a separate case: it never touches Stripe Elements on this site. It
// redirects to a standalone hosted-checkout site (Axiomone Payments), which does its
// own server-to-server PaymentIntent create, and pings back via
// app/api/webhooks/axiomonepay/route.ts once Stripe confirms the charge — see
// lib/payments/axiomonepayGateway.ts and app/checkout/axiomonepayActions.ts. This
// restores an automated card option alongside the manual methods, not in place of them.
// ---------------------------------------------------------------------------
