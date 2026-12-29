"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { t } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { BrandImage } from "@/components/BrandImage";

export default function CategoriesPage() {
  const { lang } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <StoreHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 md:py-10">
        <div className="mb-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold">
            {t(lang, "categoriesSubtitle")}
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-charcoal mt-1">
            {t(lang, "categoriesTitle")}
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group flex flex-row sm:flex-col rounded-2xl overflow-hidden bg-card border border-border-warm hover:shadow-md transition-shadow min-h-[112px]"
              >
                <div className="w-32 sm:w-full sm:aspect-[4/3] shrink-0 bg-sand overflow-hidden">
                  <BrandImage
                    src={cat.image}
                    alt={cat.name[lang]}
                    tone={cat.tone}
                    category={cat.slug}
                    className="group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-base md:text-lg font-semibold text-charcoal">
                      {cat.name[lang]}
                    </h2>
                    <p className="text-xs text-muted mt-1 line-clamp-2">
                      {cat.subtitle[lang]}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs font-medium text-terracotta">
                    <span>
                      {count} {lang === "ka" ? "პროდუქტი" : "items"}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
