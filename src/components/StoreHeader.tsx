"use client";

import Link from "next/link";
import { Heart, ShoppingBag, Smartphone, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { t } from "@/lib/i18n";

export function StoreHeader() {
  const { lang, setLang, logoUrl, cartCount, wishlist } = useStore();

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-border-warm">
      <div className="max-w-6xl mx-auto px-4 h-14 md:h-16 flex items-center justify-between gap-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 min-h-[44px] py-1"
          aria-label="i-mobile.ge Home"
        >
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoUrl}
              alt="i-mobile.ge"
              className="h-8 md:h-9 w-auto object-contain rounded-sm"
            />
          ) : (
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-charcoal text-cream flex items-center justify-center shadow-xs">
                <Smartphone className="w-4 h-4 text-terracotta" />
              </span>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg md:text-xl font-bold tracking-tight text-charcoal">
                  i-mobile<span className="text-terracotta">.ge</span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.2em] text-muted font-semibold">
                  Tbilisi • Tech
                </span>
              </div>
            </div>
          )}
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-charcoal/85">
          <Link href="/categories" className="hover:text-terracotta transition-colors">
            {t(lang, "navCategories")}
          </Link>
          <Link href="/search?offers=1" className="hover:text-terracotta transition-colors">
            {t(lang, "offersTitle")}
          </Link>
          <Link href="/search" className="hover:text-terracotta transition-colors">
            {t(lang, "navSearch")}
          </Link>
          <Link href="/account" className="hover:text-terracotta transition-colors">
            {t(lang, "navAccount")}
          </Link>
        </nav>

        <div className="flex items-center gap-1 md:gap-2">
          {/* Language Switcher */}
          <div
            className="inline-flex items-center rounded-full bg-sand p-0.5 border border-border-warm"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLang("ka")}
              className={`min-w-[36px] h-8 px-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                lang === "ka"
                  ? "bg-charcoal text-cream"
                  : "text-muted hover:text-charcoal"
              }`}
            >
              ქარ
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`min-w-[36px] h-8 px-2.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-charcoal text-cream"
                  : "text-muted hover:text-charcoal"
              }`}
            >
              EN
            </button>
          </div>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            className="relative w-11 h-11 rounded-full flex items-center justify-center hover:bg-sand transition-colors"
            aria-label={t(lang, "navWishlist")}
          >
            <Heart className="w-5 h-5 text-charcoal" />
            {wishlist.length > 0 ? (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-terracotta text-white text-[10px] font-semibold flex items-center justify-center">
                {wishlist.length}
              </span>
            ) : null}
          </Link>

          {/* User Account */}
          <Link
            href="/account"
            className="w-11 h-11 rounded-full flex items-center justify-center hover:bg-sand transition-colors"
            aria-label={t(lang, "navAccount")}
          >
            <User className="w-5 h-5 text-charcoal" />
          </Link>

          {/* Desktop Cart */}
          <Link
            href="/cart"
            className="hidden md:inline-flex items-center gap-2 h-10 px-4 rounded-full bg-charcoal text-cream hover:bg-terracotta transition-colors text-xs font-medium"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{t(lang, "navCart")}</span>
            {cartCount > 0 ? (
              <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-terracotta text-white text-[11px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            ) : null}
          </Link>
        </div>
      </div>
    </header>
  );
}
