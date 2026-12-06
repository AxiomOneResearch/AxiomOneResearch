"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { useWishlistToggle } from "@/components/wishlist/useWishlistToggle";
import { useCartStore } from "@/lib/cart/store";
import {
  getProductDisplayDetails,
  type ShopMockProduct,
} from "@/lib/shopCardProduct";
import { resolveProductImageUrl } from "@/lib/products/productImage";

export type { ShopMockProduct };

interface ShopProductCardProps {
  product: ShopMockProduct;
  variant?: "dark" | "light";
  index?: number;
}

export default function ShopProductCard({
  product,
  index = 0,
}: ShopProductCardProps) {
  const [selectedDosage] = useState(
    product.dosageOptions && product.dosageOptions.length > 0
      ? product.dosageOptions[0]
      : "Standard"
  );
  const [addedJustNow, setAddedJustNow] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const displayDetails = getProductDisplayDetails(product, selectedDosage);
  const displayPrice = displayDetails.price;
  const displayImage = resolveProductImageUrl({
    name: product.name,
    slug: product.slug,
    dosage: selectedDosage,
    dbImageUrl: displayDetails.image || product.image,
  });

  const priceText = `$${displayPrice.toFixed(2)}`;
  const subtitle =
    product.description ||
    (product.category ? `${product.category} formula` : "High-purity research analog");

  const {
    isWishlisted,
    isPending: wishlistPending,
    toggle: toggleWishlist,
  } = useWishlistToggle({
    id: displayDetails.sku || product.id,
    aliases: [displayDetails.sku || product.id, product.id, product.slug],
    variantSku: displayDetails.variantSku,
    price: displayPrice,
  });

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist();
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(
      {
        id: displayDetails.sku,
        name: product.name,
        imageUrl: displayImage,
        slug: product.slug,
      },
      displayDetails.variantSku,
      1,
      displayPrice,
      selectedDosage
    );
    setAddedJustNow(true);
    setTimeout(() => setAddedJustNow(false), 1600);
  };

  return (
    <div className="w-full">
      <div className="group relative bg-[#F4F6F5] rounded-lg p-3 sm:p-4 shadow-[0_2px_12px_rgba(7,20,43,0.04)] hover:shadow-[0_14px_32px_rgba(7,20,43,0.1)] border border-stone-300/80 hover:border-[#283B40]/35 flex flex-col justify-between overflow-hidden hover:-translate-y-0.5 transition-all duration-300 w-full font-caviar">
        {/* Full card clickable link */}
        <Link
          href={`/product/${product.slug}`}
          className="absolute inset-0 z-0"
          aria-label={`View ${product.name}`}
        />

        {/* Top-Left Quality / Status Badge */}
        {product.featured ? (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-white bg-[#283B40] px-2.5 py-1 rounded-[4px] pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
            BEST SELLER
          </span>
        ) : product.purity ? (
          <span className="absolute top-3 left-3 z-10 inline-flex items-center text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] text-[#283B40] bg-white/95 px-2.5 py-1 rounded-[4px] border border-stone-300 pointer-events-none">
            {product.purity}
          </span>
        ) : null}

        {/* Product Image Stage */}
        <div className="relative w-full aspect-[1/1.1] flex items-center justify-center overflow-hidden rounded-[4px] bg-[#FFFFFF]/65 border border-stone-300/50 pointer-events-none">
          <Image
            src={displayImage}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={index < 4}
            className="object-contain p-3 mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Content body */}
        <div className="pt-3.5 flex flex-col justify-between flex-1 pointer-events-none">
          <div>
            <h3 className="font-butler text-sm sm:text-base font-normal text-[#283B40] tracking-tight leading-snug line-clamp-1">
              {product.name}
            </h3>
            <p className="text-[11px] sm:text-xs font-normal text-slate-600 mt-1 line-clamp-1 leading-snug">
              {subtitle}
            </p>
          </div>

          {/* Bottom row: Price + Actions */}
          <div className="mt-3.5 pt-3 border-t border-stone-300/70 flex items-center justify-between gap-2">
            <span className="text-sm sm:text-base font-bold text-[#283B40] tracking-tight">
              {priceText}
            </span>

            <div className="flex items-center gap-1.5 pointer-events-auto">
              <button
                type="button"
                onClick={handleAddToCart}
                aria-label={`Quick add ${product.name} to cart`}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-[10.5px] font-bold uppercase tracking-[0.1em] transition-all active:scale-95 cursor-pointer relative z-10 ${
                  addedJustNow
                    ? "bg-emerald-700 text-white"
                    : "bg-[#283B40] hover:bg-[#1E2D31] text-white"
                }`}
              >
                {addedJustNow ? (
                  <>
                    <Check className="w-3 h-3 stroke-[2.5]" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3 h-3" />
                    <span>Add</span>
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={wishlistPending}
                onClick={handleWishlistClick}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                className="relative z-10 w-8 h-8 rounded-[4px] border border-stone-300 bg-white hover:border-[#283B40] text-[#283B40] flex items-center justify-center active:scale-90 transition-all touch-manipulation cursor-pointer shrink-0"
              >
                <Heart
                  className={`w-3.5 h-3.5 transition-colors ${
                    isWishlisted ? "fill-red-600 text-red-600" : "text-[#283B40]"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
