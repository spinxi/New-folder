import { Invoice, LedgerEntry, Order } from "@/types/store";
import { PRODUCTS } from "@/data/catalog";

export function calculateVatBreakdown(totalGel: number): {
  netGel: number;
  vatGel: number;
} {
  const netGel = Math.round((totalGel / 1.18) * 100) / 100;
  const vatGel = Math.round((totalGel - netGel) * 100) / 100;
  return { netGel, vatGel };
}

export const INITIAL_SEED_ORDERS: Order[] = [
  {
    id: "IM-2026-1038",
    createdAt: "2026-12-14T11:20:00.000Z",
    customerName: "გიორგი კვარაცხელია",
    phone: "+995 599 42 18 09",
    city: "თბილისი",
    address: "პეკინის გამზ. 24",
    fulfillment: "delivery",
    paymentLast4: "4821",
    items: [
      {
        productId: "au-01",
        sku: "IM-AU-201",
        nameKa: "Apple AirPods Pro 2 (USB-C)",
        nameEn: "Apple AirPods Pro 2 (USB-C)",
        unitPriceGel: 749,
        quantity: 1,
      },
      {
        productId: "ch-01",
        sku: "IM-CH-301",
        nameKa: "Anker Prime 67W GaN 3-Port დამტენი",
        nameEn: "Anker Prime 67W GaN 3-Port Charger",
        unitPriceGel: 169,
        quantity: 1,
      },
    ],
    subtotalGel: 918,
    shippingGel: 0,
    totalGel: 918,
    status: "Delivered",
    invoiceNumber: "INV-2026-1038",
    waybillNumber: "WB-74102",
    waybillStatus: "Completed (Demo)",
  },
  {
    id: "IM-2026-1040",
    createdAt: "2026-12-26T15:45:00.000Z",
    customerName: "გიორგი კვარაცხელია",
    phone: "+995 599 42 18 09",
    city: "თბილისი",
    address: "i-mobile.ge თბილისი (ბახტრიონის ქ. 11ა)",
    fulfillment: "pickup",
    paymentLast4: "4821",
    items: [
      {
        productId: "ca-01",
        sku: "IM-CA-401",
        nameKa: "Apple Silicone Case MagSafe (iPhone 16 Pro)",
        nameEn: "Apple Silicone Case with MagSafe (iPhone 16 Pro)",
        unitPriceGel: 159,
        quantity: 1,
      },
      {
        productId: "ca-03",
        sku: "IM-CA-403",
        nameKa: "Belkin UltraGlass 2 დამცავი მინა",
        nameEn: "Belkin UltraGlass 2 Screen Protector",
        unitPriceGel: 89,
        quantity: 1,
      },
    ],
    subtotalGel: 248,
    shippingGel: 0,
    totalGel: 248,
    status: "Packed",
    invoiceNumber: "INV-2026-1040",
    waybillNumber: "WB-74255",
    waybillStatus: "In Transit (Demo)",
  },
];

export const INITIAL_SEED_INVOICES: Invoice[] = INITIAL_SEED_ORDERS.map((o) => {
  const { netGel, vatGel } = calculateVatBreakdown(o.totalGel);
  return {
    invoiceNumber: o.invoiceNumber,
    orderId: o.id,
    createdAt: o.createdAt,
    customerName: o.customerName,
    totalGel: o.totalGel,
    netGel,
    vatGel,
    status: "Paid (Demo)",
  };
});

export const INITIAL_SEED_LEDGER: LedgerEntry[] = INITIAL_SEED_ORDERS.map((o) => {
  const { netGel, vatGel } = calculateVatBreakdown(o.totalGel);
  return {
    id: `LDG-${o.id}`,
    date: o.createdAt,
    orderId: o.id,
    invoiceNumber: o.invoiceNumber,
    descriptionKa: `შეკვეთა: ${o.customerName}`,
    descriptionEn: `Order: ${o.customerName}`,
    grossGel: o.totalGel,
    netGel,
    vatGel,
    waybillNumber: o.waybillNumber,
    waybillStatus: o.waybillStatus,
  };
});

export function getInitialStockMap(): Record<string, number> {
  const map: Record<string, number> = {};
  for (const p of PRODUCTS) {
    map[p.id] = p.initialStock;
  }
  return map;
}
