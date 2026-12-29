"use client";

import Link from "next/link";
import { useStore } from "@/context/StoreContext";
import { t } from "@/lib/i18n";
import { CATEGORIES } from "@/data/catalog";

export function Footer() {
  const { lang } = useStore();

  return (
    <footer className="mt-auto bg-sand border-t border-border-warm pt-10 pb-24 md:pb-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-border-warm">
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.12em] text-charcoal">
              COINCASA
            </p>
            <p className="text-xs text-muted mt-1">{t(lang, "brandTagline")}</p>
            <p className="text-xs text-muted mt-3 leading-relaxed">
              {lang === "ka"
                ? "თბილისი • ყოველდღე 10:00 – 22:00"
                : "Tbilisi • Daily 10:00 – 22:00"}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
              {t(lang, "categoriesTitle")}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="hover:text-terracotta transition-colors py-0.5"
                >
                  {cat.name[lang]}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal mb-3">
              {t(lang, "navAccount")}
            </p>
            <div className="flex flex-col gap-2 text-xs text-muted">
              <Link href="/account" className="hover:text-terracotta transition-colors">
                {lang === "ka" ? "ჩემი შეკვეთები და პროფილი" : "My Orders & Profile"}
              </Link>
              <Link href="/wishlist" className="hover:text-terracotta transition-colors">
                {t(lang, "navWishlist")}
              </Link>
              <Link href="/cart" className="hover:text-terracotta transition-colors">
                {t(lang, "navCart")}
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-muted">
          <p className="font-medium text-charcoal/80">
            Concept demo, not the official Coincasa website
          </p>
          <p className="mt-1 opacity-80">
            კონცეფციის დემო — არ არის Coincasa-ს ოფიციალური ვებგვერდი
          </p>
        </div>
      </div>
    </footer>
  );
}
