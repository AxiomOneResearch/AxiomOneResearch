"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  ArrowRight,
  ShieldCheck,
  Check,
  Lock,
} from "lucide-react";
import { useCartStore, useCartSubtotal, useCartItemCount } from "@/lib/cart/store";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/shipping/constants";
import { safeProductImageUrl } from "@/lib/products/productImage";

export default function CartDrawer() {
  const isOpen = useCartStore((state) => state.isOpen);
  const items = useCartStore((state) => state.items);
  const closeCart = useCartStore((state) => state.closeCart);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const subtotal = useCartSubtotal();
  const itemCount = useCartItemCount();
  const pathname = usePathname();

  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingProgressPct = Math.min(100, Math.max(0, (subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-[#283B40]/55 backdrop-blur-sm z-[90] transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Axiom One Drawer Shell */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md sm:max-w-lg z-[100] bg-[#FFFFFF] text-[#283B40] border-l border-stone-300 flex flex-col overflow-hidden transition-all duration-300 ease-in-out font-caviar ${
          isOpen
            ? "translate-x-0 shadow-[0_25px_70px_rgba(7,20,43,0.28)] pointer-events-auto visible"
            : "translate-x-full shadow-none pointer-events-none invisible"
        }`}
        role="dialog"
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-stone-300/80 bg-[#F4F6F5]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[4px] bg-[#283B40] flex items-center justify-center text-white shadow-xs">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-butler text-xl font-normal text-[#283B40] leading-tight">
                Your Research Cart
              </h2>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                {itemCount} {itemCount === 1 ? "compound" : "compounds"} selected
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={closeCart}
            className="w-9 h-9 rounded-[4px] flex items-center justify-center text-slate-600 hover:text-[#283B40] hover:bg-stone-200/70 border border-stone-300/80 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        {items.length > 0 && (
          <div className="relative z-10 px-6 py-3 bg-[#F4F6F5]/80 border-b border-stone-300/80">
            <div className="flex items-center justify-between text-xs mb-1.5">
              {remainingForFreeShipping > 0 ? (
                <span className="text-slate-700 text-[11px] font-medium">
                  Add <strong className="text-[#7C9A82] font-bold">${remainingForFreeShipping.toFixed(2)}</strong> for Free Expedited Shipping
                </span>
              ) : (
                <span className="text-emerald-700 text-[11px] font-semibold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Free Expedited Shipping Unlocked
                </span>
              )}
              <span className="text-[10px] font-bold text-[#283B40]">
                {Math.round(shippingProgressPct)}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-stone-300 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#7C9A82] rounded-full transition-all duration-500"
                style={{ width: `${shippingProgressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Items List */}
        <div className="relative z-10 flex-1 overflow-y-auto px-5 sm:px-6 py-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 px-4">
              <div className="w-16 h-16 rounded-lg bg-[#F4F6F5] border border-stone-300 flex items-center justify-center text-[#283B40] mb-4 shadow-sm">
                <ShoppingBag className="w-7 h-7" strokeWidth={1.5} />
              </div>
              <h3 className="font-butler text-2xl font-normal text-[#283B40] mb-1.5">
                Your Cart is Empty
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm font-normal max-w-xs mb-6 leading-relaxed">
                Explore our laboratory catalog of HPLC-verified peptide formulations and analytical research supplies.
              </p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-[4px] text-xs font-bold uppercase tracking-[0.14em] text-white bg-[#283B40] hover:bg-[#1E2D31] transition-all shadow-sm"
              >
                Browse Catalog
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3.5">
              {items.map((line) => (
                <div
                  key={line.lineId}
                  className="flex gap-3.5 bg-[#F4F6F5] border border-stone-300/80 hover:border-[#283B40]/30 rounded-lg p-3.5 sm:p-4 shadow-[0_1px_8px_rgba(7,20,43,0.04)] transition-all"
                >
                  {/* Thumbnail */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-[4px] bg-[#FFFFFF]/70 border border-stone-300/70 flex items-center justify-center overflow-hidden relative">
                    {line.product.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={safeProductImageUrl(line.product.imageUrl)}
                        alt={line.product.name}
                        className="w-full h-full max-h-full max-w-full object-contain p-1 mix-blend-multiply"
                      />
                    ) : (
                      <ShoppingBag className="w-6 h-6 text-slate-400" />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${line.product.slug}`}
                          onClick={closeCart}
                          className="font-butler text-sm sm:text-base font-normal text-[#283B40] hover:text-[#7C9A82] leading-snug line-clamp-1 transition-colors"
                        >
                          {line.product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(line.lineId)}
                          className="w-7 h-7 rounded-[4px] flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {line.variantTitle && (
                        <div className="mt-1">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-[4px] bg-[#283B40]/5 border border-[#283B40]/15 text-[#283B40] text-[10px] font-bold uppercase tracking-wider">
                            {line.variantTitle}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Quantity & Price */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-stone-300 rounded-[4px] overflow-hidden bg-white h-7 px-1">
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.lineId, line.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-[#283B40] hover:bg-stone-100 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-[#283B40]">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(line.lineId, line.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-[#283B40] hover:bg-stone-100 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-butler text-base sm:text-lg font-normal text-[#283B40]">
                        ${(line.priceSnapshot * line.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="relative z-10 border-t border-stone-300 px-6 py-5 space-y-4 bg-[#F4F6F5]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                Estimated Subtotal
              </span>
              <span className="font-butler text-2xl font-normal text-[#283B40]">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <p className="text-[11px] text-slate-500 text-center">
              Taxes &amp; cold-chain shipping calculated at checkout.
            </p>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full h-12 rounded-[4px] bg-[#283B40] hover:bg-[#1E2D31] text-white font-bold text-xs uppercase tracking-[0.14em] transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="flex items-center justify-center gap-4 text-[10px] text-slate-500 pt-1">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#7C9A82]" /> 256-Bit SSL
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#7C9A82]" /> RUO Verified
              </span>
              <span>•</span>
              <span>Same-Day US Dispatch</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
