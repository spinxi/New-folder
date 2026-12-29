"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, MapPin, Store, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getProductById } from "@/data/catalog";
import { FulfillmentType, Order } from "@/types/store";
import { t } from "@/lib/i18n";
import { StoreHeader } from "@/components/StoreHeader";
import { BottomNav } from "@/components/BottomNav";
import { Footer } from "@/components/Footer";

export default function CheckoutPage() {
  const { lang, cart, cartSubtotalGel, placeOrder } = useStore();

  const [fulfillment, setFulfillment] = useState<FulfillmentType>("delivery");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("თბილისი / Tbilisi");
  const [address, setAddress] = useState("");
  const [cardNumber, setCardNumber] = useState("4242 4242 4242 4242");
  const [expiry, setExpiry] = useState("08/29");
  const [cvv, setCvv] = useState("123");
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  const shippingGel =
    fulfillment === "pickup" || cartSubtotalGel === 0 || cartSubtotalGel >= 200
      ? 0
      : 12;
  const totalGel = cartSubtotalGel + shippingGel;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const digits = cardNumber.replace(/\D/g, "");
    const order = placeOrder({
      customerName: customerName.trim() || "Demo Guest",
      phone: phone.trim() || "+995 599 00 00 00",
      city: city.trim() || "თბილისი",
      address: address.trim() || "Tbilisi",
      fulfillment,
      paymentLast4: digits.slice(-4) || "4242",
    });
    if (order) {
      setPlacedOrder(order);
    }
  }

  if (placedOrder) {
    return (
      <div className="min-h-screen flex flex-col bg-cream">
        <StoreHeader />
        <main className="flex-1 max-w-xl w-full mx-auto px-4 py-10">
          <div className="rounded-3xl bg-card border border-border-warm p-6 md:p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-olive/15 text-olive flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-semibold text-charcoal">
              {t(lang, "orderSuccessTitle")}
            </h1>
            <p className="text-xs md:text-sm text-muted mt-2 leading-relaxed">
              {t(lang, "orderSuccessDesc")}
            </p>

            <div className="mt-6 rounded-2xl bg-sand/60 p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-muted">Order ID</span>
                <span className="font-mono font-semibold">{placedOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Invoice (Demo)</span>
                <span className="font-mono font-semibold">
                  {placedOrder.invoiceNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">RS.ge Waybill (Demo)</span>
                <span className="font-mono font-semibold">
                  {placedOrder.waybillNumber} • {placedOrder.waybillStatus}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-border-warm text-sm font-semibold">
                <span>{t(lang, "total")}</span>
                <span>{placedOrder.totalGel} ₾</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                href="/account"
                className="flex-1 min-h-[48px] px-5 rounded-full bg-terracotta text-white text-sm font-medium flex items-center justify-center"
              >
                {t(lang, "viewMyOrders")}
              </Link>
              <Link
                href="/"
                className="flex-1 min-h-[48px] px-5 rounded-full bg-card border border-border-warm text-charcoal text-sm font-medium flex items-center justify-center"
              >
                {t(lang, "continueShopping")}
              </Link>
            </div>
          </div>
        </main>
        <Footer />
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <StoreHeader />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-6 md:py-10">
        <h1 className="font-display text-3xl font-semibold text-charcoal mb-6">
          {t(lang, "checkoutTitle")}
        </h1>

        {cart.length === 0 ? (
          <div className="py-12 text-center rounded-3xl bg-card border border-border-warm">
            <p className="text-sm text-muted">{t(lang, "cartEmpty")}</p>
            <Link
              href="/categories"
              className="inline-flex items-center justify-center mt-4 min-h-[44px] px-6 rounded-full bg-terracotta text-white text-sm"
            >
              {t(lang, "continueShopping")}
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-5">
              {/* Fulfillment Toggle */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFulfillment("delivery")}
                  className={`min-h-[56px] p-3 rounded-2xl border text-left flex items-center gap-3 cursor-pointer transition-colors ${
                    fulfillment === "delivery"
                      ? "bg-card border-terracotta ring-2 ring-terracotta/20"
                      : "bg-card/60 border-border-warm"
                  }`}
                >
                  <Truck className="w-5 h-5 text-terracotta shrink-0" />
                  <span className="text-xs font-semibold text-charcoal">
                    {t(lang, "deliveryOption")}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment("pickup")}
                  className={`min-h-[56px] p-3 rounded-2xl border text-left flex items-center gap-3 cursor-pointer transition-colors ${
                    fulfillment === "pickup"
                      ? "bg-card border-terracotta ring-2 ring-terracotta/20"
                      : "bg-card/60 border-border-warm"
                  }`}
                >
                  <Store className="w-5 h-5 text-terracotta shrink-0" />
                  <span className="text-xs font-semibold text-charcoal">
                    {t(lang, "pickupOption")}
                  </span>
                </button>
              </div>

              {fulfillment === "pickup" ? (
                <div className="p-4 rounded-2xl bg-sand/70 border border-border-warm flex items-center gap-3 text-xs text-charcoal">
                  <MapPin className="w-4 h-4 text-terracotta shrink-0" />
                  <span>{t(lang, "pickupStoreInfo")}</span>
                </div>
              ) : null}

              {/* Contact & Address */}
              <div className="p-5 rounded-3xl bg-card border border-border-warm space-y-4">
                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">
                    {t(lang, "fullName")} *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === "ka" ? "ანა კვარაცხელია" : "Ana Kvaratskhelia"}
                    className="w-full h-12 px-4 rounded-xl bg-cream border border-border-warm text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-charcoal mb-1">
                    {t(lang, "phone")} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+995 599 12 34 56"
                    className="w-full h-12 px-4 rounded-xl bg-cream border border-border-warm text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>

                {fulfillment === "delivery" ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-charcoal mb-1">
                        {t(lang, "city")}
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full h-12 px-4 rounded-xl bg-cream border border-border-warm text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-charcoal mb-1">
                        {t(lang, "address")} *
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder={
                          lang === "ka" ? "რუსთაველის გამზ. 18" : "18 Rustaveli Ave"
                        }
                        className="w-full h-12 px-4 rounded-xl bg-cream border border-border-warm text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                      />
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Fake Card Payment */}
              <div className="p-5 rounded-3xl bg-card border border-border-warm space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-charcoal">
                  <CreditCard className="w-4 h-4 text-terracotta" />
                  <span>{t(lang, "cardSection")}</span>
                </div>

                <div>
                  <label className="block text-xs text-muted mb-1">
                    {t(lang, "cardNumber")}
                  </label>
                  <input
                    type="text"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full h-12 px-4 rounded-xl bg-cream border border-border-warm font-mono text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-muted mb-1">
                      {t(lang, "cardExpiry")}
                    </label>
                    <input
                      type="text"
                      required
                      value={expiry}
                      onChange={(e) => setExpiry(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-cream border border-border-warm font-mono text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-muted mb-1">
                      {t(lang, "cardCvv")}
                    </label>
                    <input
                      type="text"
                      required
                      value={cvv}
                      onChange={(e) => setCvv(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-cream border border-border-warm font-mono text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/40"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-5">
              <div className="p-5 rounded-3xl bg-card border border-border-warm space-y-4">
                <h2 className="text-sm font-semibold text-charcoal">
                  {lang === "ka" ? "შეკვეთის დეტალები" : "Order Summary"}
                </h2>
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {cart.map((item) => {
                    const p = getProductById(item.productId);
                    if (!p) return null;
                    return (
                      <div
                        key={p.id}
                        className="flex justify-between text-xs gap-2"
                      >
                        <span className="text-charcoal line-clamp-1">
                          {p.name[lang]} × {item.quantity}
                        </span>
                        <span className="font-medium shrink-0">
                          {p.priceGel * item.quantity} ₾
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-border-warm space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">{t(lang, "subtotal")}</span>
                    <span>{cartSubtotalGel} ₾</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">{t(lang, "shipping")}</span>
                    <span>
                      {shippingGel === 0
                        ? t(lang, "freeShipping")
                        : `${shippingGel} ₾`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-border-warm flex justify-between text-base font-semibold">
                    <span>{t(lang, "total")}</span>
                    <span>{totalGel} ₾</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] px-6 rounded-full bg-terracotta hover:bg-terracotta-dark text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  {t(lang, "placeOrder")}
                </button>
              </div>
            </div>
          </form>
        )}
      </main>

      <Footer />
      <BottomNav />
    </div>
  );
}
