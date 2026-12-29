export type Language = "ka" | "en";

export type CategorySlug =
  | "tableware"
  | "kitchen"
  | "textiles"
  | "bedroom"
  | "living-room"
  | "bathroom";

export interface LocalizedText {
  ka: string;
  en: string;
}

export interface Category {
  slug: CategorySlug;
  name: LocalizedText;
  subtitle: LocalizedText;
  image: string;
  tone: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  category: CategorySlug;
  name: LocalizedText;
  description: LocalizedText;
  material: LocalizedText;
  dimensions: string;
  color: LocalizedText;
  priceGel: number;
  compareAtGel?: number;
  isNew?: boolean;
  isOffer?: boolean;
  initialStock: number;
  images: string[];
  tone: "terracotta" | "linen" | "charcoal" | "olive" | "sand" | "stone";
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type OrderStatus = "New" | "Packed" | "Delivered";
export type FulfillmentType = "delivery" | "pickup";
export type WaybillStatus =
  | "Draft (Demo)"
  | "Issued (Demo)"
  | "In Transit (Demo)"
  | "Completed (Demo)";

export interface OrderItem {
  productId: string;
  sku: string;
  nameKa: string;
  nameEn: string;
  unitPriceGel: number;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  fulfillment: FulfillmentType;
  paymentLast4: string;
  items: OrderItem[];
  subtotalGel: number;
  shippingGel: number;
  totalGel: number;
  status: OrderStatus;
  invoiceNumber: string;
  waybillNumber: string;
  waybillStatus: WaybillStatus;
}

export interface Invoice {
  invoiceNumber: string;
  orderId: string;
  createdAt: string;
  customerName: string;
  totalGel: number;
  netGel: number;
  vatGel: number;
  status: "Paid (Demo)";
}

export interface LedgerEntry {
  id: string;
  date: string;
  orderId: string;
  invoiceNumber: string;
  descriptionKa: string;
  descriptionEn: string;
  grossGel: number;
  netGel: number;
  vatGel: number;
  waybillNumber: string;
  waybillStatus: WaybillStatus;
}
