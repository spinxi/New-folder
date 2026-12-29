"use client";

import { use, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, SlidersHorizontal, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getCategoryBySlug, PRODUCTS } from "@/data/catalog";
import { t } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "newest";
type PriceBucket = "all" | "under-100" | "100-200" | "over-200";

export default function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { lang, getStock } = useStore();
  const category = getCategoryBySlug(slug);

  const [sort, setSort] = useState<SortKey>("featured");
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [priceBucket, setPriceBucket] = useState<PriceBucket>("all");
  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  const categoryProducts = useMemo(
    () => PRODUCTS.filter((p) => p.category === slug),
    [slug]
  );

  const materials = useMemo(() => {
    const set = new Set<string>();
    categoryProducts.forEach((p) => set.add(p.material[lang]));
    return Array.from(set);
  }, [categoryProducts, lang]);

  const filtered = useMemo(() => {
    let list = categoryProducts.filter((p) => {
      if (onlyOffers && !p.isOffer) return false;
      if (onlyInStock && getStock(p.id) <= 0) return false;
      if (selectedMaterial !== "all" && p.material[lang] !== selectedMaterial) {
        return false;
      }
      if (priceBucket === "under-100" && p.priceGel >= 100) return false;
      if (
        priceBucket === "100-200" &&
        (p.priceGel < 100 || p.priceGel > 200)
      ) {
        return false;
      }
      if (priceBucket === "over-200" && p.priceGel <= 200) return false;
      return true;
    });

    if (sort === "price-asc") {
      list = [...list].sort((a, b) => a.priceGel - b.priceGel);
    } else if (sort === "price-desc") {
      list = [...list].sort((a, b) => b.priceGel - a.priceGel);
    } else if (sort === "newest") {
      list = [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    return list;
  }, [
    categoryProducts,
    onlyOffers,
    onlyInStock,
    selectedMaterial,
    priceBucket,
    sort,
    lang,
    getStock,
  ]);

  const activeFilterCount =
    (onlyOffers ? 1 : 0) +
    (onlyInStock ? 1 : 0) +
    (priceBucket !== "all" ? 1 : 0) +
    (selectedMaterial !== "all" ? 1 : 0);

  function clearAll() {
    setOnlyOffers(false);
    setOnlyInStock(false);
    setPriceBucket("all");
    setSelectedMaterial("all");
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <StoreHeader />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-5 md:py-8">
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-charcoal min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t(lang, "categoriesTitle")}</span>
        </Link>

        {!category ? (
          <div className="py-16 text-center">
            <h1 className="font-display text-2xl font-semibold">
              {lang === "ka" ? "კატეგორია ვერ მოიძებნა" : "Category not found"}
            </h1>
          </div>
        ) : (
          <>
            <div className="mb-5">
              <h1 className="font-display text-3xl md:text-4xl font-semibold text-charcoal">
                {category.name[lang]}
              </h1>
              <p className="text-xs md:text-sm text-muted mt-1">
                {category.subtitle[lang]} • {filtered.length}{" "}
                {lang === "ka" ? "ნივთი" : "items"}
              </p>
            </div>

            {/* Filter & Sort Toolbar */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <button
                type="button"
                onClick={() => setShowFilters((v) => !v)}
                className="min-h-[44px] px-4 rounded-full bg-card border border-border-warm text-xs font-medium text-charcoal inline-flex items-center gap-2 cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-terracotta" />
                <span>{t(lang, "filter")}</span>
                {activeFilterCount > 0 ? (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-terracotta text-white text-[10px] font-bold flex items-center justify-center">
                    {activeFilterCount}
                  </span>
                ) : null}
              </button>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                aria-label={t(lang, "sort")}
                className="min-h-[44px] px-3.5 rounded-full bg-card border border-border-warm text-xs font-medium text-charcoal focus:outline-none focus:ring-2 focus:ring-terracotta/40"
              >
                <option value="featured">{t(lang, "sortFeatured")}</option>
                <option value="price-asc">{t(lang, "sortPriceAsc")}</option>
                <option value="price-desc">{t(lang, "sortPriceDesc")}</option>
                <option value="newest">{t(lang, "sortNewest")}</option>
              </select>
            </div>

            {/* Expandable Filter Panel */}
            {showFilters ? (
              <div className="mb-6 p-4 rounded-2xl bg-card border border-border-warm space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal">
                    {t(lang, "filter")}
                  </span>
                  <div className="flex items-center gap-3">
                    {activeFilterCount > 0 ? (
                      <button
                        type="button"
                        onClick={clearAll}
                        className="text-xs text-terracotta font-medium cursor-pointer"
                      >
                        {t(lang, "clearFilters")}
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setShowFilters(false)}
                      className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-sand cursor-pointer"
                      aria-label="Close filters"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setOnlyOffers((v) => !v)}
                    className={`min-h-[40px] px-3.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      onlyOffers
                        ? "bg-terracotta text-white border-terracotta"
                        : "bg-cream text-charcoal border-border-warm"
                    }`}
                  >
                    {t(lang, "onlyOffers")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOnlyInStock((v) => !v)}
                    className={`min-h-[40px] px-3.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      onlyInStock
                        ? "bg-charcoal text-cream border-charcoal"
                        : "bg-cream text-charcoal border-border-warm"
                    }`}
                  >
                    {t(lang, "onlyInStock")}
                  </button>
                </div>

                {/* Price buckets */}
                <div>
                  <p className="text-[11px] font-medium text-muted mb-2">
                    {lang === "ka" ? "ფასის დიაპაზონი" : "Price Range"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { key: "all", label: lang === "ka" ? "ყველა" : "All" },
                        { key: "under-100", label: "< 100 ₾" },
                        { key: "100-200", label: "100 – 200 ₾" },
                        { key: "over-200", label: "200+ ₾" },
                      ] as const
                    ).map((b) => (
                      <button
                        key={b.key}
                        type="button"
                        onClick={() => setPriceBucket(b.key)}
                        className={`min-h-[38px] px-3 rounded-full text-xs font-medium border cursor-pointer ${
                          priceBucket === b.key
                            ? "bg-charcoal text-cream border-charcoal"
                            : "bg-cream text-charcoal border-border-warm"
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Material filter */}
                <div>
                  <p className="text-[11px] font-medium text-muted mb-2">
                    {t(lang, "material")}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedMaterial("all")}
                      className={`min-h-[38px] px-3 rounded-full text-xs font-medium border cursor-pointer ${
                        selectedMaterial === "all"
                          ? "bg-charcoal text-cream border-charcoal"
                          : "bg-cream text-charcoal border-border-warm"
                      }`}
                    >
                      {t(lang, "allMaterials")}
                    </button>
                    {materials.map((mat) => (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setSelectedMaterial(mat)}
                        className={`min-h-[38px] px-3 rounded-full text-xs font-medium border cursor-pointer ${
                          selectedMaterial === mat
                            ? "bg-charcoal text-cream border-charcoal"
                            : "bg-cream text-charcoal border-border-warm"
                        }`}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Product Grid */}
            {filtered.length === 0 ? (
              <div className="py-16 text-center rounded-2xl bg-card border border-border-warm">
                <p className="text-sm text-muted">{t(lang, "searchEmpty")}</p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-4 min-h-[44px] px-5 rounded-full bg-terracotta text-white text-xs font-medium cursor-pointer"
                >
                  {t(lang, "clearFilters")}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-5">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
