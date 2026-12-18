import type { Payload, PayloadRequest } from "payload";
import { shipstationRequest, isShipStationConfigured } from "./client";
import { sendTrackedEmail } from "@/lib/email/sendTrackedEmail";
import { ADMIN_EMAIL } from "@/lib/email/layout";

// Unique to this project — every other site sharing a ShipStation account has its own prefix
// (the old "Heramino Lab" setup this was adapted from used "hrl-"). Never reused across sites,
// so an order can always be matched back to its own site by this prefix alone, never by order
// number (order numbers are not globally unique across sites on a shared account).
export const ORDER_KEY_PREFIX = "axr-";
export const MAX_SYNC_ATTEMPTS = 6;

const idOf = (v: any) => (v && typeof v === "object" ? v.id : v);

function orderKeyFor(order: any, suffix = ""): string {
  return `${ORDER_KEY_PREFIX}${order.id}${suffix}`;
}

/**
 * Must pass `req` through to `payload.update()`. This runs from inside the Orders `afterChange`
 * hook, i.e. inside the very request whose own write to this same order row is still open and
 * uncommitted. Without `req`, this update starts its own separate transaction on a separate
 * connection and tries to lock that same row — which blocks forever, because the open outer
 * transaction won't commit (and release that lock) until this hook (which is what's running this
 * update) returns. Passing `req` makes this join the outer transaction instead.
 */
async function setSyncState(
  payload: Payload,
  orderId: number | string,
  data: Record<string, unknown>,
  req?: PayloadRequest
) {
  await payload
    .update({ collection: "orders", id: orderId, data: data as any, overrideAccess: true, req })
    .catch((err) => console.error(`Failed to record ShipStation sync state for order ${orderId}:`, err));
}

function hasUsableAddress(order: any): { ok: boolean; reason?: string } {
  const addr = order.shippingAddress;
  if (!addr || !addr.line1 || !addr.city || !addr.postalCode) {
    return { ok: false, reason: "Shipping address is incomplete." };
  }
  // This project's shipping zones are US-only for now (see ShippingZones). International orders
  // are flagged for manual handling rather than guessed at.
  if (addr.country && addr.country.toUpperCase() !== "US" && addr.country.toUpperCase() !== "USA") {
    return { ok: false, reason: `International address (${addr.country}) — not auto-synced; ship manually.` };
  }
  return { ok: true };
}

function buildShipStationPayload(order: any, orderKey: string) {
  const addr = order.shippingAddress ?? {};
  const name = [order.customerFirstName, order.customerLastName].filter(Boolean).join(" ") || "Customer";
  const items = (order.items ?? []).map((item: any) => ({
    sku: item.variant || undefined,
    name: [item.productSnapshot?.title, item.variantTitle].filter(Boolean).join(" — ") || "Item",
    quantity: item.quantity || 1,
    unitPrice: Number(item.price) || 0,
  }));

  return {
    orderNumber: orderKey,
    orderKey,
    orderDate: new Date(order.createdAt ?? Date.now()).toISOString(),
    orderStatus: "awaiting_shipment",
    customerEmail: order.guestEmail || undefined,
    billTo: { name },
    shipTo: {
      name,
      street1: addr.line1,
      street2: addr.line2 || undefined,
      city: addr.city,
      state: addr.state,
      postalCode: addr.postalCode,
      country: (addr.country || "US").toUpperCase(),
      phone: order.customerPhone || undefined,
    },
    items,
    amountPaid: Number(order.total) || 0,
    advancedOptions: { storeId: Number(process.env.SHIPSTATION_STORE_ID) || undefined },
  };
}

/**
 * Pushes a paid order into ShipStation, idempotently: `createorder` upserts by `orderKey`, so
 * calling this more than once for the same order (a retry, a race between the webhook and the
 * cron) just updates the same ShipStation order instead of creating a duplicate. Only ever
 * called for orders that are genuinely paid (see lib/orders/lifecycle.ts) — never for
 * pending/unpaid orders.
 */
export async function pushOrderToShipStation(payload: Payload, order: any, req?: PayloadRequest): Promise<void> {
  if (!isShipStationConfigured()) {
    await setSyncState(payload, order.id, {
      shipstationSyncStatus: "failed",
      shipstationSyncError: "ShipStation is not configured yet.",
    }, req);
    return;
  }

  const addressCheck = hasUsableAddress(order);
  if (!addressCheck.ok) {
    await setSyncState(payload, order.id, {
      shipstationSyncStatus: "skipped",
      shipstationSyncError: addressCheck.reason,
    }, req);
    if (ADMIN_EMAIL) {
      await sendTrackedEmail({
        to: ADMIN_EMAIL,
        subject: `Order #${order.orderNumber ?? order.id} needs manual shipping`,
        html: `<p>Order #${order.orderNumber ?? order.id} was not sent to ShipStation automatically: ${addressCheck.reason}</p>`,
      }).catch((err) => console.error("Failed to send ShipStation skip alert:", err));
    }
    return;
  }

  const orderKey = orderKeyFor(order);
  await setSyncState(payload, order.id, {
    shipstationSyncStatus: "pending",
    shipstationSyncAttempts: (Number(order.shipstationSyncAttempts) || 0) + 1,
  }, req);

  try {
    const result = await shipstationRequest<{ orderId: number }>("/orders/createorder", {
      method: "POST",
      body: buildShipStationPayload(order, orderKey),
    });
    await setSyncState(payload, order.id, {
      shipstationSyncStatus: "synced",
      shipstationOrderId: String(result.orderId),
      shipstationSyncError: null,
      shipstationSyncedAt: new Date().toISOString(),
    }, req);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown ShipStation error.";
    await setSyncState(payload, order.id, { shipstationSyncStatus: "failed", shipstationSyncError: message }, req);
    console.error(`ShipStation sync failed for order ${order.id}:`, message);
  }
}

/**
 * Cancels the matching ShipStation order when ours is cancelled/refunded. Never deletes it —
 * if it was already shipped, that can't be undone, so this alerts staff instead. If it needs to
 * be resent later (e.g. re-opened), it goes out under a new order key with an "-r" suffix rather
 * than reusing the old one.
 */
export async function cancelShipStationOrder(payload: Payload, order: any): Promise<void> {
  if (!order.shipstationOrderId || !isShipStationConfigured()) return;

  if (order.shippedAt || order.fulfillmentStatus === "fulfilled") {
    if (ADMIN_EMAIL) {
      await sendTrackedEmail({
        to: ADMIN_EMAIL,
        subject: `Order #${order.orderNumber ?? order.id} was cancelled after shipping`,
        html: `<p>Order #${order.orderNumber ?? order.id} was cancelled/refunded but ShipStation shows it already shipped. It was not cancelled in ShipStation — handle any return/recall manually.</p>`,
      }).catch((err) => console.error("Failed to send post-ship cancellation alert:", err));
    }
    return;
  }

  try {
    await shipstationRequest("/orders/createorder", {
      method: "POST",
      body: { ...buildShipStationPayload(order, orderKeyFor(order)), orderStatus: "cancelled" },
    });
  } catch (err) {
    console.error(`Failed to cancel ShipStation order for order ${order.id}:`, err);
  }
}
