"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";
import { t } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { lang, wishlist } = useStore();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <StoreHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 md:py-10">
        <h1 className="font-display text-3xl font-semibold text-charcoal mb-6">
          {t(lang, "wishlistTitle")}
        </h1>

        {items.length === 0 ? (
          <div className="py-16 px-4 text-center rounded-3xl bg-card border border-border-warm">
            <div className="w-12 h-12 rounded-full bg-sand flex items-center justify-center mx-auto mb-3 text-terracotta">
              <Heart className="w-5 h-5" />
            </div>
            <p className="text-sm text-muted">{t(lang, "wishlistEmpty")}</p>
            <Link
              href="/categories"
              className="inline-flex items-center justify-center mt-5 min-h-[44px] px-6 rounded-full bg-terracotta text-white text-sm font-medium"
            >
              {t(lang, "continueShopping")}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-5">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
