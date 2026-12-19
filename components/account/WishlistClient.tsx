"use client";

import React, { useState, useTransition } from "react";
import Link from "next/link";
import { Heart, X, ShoppingBag, ArrowRight } from "lucide-react";
import { removeWishlistItem } from "@/app/(frontend)/account/wishlist/actions";

export interface WishlistItemData {
  variantSku: string;
  productId: string | null;
  slug: string | null;
  name: string;
  image: string | null;
  quantity: number;
  price: number;
}

export function WishlistClient({ items }: { items: WishlistItemData[] }) {
  const [displayItems, setDisplayItems] = useState(items);
  const [isPending, startTransition] = useTransition();

  function handleRemove(variantSku: string) {
    const previous = displayItems;
    setDisplayItems((current) =>
      current.filter((item) => item.variantSku !== variantSku)
    );
    startTransition(async () => {
      const result = await removeWishlistItem(variantSku);
      if (!result.success) {
        setDisplayItems(previous);
      }
    });
  }

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-normal tracking-tight text-white font-butler">
            Wishlist
          </h1>
          <p className="font-sans text-xs sm:text-sm text-slate-400 mt-1.5 max-w-lg leading-relaxed">
            {displayItems.length} research compound{displayItems.length === 1 ? "" : "s"} bookmarked for future synthesis orders.
          </p>
        </div>

        {displayItems.length > 0 && (
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2563EB] text-white font-sans text-xs font-semibold hover:bg-[#1D4ED8] transition-colors shadow-sm shrink-0 w-fit"
          >
            <span>Explore Catalog</span>
            <ArrowRight size={13} />
          </Link>
        )}
      </div>

      {displayItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayItems.map((item) => (
            <div
              key={item.variantSku}
              className="group relative bg-[#0B1221] border border-white/10 rounded-2xl p-5 hover:border-[#2563EB]/60 transition-all flex flex-col justify-between shadow-[0_6px_24px_rgba(0,0,0,0.28)]"
            >
              <button
                disabled={isPending}
                onClick={() => handleRemove(item.variantSku)}
                className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-[#11192C]/90 border border-white/15 flex items-center justify-center text-slate-300 hover:text-rose-400 hover:border-rose-400/40 hover:bg-rose-500/15 transition-colors disabled:opacity-50 cursor-pointer shadow-sm"
                aria-label="Remove from wishlist"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="relative h-40 mb-4 flex items-center justify-center bg-[#11192C] rounded-xl overflow-hidden border border-white/10">
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-contain p-3 transition-transform group-hover:scale-105"
                  />
                ) : (
                  <Heart className="w-8 h-8 text-slate-500" />
                )}
              </div>

              <div className="flex flex-col flex-1 justify-between">
                <div>
                  {item.slug ? (
                    <Link
                      href={`/product/${item.slug}`}
                      className="text-sm font-bold text-white hover:text-[#60A5FA] transition-colors line-clamp-1 font-sans"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <span className="text-sm font-bold text-white line-clamp-1 font-sans">
                      {item.name}
                    </span>
                  )}
                  <span className="font-sans text-[11px] text-slate-400 mt-0.5 block">
                    Saved Quantity: {item.quantity}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-white/10">
                  <span className="text-base font-extrabold text-white font-sans tabular-nums">
                    ${item.price.toFixed(2)}
                  </span>
                  {item.slug && (
                    <Link
                      href={`/product/${item.slug}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2563EB] text-white font-sans text-xs font-semibold hover:bg-[#1D4ED8] transition-colors"
                    >
                      <span>View</span>
                      <ShoppingBag className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-[#0B1221] border border-white/10 rounded-2xl p-8 shadow-sm">
          <Heart className="w-10 h-10 text-slate-500 mb-3" strokeWidth={1.5} />
          <h2 className="font-sans text-base font-bold text-white">
            Your wishlist is empty
          </h2>
          <p className="font-sans text-xs text-slate-400 max-w-sm mt-1">
            Bookmark research peptides while browsing our catalog to access them quickly here.
          </p>
          <Link
            href="/shop"
            className="mt-5 px-6 py-2.5 rounded-full bg-[#2563EB] text-white font-sans text-xs font-semibold hover:bg-[#1D4ED8] transition-colors shadow-sm"
          >
            Start Browsing Peptides
          </Link>
        </div>
      )}
    </div>
  );
}
