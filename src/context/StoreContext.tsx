"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  CartItem,
  FulfillmentType,
  Invoice,
  Language,
  LedgerEntry,
  Order,
  OrderStatus,
  Product,
  WaybillStatus,
} from "@/types/store";
import { getProductById, PRODUCTS } from "@/data/catalog";
import {
  calculateVatBreakdown,
  getInitialStockMap,
  INITIAL_SEED_INVOICES,
  INITIAL_SEED_LEDGER,
  INITIAL_SEED_ORDERS,
} from "@/data/seed-admin";

const STORAGE_KEYS = {
  lang: "imobile_demo_lang",
  cart: "imobile_demo_cart",
  wishlist: "imobile_demo_wishlist",
  stock: "imobile_demo_stock",
  orders: "imobile_demo_orders",
  invoices: "imobile_demo_invoices",
  ledger: "imobile_demo_ledger",
  profile: "imobile_demo_profile",
} as const;

export interface UserProfile {
  name: string;
  phone: string;
  city: string;
  address: string;
}

const DEFAULT_PROFILE: UserProfile = {
  name: "გიორგი კვარაცხელია",
  phone: "+995 599 42 18 09",
  city: "თბილისი",
  address: "პეკინის გამზ. 24",
};

export interface PlaceOrderInput {
  customerName: string;
  phone: string;
  city: string;
  address: string;
  fulfillment: FulfillmentType;
  paymentLast4: string;
}

interface StoreContextValue {
  hydrated: boolean;
  lang: Language;
  setLang: (lang: Language) => void;
  logoUrl: string | null;
  availableBrandFiles: string[];
  cart: CartItem[];
  wishlist: string[];
  stock: Record<string, number>;
  orders: Order[];
  invoices: Invoice[];
  ledger: LedgerEntry[];
  profile: UserProfile;
  updateProfile: (next: UserProfile) => void;
  cartCount: number;
  cartSubtotalGel: number;
  lastAddedProduct: Product | null;
  dismissToast: () => void;
  getStock: (productId: string) => number;
  addToCart: (productId: string, quantity?: number) => boolean;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  placeOrder: (input: PlaceOrderInput) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  restockProduct: (productId: string, amount?: number) => void;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in demo mode
  }
}

function mapStatusToWaybill(status: OrderStatus): WaybillStatus {
  if (status === "New") return "Issued (Demo)";
  if (status === "Packed") return "In Transit (Demo)";
  return "Completed (Demo)";
}

