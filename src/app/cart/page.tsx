"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getProductById } from "@/data/catalog";
import { t } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { BrandImage } from "@/components/BrandImage";

export default function CartPage() {
  const {
    lang,
    cart,
    cartSubtotalGel,
    getStock,
    updateCartQty,
    removeFromCart,
  } = useStore();

  const shippingGel = cartSubtotalGel === 0 || cartSubtotalGel >= 200 ? 0 : 12;
  const totalGel = cartSubtotalGel + shippingGel;

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <StoreHeader />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 md:py-10">
        <h1 className="font-display text-3xl font-semibold text-charcoal mb-6">
          {t(lang, "cartTitle")}
        </h1>

        {cart.length === 0 ? (
          <div className="py-16 px-4 text-center rounded-3xl bg-card border border-border-warm">
            <div className="w-12 h-12 rounded-full bg-sand flex items-center justify-center mx-auto mb-3 text-terracotta">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <p className="text-sm text-muted">{t(lang, "cartEmpty")}</p>
            <Link
              href="/categories"
              className="inline-flex items-center justify-center mt-5 min-h-[48px] px-6 rounded-full bg-terracotta text-white text-sm font-medium"
            >
              {t(lang, "continueShopping")}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-3">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const stock = getStock(product.id);

                return (
                  <div
                    key={product.id}
                    className="flex gap-3.5 p-3.5 rounded-2xl bg-card border border-border-warm"
                  >
                    <Link
                      href={`/product/${product.slug}`}
                      className="w-24 h-28 rounded-xl overflow-hidden bg-sand shrink-0"
                    >
                      <BrandImage
                        src={product.images[0]}
                        alt={product.name[lang]}
                        tone={product.tone}
                        category={product.category}
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/product/${product.slug}`}
                            className="text-sm font-medium text-charcoal line-clamp-2 hover:text-terracotta"
                          >
                            {product.name[lang]}
                          </Link>
                          <p className="text-[11px] text-muted mt-0.5">
                            {product.color[lang]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label="Remove item"
                          className="w-9 h-9 rounded-full flex items-center justify-center text-muted hover:text-terracotta hover:bg-sand shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-3">
                        <div className="inline-flex items-center rounded-full border border-border-warm bg-cream h-10 px-1">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(product.id, item.quantity - 1)
                            }
                            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                            aria-label="Decrease"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQty(
                                product.id,
                                Math.min(stock, item.quantity + 1)
                              )
                            }
                            className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                            aria-label="Increase"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-base font-semibold text-charcoal">
                          {product.priceGel * item.quantity} ₾
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Summary */}
            <div className="lg:col-span-5">
              <div className="p-5 rounded-3xl bg-card border border-border-warm space-y-4">
                {cartSubtotalGel < 200 ? (
                  <p className="text-xs text-muted bg-sand/70 rounded-xl p-3">
                    {lang === "ka"
                      ? `უფასო მიწოდებამდე დაგრჩათ ${200 - cartSubtotalGel} ₾`
                      : `Add ${200 - cartSubtotalGel} ₾ more for free courier delivery`}
                  </p>
                ) : (
                  <p className="text-xs text-olive font-medium bg-olive/10 rounded-xl p-3">
                    {lang === "ka"
                      ? "უფასო მიწოდება გააქტიურებულია!"
                      : "Free courier delivery unlocked!"}
                  </p>
                )}

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">{t(lang, "subtotal")}</span>
                    <span className="font-medium">{cartSubtotalGel} ₾</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">{t(lang, "shipping")}</span>
                    <span className="font-medium">
                      {shippingGel === 0
                        ? t(lang, "freeShipping")
                        : `${shippingGel} ₾`}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-border-warm flex justify-between text-base font-semibold">
                    <span>{t(lang, "total")}</span>
                    <span>{totalGel} ₾</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full min-h-[48px] px-6 rounded-full bg-terracotta hover:bg-terracotta-dark text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <span>{t(lang, "proceedCheckout")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
