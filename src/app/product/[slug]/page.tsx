"use client";

import { use, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getCategoryBySlug, getProductBySlug, PRODUCTS } from "@/data/catalog";
import { t } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { BrandImage } from "@/components/BrandImage";
import { ProductCard } from "@/components/ProductCard";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { lang, getStock, addToCart, toggleWishlist, isWishlisted } = useStore();

  const product = getProductBySlug(slug);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-cream">
        <StoreHeader />
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-16 text-center">
          <h1 className="font-display text-2xl font-semibold">
            {lang === "ka" ? "პროდუქტი ვერ მოიძებნა" : "Product not found"}
          </h1>
          <Link
            href="/"
            className="inline-flex items-center gap-2 mt-4 min-h-[44px] px-5 rounded-full bg-terracotta text-white text-sm"
          >
            {t(lang, "navHome")}
          </Link>
        </main>
        <Footer />
        <BottomNav />
      </div>
    );
  }

  const category = getCategoryBySlug(product.category);
  const stock = getStock(product.id);
  const wishlisted = isWishlisted(product.id);
  const slides = product.images.length > 0 ? product.images : ["/brand/placeholder.jpg"];
  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  function handleScroll() {
    const el = galleryRef.current;
    if (!el || el.clientWidth === 0) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    setActiveSlide(index);
  }

  function scrollToSlide(index: number) {
    const el = galleryRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
    setActiveSlide(index);
  }

  function handleAddToCart() {
    if (!product || stock <= 0) return;
    const ok = addToCart(product.id, qty);
    if (ok) {
      setAddedFeedback(true);
      setTimeout(() => setAddedFeedback(false), 1500);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <StoreHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 pt-3 pb-28 md:py-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between mb-3">
          <Link
            href={`/category/${product.category}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-charcoal min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{category?.name[lang] ?? product.category}</span>
          </Link>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={t(lang, "navWishlist")}
            className="w-11 h-11 rounded-full bg-card border border-border-warm flex items-center justify-center cursor-pointer"
          >
            <Heart
              className={`w-5 h-5 ${
                wishlisted ? "fill-terracotta text-terracotta" : "text-charcoal"
              }`}
            />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
          {/* Swipeable Gallery */}
          <div className="md:col-span-6">
            <div className="relative rounded-3xl overflow-hidden bg-sand border border-border-warm">
              <div
                ref={galleryRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
              >
                {slides.map((img, idx) => (
                  <div
                    key={img + idx}
                    className="w-full shrink-0 snap-center aspect-[4/5]"
                  >
                    <BrandImage
                      src={img}
                      alt={`${product.name[lang]} ${idx + 1}`}
                      tone={product.tone}
                      category={product.category}
                      label={`${product.color[lang]} • ${idx + 1}/${slides.length}`}
                    />
                  </div>
                ))}
              </div>

              {slides.length > 1 ? (
                <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-2">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        activeSlide === idx
                          ? "w-6 bg-charcoal"
                          : "w-2 bg-charcoal/30"
                      }`}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Product Details */}
          <div className="md:col-span-6 flex flex-col">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {product.isNew ? (
                <span className="px-2.5 py-1 rounded-full bg-charcoal text-cream text-[11px] font-semibold">
                  {lang === "ka" ? "ახალი" : "NEW"}
                </span>
              ) : null}
              {product.isOffer && product.compareAtGel ? (
                <span className="px-2.5 py-1 rounded-full bg-terracotta text-white text-[11px] font-semibold">
                  -{Math.round(((product.compareAtGel - product.priceGel) / product.compareAtGel) * 100)}%
                </span>
              ) : null}
              <span
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                  stock > 3
                    ? "bg-olive/15 text-olive"
                    : stock > 0
                    ? "bg-terracotta/15 text-terracotta-dark"
                    : "bg-muted/15 text-muted"
                }`}
              >
                {stock <= 0
                  ? t(lang, "outOfStock")
                  : stock <= 3
                  ? t(lang, "leftInStock").replace("{n}", String(stock))
                  : `${t(lang, "inStock")} (${stock})`}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-charcoal leading-tight">
              {product.name[lang]}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-2xl md:text-3xl font-semibold text-charcoal">
                {product.priceGel} ₾
              </span>
              {product.compareAtGel ? (
                <span className="text-base text-muted line-through">
                  {product.compareAtGel} ₾
                </span>
              ) : null}
            </div>

            <p className="mt-4 text-sm md:text-base text-muted leading-relaxed">
              {product.description[lang]}
            </p>

            {/* Desktop Add to Cart */}
            <div className="hidden md:flex items-center gap-3 mt-6">
              <div className="inline-flex items-center rounded-full border border-border-warm bg-card h-12 px-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-sand cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-8 text-center text-sm font-semibold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(Math.max(1, stock), q + 1))}
                  className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-sand cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={stock <= 0}
                className="flex-1 h-12 px-6 rounded-full bg-terracotta hover:bg-terracotta-dark disabled:bg-muted/40 text-white font-medium text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{t(lang, "addedToCart")}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      {stock <= 0 ? t(lang, "outOfStock") : t(lang, "addToCart")}
                    </span>
                  </>
                )}
              </button>
            </div>

            {/* Specs */}
            <div className="mt-7 rounded-2xl bg-card border border-border-warm divide-y divide-border-warm text-xs md:text-sm">
              <div className="flex justify-between p-3.5">
                <span className="text-muted">{t(lang, "material")}</span>
                <span className="font-medium text-charcoal">{product.material[lang]}</span>
              </div>
              <div className="flex justify-between p-3.5">
                <span className="text-muted">{t(lang, "dimensions")}</span>
                <span className="font-medium text-charcoal">{product.dimensions}</span>
              </div>
              <div className="flex justify-between p-3.5">
                <span className="text-muted">{t(lang, "color")}</span>
                <span className="font-medium text-charcoal">{product.color[lang]}</span>
              </div>
              <div className="flex justify-between p-3.5">
                <span className="text-muted">{t(lang, "sku")}</span>
                <span className="font-mono text-charcoal">{product.sku}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 ? (
          <section className="mt-12 md:mt-16">
            <h2 className="font-display text-2xl font-semibold text-charcoal mb-4">
              {t(lang, "relatedProducts")}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 md:gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ) : null}
      </main>

      {/* Mobile Sticky Add to Cart Bar */}
      <div className="md:hidden fixed bottom-16 inset-x-0 z-30 bg-cream/95 backdrop-blur-md border-t border-border-warm px-4 py-2.5 flex items-center gap-2.5">
        <div className="inline-flex items-center rounded-full border border-border-warm bg-card h-12 px-1 shrink-0">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            aria-label="Decrease quantity"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-6 text-center text-sm font-semibold">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(Math.max(1, stock), q + 1))}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            aria-label="Increase quantity"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={stock <= 0}
          className="flex-1 h-12 px-4 rounded-full bg-terracotta active:bg-terracotta-dark disabled:bg-muted/40 text-white font-medium text-sm flex items-center justify-center gap-2"
        >
          {addedFeedback ? (
            <>
              <Check className="w-4 h-4" />
              <span>{t(lang, "addedToCart")}</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-4 h-4" />
              <span>
                {stock <= 0
                  ? t(lang, "outOfStock")
                  : `${t(lang, "addToCart")} • ${product.priceGel * qty} ₾`}
              </span>
            </>
          )}
        </button>
      </div>

      <Footer />
      <BottomNav />
    </div>
  );
}
