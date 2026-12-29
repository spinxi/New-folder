"use client";

import Link from "next/link";
import { Check, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { t } from "@/lib/i18n";
import { BrandImage } from "@/components/BrandImage";

export function CartToast() {
  const { lang, lastAddedProduct, dismissToast } = useStore();

  if (!lastAddedProduct) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:w-96 z-50"
    >
      <div className="rounded-2xl bg-charcoal text-cream p-3 shadow-xl border border-white/10 flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl overflow-hidden bg-white shrink-0">
          <BrandImage
            src={lastAddedProduct.images[0]}
            alt={lastAddedProduct.name[lang]}
            tone={lastAddedProduct.tone}
            category={lastAddedProduct.category}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-terracotta">
            <Check className="w-3.5 h-3.5" />
            <span>{t(lang, "toastAdded")}</span>
          </div>
          <p className="text-xs font-medium text-cream line-clamp-1 mt-0.5">
            {lastAddedProduct.name[lang]}
          </p>
        </div>

        <Link
          href="/cart"
          onClick={dismissToast}
          className="px-3.5 py-2 rounded-full bg-terracotta hover:bg-terracotta-dark text-white text-xs font-medium shrink-0 transition-colors"
        >
          {t(lang, "toastViewCart")}
        </Link>

        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss"
          className="w-7 h-7 rounded-full flex items-center justify-center text-cream/60 hover:text-cream shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
