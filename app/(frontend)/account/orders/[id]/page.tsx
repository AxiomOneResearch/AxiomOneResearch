import React from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getPayload } from "payload";
import config from "@payload-config";
import { getPayloadUser } from "@/lib/auth/getPayloadUser";
import { ArrowLeft, Package, MapPin, Truck, Receipt } from "lucide-react";
import { safeProductImageUrl } from "@/lib/products/productImage";
import Breadcrumbs from "@/components/nav/Breadcrumbs";

export const dynamic = "force-dynamic";

const STATUS_STEPS = ["pending", "paid", "shipped", "completed"];
const STATUS_LABELS: Record<string, string> = {
  pending: "Placed",
  paid: "Processing",
  shipped: "Shipped",
  completed: "Delivered",
};

const BADGE_STYLES: Record<string, string> = {
  pending: "bg-white/10 text-slate-300 border border-white/15",
  paid: "bg-amber-500/15 text-amber-300 border border-amber-400/25",
  fulfilled: "bg-blue-500/15 text-blue-300 border border-blue-400/25",
  shipped: "bg-blue-500/15 text-blue-300 border border-blue-400/25",
  completed: "bg-emerald-500/15 text-emerald-300 border border-emerald-400/25",
  refunded: "bg-red-500/15 text-red-300 border border-red-400/25",
  cancelled: "bg-red-500/15 text-red-300 border border-red-400/25",
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getPayloadUser();
  if (!user) redirect(`/login?redirect=/account/orders/${id}`);

  const payload = await getPayload({ config });

  let order: any = null;
  try {
    const { docs } = await payload.find({
      collection: "orders",
      where: { orderNumber: { equals: id } },
      depth: 2,
      overrideAccess: true,
    });

    if (docs.length > 0) {
      order = docs[0];
    } else {
      const numericId = Number(id);
      order = await payload.findByID({
        collection: "orders",
        id: Number.isNaN(numericId) ? id : numericId,
        depth: 2,
        overrideAccess: true,
      });
    }
  } catch {
    return notFound();
  }

  if (!order) return notFound();

  const ownerId =
    typeof order.owner === "object" && order.owner !== null
      ? order.owner.id
      : order.owner;
  const orderGuestEmail = String(order.guestEmail || "").trim().toLowerCase();
  const userEmail = String(user.email || "").trim().toLowerCase();
  if (String(ownerId) !== String(user.id) && (!orderGuestEmail || orderGuestEmail !== userEmail)) {
    return notFound();
  }

  const items: any[] = Array.isArray(order.items) ? order.items : [];
  const shippingAddress = order.shippingAddress;
  const billingAddress = order.billingAddress;

  const formattedDate = order.createdAt
    ? new Date(order.createdAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "Unknown date";

  const currentStepIndex = STATUS_STEPS.indexOf(order.status);
  const isCancelled = order.status === "cancelled" || order.status === "refunded";

  return (
    <div className="flex flex-col gap-8 max-w-5xl">
      <div className="flex flex-col gap-4">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "My Account", href: "/account" },
            { label: "Orders", href: "/account/orders" },
            { label: `Order #${order.orderNumber || order.id}` },
          ]}
        />
        <Link
          href="/account/orders"
          className="font-sans w-fit flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-colors bg-[#0B1221] border border-white/10 px-4 py-2 rounded-full"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Orders
        </Link>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-butler text-2xl md:text-4xl font-normal tracking-tight text-white">
              Order #{order.orderNumber || order.id}
            </h1>
            <p className="font-sans text-sm text-slate-400 mt-2">Placed on {formattedDate}</p>
          </div>
          <span
            className={`font-sans w-fit px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest ${
              BADGE_STYLES[order.status] || "bg-white/10 text-slate-300 border border-white/15"
            }`}
          >
            {order.status}
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <div className="flex flex-col gap-8 flex-1 w-full">
          {/* Tracking Timeline */}
          {!isCancelled && (
            <div className="bg-[#0B1221] border border-white/10 p-4 sm:p-8 rounded-3xl shadow-sm overflow-hidden">
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-white mb-8 border-b border-white/10 pb-4">
                Tracking Status
              </h2>
              <div className="relative flex justify-between px-1 sm:px-4">
                <div className="absolute top-3 sm:top-4 left-4 right-4 h-[2px] bg-white/10 -z-0 rounded-full" />
                <div
                  className="absolute top-3 sm:top-4 left-4 h-[2px] bg-[#2563EB] z-0 transition-all duration-1000 ease-out rounded-full"
                  style={{
                    width: `calc(${(Math.max(currentStepIndex, 0) / (STATUS_STEPS.length - 1)) * 100}% - 2rem)`,
                  }}
                />
                {STATUS_STEPS.map((step, index) => {
                  const isCompleted = index <= currentStepIndex;
                  const isCurrent = index === currentStepIndex;
                  return (
                    <div key={step} className="relative z-10 flex flex-col items-center gap-2 sm:gap-3 bg-[#0B1221] px-0.5 sm:px-2">
                      <div
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-500 shadow-sm ${
                          isCompleted ? "bg-[#2563EB] text-white" : "bg-[#11192C] border-2 border-white/20 text-slate-500"
                        }`}
                      >
                        {isCompleted && <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full" />}
                      </div>
                      <span
                        className={`font-sans text-[7px] sm:text-[10px] font-bold uppercase tracking-widest text-center whitespace-nowrap ${
                          isCurrent ? "text-white" : isCompleted ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {STATUS_LABELS[step]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {order.status === "cancelled" && (
            <div className="bg-red-500/15 text-red-300 p-4 rounded-xl text-sm font-medium border border-red-400/25">
              This order has been cancelled.
            </div>
          )}

          {/* Tracking Link */}
          {order.trackingLink ? (
            <div className="bg-emerald-500/10 border border-emerald-400/25 p-6 md:p-8 rounded-3xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex flex-col gap-2">
                <h2 className="font-sans text-lg font-bold text-emerald-300 tracking-tight">Track Your Package</h2>
                <p className="font-sans text-sm text-emerald-200/80">
                  Your order is on its way. Use the tracking link to monitor your shipment.
                </p>
              </div>
              <a
                href={order.trackingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-full text-[11px] font-bold uppercase tracking-widest transition-colors shadow-sm whitespace-nowrap"
              >
                Track Package
              </a>
            </div>
          ) : (
            <div className="bg-[#0B1221]/60 border border-dashed border-white/15 p-6 md:p-8 rounded-3xl flex flex-col items-center justify-center text-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#11192C] border border-white/10 flex items-center justify-center text-[#60A5FA] shadow-sm">
                <Package size={16} />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-sans text-sm font-bold text-white">Tracking Information Pending</h3>
                <p className="font-sans text-xs text-slate-400 max-w-sm mx-auto">
                  Your tracking link will be available here automatically once your product has been shipped.
                </p>
              </div>
            </div>
          )}

          {/* Items */}
          <div className="bg-[#0B1221] border border-white/10 p-4 sm:p-8 rounded-3xl shadow-sm">
            <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-white mb-6 border-b border-white/10 pb-4">
              Items Ordered
            </h2>
            <div className="flex flex-col gap-5">
              {items.length > 0 ? (
                items.map((item, idx) => {
                  const product = typeof item.product === "object" && item.product !== null ? item.product : null;
                  const title = product?.name || item.variantTitle || "Product";
                  const price = Number(item.price || 0);
                  const quantity = Number(item.quantity || 1);
                  const imageUrl = product
                    ? safeProductImageUrl((product as any)?.images?.[0]?.image?.url)
                    : null;
                  return (
                    <div key={item.id || idx} className="flex items-center gap-3 sm:gap-6">
                      <div className="relative w-16 h-16 sm:w-20 sm:h-20 shrink-0">
                        <div className="relative w-full h-full bg-[#11192C] border border-white/10 rounded-2xl overflow-hidden flex items-center justify-center">
                          {imageUrl ? (
                            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
                          ) : (
                            <Package className="w-5 h-5 text-slate-500" />
                          )}
                        </div>
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#2563EB] text-white rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-[#0B1221] shadow-sm">
                          {quantity}
                        </div>
                      </div>

                      <div className="flex flex-col flex-1 min-w-0">
                        <span className="font-sans text-sm sm:text-lg font-bold text-white tracking-tight line-clamp-2">
                          {title}
                        </span>
                        {item.variantTitle && (
                          <span className="font-sans text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">
                            {item.variantTitle}
                          </span>
                        )}
                      </div>

                      <span className="font-sans tabular-nums text-base sm:text-xl font-bold text-white shrink-0 whitespace-nowrap">
                        ${(price * quantity).toFixed(2)}
                      </span>
                    </div>
                  );
                })
              ) : (
                <p className="font-sans text-sm text-slate-400">No items recorded.</p>
              )}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6 w-full lg:w-[340px] shrink-0">
          {shippingAddress?.line1 && (
            <div className="bg-[#0B1221] border border-white/10 p-5 sm:p-8 rounded-3xl shadow-sm flex flex-col gap-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4 text-white">
                <Truck size={16} className="text-[#60A5FA]" />
                <h2 className="font-sans text-xs font-bold uppercase tracking-widest">Shipping Address</h2>
              </div>
              <div className="font-sans flex flex-col gap-1 text-sm text-slate-300 leading-relaxed">
                <span>{shippingAddress.line1}</span>
                {shippingAddress.line2 && <span>{shippingAddress.line2}</span>}
                <span>
                  {shippingAddress.city}, {shippingAddress.state} {shippingAddress.postalCode}
                </span>
                <span>{shippingAddress.country}</span>
              </div>
            </div>
          )}

          {billingAddress?.line1 && (
            <div className="bg-[#0B1221] border border-white/10 p-5 sm:p-8 rounded-3xl shadow-sm flex flex-col gap-6">
              <div className="flex items-center gap-3 border-b border-white/10 pb-4 text-white">
                <MapPin size={16} className="text-[#60A5FA]" />
                <h2 className="font-sans text-xs font-bold uppercase tracking-widest">Billing Address</h2>
              </div>
              <div className="font-sans flex flex-col gap-1 text-sm text-slate-300 leading-relaxed">
                <span>{billingAddress.line1}</span>
                {billingAddress.line2 && <span>{billingAddress.line2}</span>}
                <span>
                  {billingAddress.city}, {billingAddress.state} {billingAddress.postalCode}
                </span>
                <span>{billingAddress.country}</span>
              </div>
            </div>
          )}

          <div className="bg-[#0B1221] border border-white/10 p-5 sm:p-8 rounded-3xl shadow-sm flex flex-col gap-3">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-1 text-white">
              <Receipt size={16} className="text-[#60A5FA]" />
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest">Order Summary</h2>
            </div>
            <div className="font-sans flex justify-between text-sm text-slate-400">
              <span>Subtotal</span>
              <span className="tabular-nums text-slate-200">${Number(order.subtotal || 0).toFixed(2)}</span>
            </div>
            {!!order.discountTotal && (
              <div className="font-sans flex justify-between text-sm text-emerald-400">
                <span>Discount</span>
                <span className="tabular-nums">-${Number(order.discountTotal).toFixed(2)}</span>
              </div>
            )}
            <div className="font-sans flex justify-between text-sm text-slate-400">
              <span>Shipping</span>
              <span className="tabular-nums text-slate-200">{order.shippingTotal ? `$${Number(order.shippingTotal).toFixed(2)}` : "Free"}</span>
            </div>
            <div className="font-sans flex justify-between text-sm text-slate-400">
              <span>Tax</span>
              <span className="tabular-nums text-slate-200">${Number(order.taxTotal || 0).toFixed(2)}</span>
            </div>
            <div className="font-sans flex justify-between items-center pt-3 mt-1 border-t border-white/10 text-white font-semibold">
              <span className="text-sm">Total</span>
              <span className="text-2xl font-bold tabular-nums">${Number(order.total || 0).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
