"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Heart, MapPin, Package, ShoppingBag, User } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getProductById } from "@/data/catalog";
import { t } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";
import { BrandImage } from "@/components/BrandImage";

export default function AccountPage() {
  const { lang, orders, wishlist, profile, updateProfile } = useStore();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const [savedToast, setSavedToast] = useState(false);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateProfile(form);
    setEditing(false);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1800);
  }

  const statusText = (status: string) => {
    if (lang === "ka") {
      if (status === "New") return "მიღებულია";
      if (status === "Packed") return "მზადდება";
      return "მიტანილია";
    }
    return status;
  };

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <StoreHeader />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-6 md:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-semibold">
              Coincasa Georgia
            </p>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-charcoal mt-0.5">
              {t(lang, "accountTitle")}
            </h1>
          </div>

          <Link
            href="/wishlist"
            className="min-h-[44px] px-4 rounded-full bg-card border border-border-warm text-xs font-medium text-charcoal inline-flex items-center gap-2 hover:border-charcoal transition-colors"
          >
            <Heart className="w-4 h-4 text-terracotta" />
            <span>
              {t(lang, "navWishlist")} ({wishlist.length})
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Profile & Delivery Card */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-2xl bg-card border border-border-warm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center text-charcoal">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">
                      {profile.name}
                    </p>
                    <p className="text-xs text-muted">{profile.phone}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setForm(profile);
                    setEditing((v) => !v);
                  }}
                  className="text-xs font-medium text-terracotta hover:underline cursor-pointer"
                >
                  {editing
                    ? lang === "ka"
                      ? "გაუქმება"
                      : "Cancel"
                    : lang === "ka"
                    ? "შეცვლა"
                    : "Edit"}
                </button>
              </div>

              {editing ? (
                <form onSubmit={handleSave} className="space-y-3 pt-2 border-t border-border-warm">
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t(lang, "fullName")}
                    className="w-full h-11 px-3 rounded-xl bg-cream border border-border-warm text-xs"
                  />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder={t(lang, "phone")}
                    className="w-full h-11 px-3 rounded-xl bg-cream border border-border-warm text-xs"
                  />
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder={t(lang, "city")}
                    className="w-full h-11 px-3 rounded-xl bg-cream border border-border-warm text-xs"
                  />
                  <input
                    type="text"
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder={t(lang, "address")}
                    className="w-full h-11 px-3 rounded-xl bg-cream border border-border-warm text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full h-11 rounded-full bg-charcoal text-cream text-xs font-medium cursor-pointer"
                  >
                    {lang === "ka" ? "შენახვა" : "Save"}
                  </button>
                </form>
              ) : (
                <div className="pt-3 border-t border-border-warm flex items-start gap-2.5 text-xs text-muted">
                  <MapPin className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                  <span>
                    {profile.city}, {profile.address}
                  </span>
                </div>
              )}

              {savedToast ? (
                <p className="mt-3 text-xs text-olive font-medium flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>{lang === "ka" ? "მონაცემები განახლდა" : "Profile updated"}</span>
                </p>
              ) : null}
            </div>
          </div>

          {/* Order History */}
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-charcoal">
              {lang === "ka" ? `ჩემი შეკვეთები (${orders.length})` : `Order History (${orders.length})`}
            </h2>

            {orders.length === 0 ? (
              <div className="p-10 rounded-2xl bg-card border border-border-warm text-center">
                <ShoppingBag className="w-6 h-6 text-muted mx-auto mb-2" />
                <p className="text-sm text-muted">
                  {lang === "ka" ? "შეკვეთები ჯერ არ გაქვს." : "You have no orders yet."}
                </p>
                <Link
                  href="/categories"
                  className="inline-flex items-center justify-center mt-4 min-h-[44px] px-5 rounded-full bg-terracotta text-white text-xs font-medium"
                >
                  {t(lang, "continueShopping")}
                </Link>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 md:p-5 rounded-2xl bg-card border border-border-warm space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border-warm">
                    <div className="flex items-center gap-2.5">
                      <Package className="w-4 h-4 text-terracotta" />
                      <span className="font-mono text-sm font-semibold text-charcoal">
                        {order.id}
                      </span>
                      <span className="text-xs text-muted">
                        • {order.createdAt.slice(0, 10)}
                      </span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                        order.status === "Delivered"
                          ? "bg-olive/15 text-olive"
                          : order.status === "Packed"
                          ? "bg-terracotta/15 text-terracotta-dark"
                          : "bg-sand text-charcoal"
                      }`}
                    >
                      {statusText(order.status)}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {order.items.map((item) => {
                      const product = getProductById(item.productId);
                      return (
                        <div
                          key={item.productId + item.sku}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-lg overflow-hidden bg-sand shrink-0">
                              <BrandImage
                                src={product?.images[0]}
                                alt={lang === "ka" ? item.nameKa : item.nameEn}
                                tone={product?.tone}
                                category={product?.category}
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-charcoal line-clamp-1">
                                {lang === "ka" ? item.nameKa : item.nameEn}
                              </p>
                              <p className="text-muted">
                                {item.quantity} × {item.unitPriceGel} ₾
                              </p>
                            </div>
                          </div>
                          <span className="font-semibold text-charcoal shrink-0">
                            {item.quantity * item.unitPriceGel} ₾
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-border-warm flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-muted">
                      {order.fulfillment === "pickup"
                        ? lang === "ka"
                          ? "ფილიალიდან გატანა"
                          : "Store Pickup"
                        : `${order.city}, ${order.address}`}
                    </span>
                    <span className="text-sm font-semibold text-charcoal">
                      {t(lang, "total")}: {order.totalGel} ₾
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
