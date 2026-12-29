"use client";

import Link from "next/link";
import { Heart, Plus, Check } from "lucide-react";
import { useState } from "react";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { BrandImage } from "@/components/BrandImage";
import { t } from "@/lib/i18n";

export function ProductCard({ product }: { product: Product }) {
  const { lang, getStock, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const stock = getStock(product.id);
  const wishlisted = isWishlisted(product.id);

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (stock <= 0) return;
    const ok = addToCart(product.id, 1);
    if (ok) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1200);
    }
  }

  return (
    <div className="group flex flex-col rounded-xl bg-card border border-border-warm overflow-hidden transition-all duration-300 hover:shadow-md">
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-[4/5] w-full overflow-hidden bg-white"
      >
        <BrandImage
          src={product.images[0]}
          alt={product.name[lang]}
          tone={product.tone}
          category={product.category}
          className="group-hover:scale-[1.03] transition-transform duration-500"
        />

        {/* Discount / New badge */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {product.isOffer && product.compareAtGel ? (
            <span className="px-2 py-0.5 rounded bg-terracotta text-white text-[10px] font-semibold tracking-wide">
              -{Math.round(((product.compareAtGel - product.priceGel) / product.compareAtGel) * 100)}%
            </span>
          ) : null}
          {product.isNew && !product.isOffer ? (
            <span className="px-2 py-0.5 rounded bg-charcoal text-cream text-[10px] font-semibold tracking-wide">
              {lang === "ka" ? "ახალი" : "NEW"}
            </span>
          ) : null}
        </div>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={t(lang, "navWishlist")}
          className="absolute top-2 right-2 w-10 h-10 rounded-full bg-cream/90 backdrop-blur-sm flex items-center justify-center text-charcoal hover:text-terracotta transition-colors cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 ${
              wishlisted ? "fill-terracotta text-terracotta" : ""
            }`}
          />
        </button>

        {/* Quick add button */}
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={stock <= 0}
          aria-label={t(lang, "addToCart")}
          className="absolute bottom-2.5 right-2.5 w-10 h-10 rounded-full bg-charcoal/90 hover:bg-terracotta disabled:bg-muted/50 text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
        >
          {justAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>
      </Link>

      <Link
        href={`/product/${product.slug}`}
        className="p-3.5 flex-1 flex flex-col justify-between gap-2 bg-card"
      >
        <div>
          <p className="text-[11px] text-muted line-clamp-1">
            {product.material[lang]}
          </p>
          <h3 className="text-sm font-medium text-charcoal leading-snug line-clamp-2 mt-0.5">
            {product.name[lang]}
          </h3>
        </div>

        <div className="flex items-baseline justify-between gap-2 pt-1">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-charcoal">
              {product.priceGel} ₾
            </span>
            {product.compareAtGel ? (
              <span className="text-xs text-muted line-through">
                {product.compareAtGel} ₾
              </span>
            ) : null}
          </div>
          {stock <= 0 ? (
            <span className="text-[10px] font-medium text-terracotta-dark">
              {t(lang, "outOfStock")}
            </span>
          ) : stock <= 3 ? (
            <span className="text-[10px] font-medium text-terracotta">
              {t(lang, "leftInStock").replace("{n}", String(stock))}
            </span>
          ) : null}
        </div>
      </Link>
    </div>
  );
}
