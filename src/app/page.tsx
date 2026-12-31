"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES, PRODUCTS, getProductById } from "@/data/catalog";
import { t } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { BrandImage } from "@/components/BrandImage";
import { ProductCard } from "@/components/ProductCard";

export default function HomePage() {
  const { lang } = useStore();

  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 6);
  const offers = PRODUCTS.filter((p) => p.isOffer).slice(0, 8);
  const flagshipEcosystem = [
    getProductById("sm-01"),
    getProductById("au-01"),
    getProductById("we-01"),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      {/* Subtle Top Announcement */}
      <div className="bg-charcoal text-cream text-[11px] py-2 px-4 text-center tracking-wide">
        {lang === "ka"
          ? "i-mobile.ge • ბახტრიონის ქ. №11ა • უფასო მიტანა 200 ₾-დან • Wolt & Glovo"
          : "i-mobile.ge • 11a Bakhtrioni St, Tbilisi • Free delivery over 200 ₾"}
      </div>

      <StoreHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 pt-4 pb-10 md:pt-8 md:pb-14">
          <div className="relative rounded-2xl overflow-hidden bg-sand border border-border-warm">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 p-6 sm:p-9 md:p-12 flex flex-col justify-center order-2 md:order-1">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-terracotta mb-3">
                  {t(lang, "heroEyebrow")}
                </span>
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal leading-[1.08] tracking-tight">
                  {t(lang, "heroTitle")}
                </h1>
                <p className="mt-4 text-sm md:text-base text-muted leading-relaxed">
                  {t(lang, "heroSubtitle")}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/categories"
                    className="min-h-[48px] px-6 rounded-full bg-charcoal hover:bg-terracotta text-cream text-sm font-medium inline-flex items-center gap-2 transition-colors"
                  >
                    <span>{t(lang, "heroCta")}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/search?offers=1"
                    className="min-h-[48px] px-5 rounded-full bg-card border border-border-warm hover:border-charcoal text-charcoal text-sm font-medium inline-flex items-center transition-colors"
                  >
                    {t(lang, "heroSecondary")}
                  </Link>
                </div>
              </div>

              <div className="md:col-span-7 aspect-[16/10] md:aspect-auto md:min-h-[440px] order-1 md:order-2 relative bg-sand">
                <BrandImage
                  src="/brand/hero.jpg"
                  alt="i-mobile.ge Flagship Tech"
                  tone="blue"
                  category="smartphones"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories Grid */}
        <section className="max-w-6xl mx-auto px-4 pb-12 md:pb-16">
          <div className="flex items-end justify-between mb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                {t(lang, "categoriesSubtitle")}
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-charcoal mt-0.5">
                {t(lang, "categoriesTitle")}
              </h2>
            </div>
            <Link
              href="/categories"
              className="text-xs font-medium text-muted hover:text-terracotta inline-flex items-center gap-1 min-h-[44px]"
            >
              <span>{t(lang, "viewAll")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 md:gap-5">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group relative rounded-xl overflow-hidden bg-white border border-border-warm aspect-[4/5] sm:aspect-[5/4] flex flex-col justify-end"
              >
                <div className="absolute inset-0">
                  <BrandImage
                    src={cat.image}
                    alt={cat.name[lang]}
                    tone={cat.tone}
                    category={cat.slug}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent" />
                </div>
                <div className="relative z-10 p-4 text-white">
                  <h3 className="text-base md:text-lg font-semibold leading-snug">
                    {cat.name[lang]}
                  </h3>
                  <p className="text-[11px] text-white/80 line-clamp-1 mt-0.5">
                    {cat.subtitle[lang]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* New Releases (swipeable on mobile) */}
        <section className="max-w-6xl mx-auto px-4 pb-12 md:pb-16">
          <div className="flex items-end justify-between mb-5">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-charcoal">
              {t(lang, "newArrivalsTitle")}
            </h2>
            <Link
              href="/search?sort=newest"
              className="text-xs font-medium text-muted hover:text-terracotta inline-flex items-center gap-1 min-h-[44px]"
            >
              <span>{t(lang, "viewAll")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex md:grid md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
            {newArrivals.map((product) => (
              <div
                key={product.id}
                className="min-w-[66%] sm:min-w-[230px] md:min-w-0 snap-start"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </section>

        {/* Curated Ecosystem Spotlight */}
        <section className="max-w-6xl mx-auto px-4 pb-12 md:pb-16">
          <div className="rounded-2xl bg-sand border border-border-warm p-5 md:p-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold">
                  Apple Ecosystem • Tbilisi
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-charcoal mt-1">
                  {lang === "ka"
                    ? "სრული Apple ეკოსისტემა"
                    : "Shop the Flagship Ecosystem"}
                </h2>
              </div>
              <Link
                href="/category/smartphones"
                className="text-xs font-medium text-charcoal hover:text-terracotta inline-flex items-center gap-1.5"
              >
                <span>{t(lang, "heroCta")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {flagshipEcosystem.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>

        {/* Special Offers */}
        <section className="max-w-6xl mx-auto px-4 pb-14 md:pb-20">
          <div className="flex items-end justify-between mb-5">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-charcoal">
              {t(lang, "offersTitle")}
            </h2>
            <Link
              href="/search?offers=1"
              className="text-xs font-medium text-muted hover:text-terracotta inline-flex items-center gap-1 min-h-[44px]"
            >
              <span>{t(lang, "viewAll")}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-5">
            {offers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
