"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search as SearchIcon, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { CategorySlug } from "@/types/store";
import { t } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";

function SearchContent() {
  const searchParams = useSearchParams();
  const initialOffers = searchParams.get("offers") === "1";
  const initialSort = searchParams.get("sort") === "newest" ? "newest" : "featured";

  const { lang } = useStore();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">("all");
  const [onlyOffers, setOnlyOffers] = useState(initialOffers);
  const [sortNewest, setSortNewest] = useState(initialSort === "newest");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (onlyOffers && !p.isOffer) return false;
      if (!q) return true;
      return (
        p.name.ka.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.description.ka.toLowerCase().includes(q) ||
        p.description.en.toLowerCase().includes(q) ||
        p.material.ka.toLowerCase().includes(q) ||
        p.material.en.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    });

    if (sortNewest) {
      list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }
    return list;
  }, [query, selectedCategory, onlyOffers, sortNewest]);

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 md:py-10">
      <h1 className="font-display text-3xl font-semibold text-charcoal mb-4">
        {t(lang, "navSearch")}
      </h1>

      <div className="relative mb-4">
        <SearchIcon className="w-5 h-5 text-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t(lang, "searchPlaceholder")}
          className="w-full h-12 pl-12 pr-11 rounded-full bg-card border border-border-warm text-sm md:text-base text-charcoal placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-terracotta/40"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="w-9 h-9 rounded-full flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 hover:bg-sand cursor-pointer"
          >
            <X className="w-4 h-4 text-muted" />
          </button>
        ) : null}
      </div>

      {/* Quick chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-5">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`shrink-0 min-h-[40px] px-4 rounded-full text-xs font-medium border cursor-pointer ${
            selectedCategory === "all"
              ? "bg-charcoal text-cream border-charcoal"
              : "bg-card text-charcoal border-border-warm"
          }`}
        >
          {lang === "ka" ? "ყველა" : "All"}
        </button>
        <button
          type="button"
          onClick={() => setOnlyOffers((v) => !v)}
          className={`shrink-0 min-h-[40px] px-4 rounded-full text-xs font-medium border cursor-pointer ${
            onlyOffers
              ? "bg-terracotta text-white border-terracotta"
              : "bg-card text-charcoal border-border-warm"
          }`}
        >
          {t(lang, "onlyOffers")}
        </button>
        <button
          type="button"
          onClick={() => setSortNewest((v) => !v)}
          className={`shrink-0 min-h-[40px] px-4 rounded-full text-xs font-medium border cursor-pointer ${
            sortNewest
              ? "bg-olive text-white border-olive"
              : "bg-card text-charcoal border-border-warm"
          }`}
        >
          {t(lang, "sortNewest")}
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setSelectedCategory(cat.slug)}
            className={`shrink-0 min-h-[40px] px-4 rounded-full text-xs font-medium border cursor-pointer ${
              selectedCategory === cat.slug
                ? "bg-charcoal text-cream border-charcoal"
                : "bg-card text-charcoal border-border-warm"
            }`}
          >
            {cat.name[lang]}
          </button>
        ))}
      </div>

      {results.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-card border border-border-warm">
          <p className="text-sm text-muted">{t(lang, "searchEmpty")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-5">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <StoreHeader />
      <Suspense
        fallback={
          <div className="flex-1 max-w-6xl w-full mx-auto px-4 py-10">
            <div className="h-12 rounded-full bg-sand animate-pulse" />
          </div>
        }
      >
        <SearchContent />
      </Suspense>
      <Footer />
      <BottomNav />
    </div>
  );
}