export function StoreProvider({
  children,
  logoUrl,
  availableBrandFiles,
}: {
  children: React.ReactNode;
  logoUrl: string | null;
  availableBrandFiles: string[];
}) {
  const [hydrated, setHydrated] = useState(false);
  const [lang, setLangState] = useState<Language>("ka");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [stock, setStock] = useState<Record<string, number>>(getInitialStockMap);
  const [orders, setOrders] = useState<Order[]>(INITIAL_SEED_ORDERS);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_SEED_INVOICES);
  const [ledger, setLedger] = useState<LedgerEntry[]>(INITIAL_SEED_LEDGER);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [lastAddedProduct, setLastAddedProduct] = useState<Product | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const savedLang = readJson<Language>(STORAGE_KEYS.lang, "ka");
      setLangState(savedLang === "en" ? "en" : "ka");
      setCart(readJson<CartItem[]>(STORAGE_KEYS.cart, []));
      setWishlist(readJson<string[]>(STORAGE_KEYS.wishlist, []));
      setProfile(readJson<UserProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE));

      const savedStock = readJson<Record<string, number> | null>(
        STORAGE_KEYS.stock,
        null
      );
      if (savedStock) {
        setStock({ ...getInitialStockMap(), ...savedStock });
      } else {
        const initial = getInitialStockMap();
        setStock(initial);
        writeJson(STORAGE_KEYS.stock, initial);
      }

      const savedOrders = readJson<Order[] | null>(STORAGE_KEYS.orders, null);
      if (savedOrders) {
        setOrders(savedOrders);
      } else {
        writeJson(STORAGE_KEYS.orders, INITIAL_SEED_ORDERS);
      }

      const savedInvoices = readJson<Invoice[] | null>(STORAGE_KEYS.invoices, null);
      if (savedInvoices) {
        setInvoices(savedInvoices);
      } else {
        writeJson(STORAGE_KEYS.invoices, INITIAL_SEED_INVOICES);
      }

      const savedLedger = readJson<LedgerEntry[] | null>(STORAGE_KEYS.ledger, null);
      if (savedLedger) {
        setLedger(savedLedger);
      } else {
        writeJson(STORAGE_KEYS.ledger, INITIAL_SEED_LEDGER);
      }

      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    writeJson(STORAGE_KEYS.lang, next);
  };

  const updateProfile = (next: UserProfile) => {
    setProfile(next);
    writeJson(STORAGE_KEYS.profile, next);
  };

  const dismissToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setLastAddedProduct(null);
  };

  const getStock = (productId: string) => {
    return stock[productId] ?? getProductById(productId)?.initialStock ?? 0;
  };

  const addToCart = (productId: string, quantity = 1): boolean => {
    const product = getProductById(productId);
    const available = getStock(productId);
    if (!product || available <= 0) return false;

    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      const currentQty = existing ? existing.quantity : 0;
      const nextQty = Math.min(available, currentQty + quantity);
      const next = existing
        ? prev.map((i) =>
            i.productId === productId ? { ...i, quantity: nextQty } : i
          )
        : [...prev, { productId, quantity: nextQty }];
      writeJson(STORAGE_KEYS.cart, next);
      return next;
    });

    setLastAddedProduct(product);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setLastAddedProduct(null);
    }, 3200);

    return true;
  };

  const updateCartQty = (productId: string, quantity: number) => {
    const available = getStock(productId);
    setCart((prev) => {
      const next =
        quantity <= 0
          ? prev.filter((i) => i.productId !== productId)
          : prev.map((i) =>
              i.productId === productId
                ? { ...i, quantity: Math.min(available, quantity) }
                : i
            );
      writeJson(STORAGE_KEYS.cart, next);
      return next;
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => {
      const next = prev.filter((i) => i.productId !== productId);
      writeJson(STORAGE_KEYS.cart, next);
      return next;
    });
  };

  const clearCart = () => {
    setCart([]);
    writeJson(STORAGE_KEYS.cart, []);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      writeJson(STORAGE_KEYS.wishlist, next);
      return next;
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotalGel = cart.reduce((acc, item) => {
    const p = getProductById(item.productId);
    return acc + (p ? p.priceGel * item.quantity : 0);
  }, 0);

  const placeOrder = (input: PlaceOrderInput): Order | null => {
    if (cart.length === 0) return null;

    const orderItems = cart
      .map((item) => {
        const p = getProductById(item.productId);
        if (!p) return null;
        return {
          productId: p.id,
          sku: p.sku,
          nameKa: p.name.ka,
          nameEn: p.name.en,
          unitPriceGel: p.priceGel,
          quantity: item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (orderItems.length === 0) return null;

    const subtotalGel = orderItems.reduce(
      (sum, item) => sum + item.unitPriceGel * item.quantity,
      0
    );
    const shippingGel =
      input.fulfillment === "pickup" || subtotalGel >= 200 ? 0 : 12;
    const totalGel = subtotalGel + shippingGel;

    const seq = 1042 + orders.length - INITIAL_SEED_ORDERS.length;
    const orderId = `IM-2026-${seq}`;
    const invoiceNumber = `INV-2026-${seq}`;
    const waybillNumber = `WB-${74302 + orders.length}`;
    const now = new Date().toISOString();
    const waybillStatus: WaybillStatus = "Issued (Demo)";

    const newOrder: Order = {
      id: orderId,
      createdAt: now,
      customerName: input.customerName,
      phone: input.phone,
      city: input.city,
      address:
        input.fulfillment === "pickup"
          ? "i-mobile.ge თბილისი (ბახტრიონის ქ. 11ა)"
          : input.address,
      fulfillment: input.fulfillment,
      paymentLast4: input.paymentLast4 || "4242",
      items: orderItems,
      subtotalGel,
      shippingGel,
      totalGel,
      status: "New",
      invoiceNumber,
      waybillNumber,
      waybillStatus,
    };

    const { netGel, vatGel } = calculateVatBreakdown(totalGel);
    const newInvoice: Invoice = {
      invoiceNumber,
      orderId,
      createdAt: now,
      customerName: input.customerName,
      totalGel,
      netGel,
      vatGel,
      status: "Paid (Demo)",
    };

    const newLedgerEntry: LedgerEntry = {
      id: `LDG-${orderId}`,
      date: now,
      orderId,
      invoiceNumber,
      descriptionKa: `შეკვეთა: ${input.customerName}`,
      descriptionEn: `Order: ${input.customerName}`,
      grossGel: totalGel,
      netGel,
      vatGel,
      waybillNumber,
      waybillStatus,
    };

    const nextStock = { ...stock };
    for (const item of orderItems) {
      const curr =
        nextStock[item.productId] ??
        getProductById(item.productId)?.initialStock ??
        0;
      nextStock[item.productId] = Math.max(0, curr - item.quantity);
    }

    const nextOrders = [newOrder, ...orders];
    const nextInvoices = [newInvoice, ...invoices];
    const nextLedger = [newLedgerEntry, ...ledger];

    setStock(nextStock);
    setOrders(nextOrders);
    setInvoices(nextInvoices);
    setLedger(nextLedger);
    setCart([]);

    writeJson(STORAGE_KEYS.stock, nextStock);
    writeJson(STORAGE_KEYS.orders, nextOrders);
    writeJson(STORAGE_KEYS.invoices, nextInvoices);
    writeJson(STORAGE_KEYS.ledger, nextLedger);
    writeJson(STORAGE_KEYS.cart, []);

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const wbStatus = mapStatusToWaybill(status);
    setOrders((prev) => {
      const next = prev.map((o) =>
        o.id === orderId ? { ...o, status, waybillStatus: wbStatus } : o
      );
      writeJson(STORAGE_KEYS.orders, next);
      return next;
    });
    setLedger((prev) => {
      const next = prev.map((l) =>
        l.orderId === orderId ? { ...l, waybillStatus: wbStatus } : l
      );
      writeJson(STORAGE_KEYS.ledger, next);
      return next;
    });
  };

  const restockProduct = (productId: string, amount = 10) => {
    setStock((prev) => {
      const curr = prev[productId] ?? 0;
      const next = { ...prev, [productId]: curr + amount };
      writeJson(STORAGE_KEYS.stock, next);
      return next;
    });
  };

  const resetDemo = () => {
    const initialStock = getInitialStockMap();
    setCart([]);
    setWishlist([]);
    setStock(initialStock);
    setOrders(INITIAL_SEED_ORDERS);
    setInvoices(INITIAL_SEED_INVOICES);
    setLedger(INITIAL_SEED_LEDGER);
    setProfile(DEFAULT_PROFILE);

    writeJson(STORAGE_KEYS.cart, []);
    writeJson(STORAGE_KEYS.wishlist, []);
    writeJson(STORAGE_KEYS.stock, initialStock);
    writeJson(STORAGE_KEYS.orders, INITIAL_SEED_ORDERS);
    writeJson(STORAGE_KEYS.invoices, INITIAL_SEED_INVOICES);
    writeJson(STORAGE_KEYS.ledger, INITIAL_SEED_LEDGER);
    writeJson(STORAGE_KEYS.profile, DEFAULT_PROFILE);
  };

  return (
    <StoreContext.Provider
      value={{
        hydrated,
        lang,
        setLang,
        logoUrl,
        availableBrandFiles,
        cart,
        wishlist,
        stock,
        orders,
        invoices,
        ledger,
        profile,
        updateProfile,
        cartCount,
        cartSubtotalGel,
        lastAddedProduct,
        dismissToast,
        getStock,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        placeOrder,
        updateOrderStatus,
        restockProduct,
        resetDemo,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}

export { PRODUCTS };
