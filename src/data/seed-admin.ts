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
    id: "CG-2026-1038",
    createdAt: "2026-12-14T11:20:00.000Z",
    customerName: "ნინო ბერიძე",
    phone: "+995 599 42 18 09",
    city: "თბილისი",
    address: "ი. ჭავჭავაძის გამზ. 37მ",
    fulfillment: "delivery",
    paymentLast4: "4821",
    items: [
      {
        productId: "ta-01",
        sku: "CC-TA-101",
        nameKa: "ფერადი ჭიქების კომპლექტი 8.8X21 სმ.",
        nameEn: "Colored Glassware Set (4 pcs)",
        unitPriceGel: 138,
        quantity: 1,
      },
      {
        productId: "ta-05",
        sku: "CC-TA-105",
        nameKa: "თეფში 27 სმ.",
        nameEn: "Stoneware Dinner Plate 27 cm",
        unitPriceGel: 60,
        quantity: 4,
      },
    ],
    subtotalGel: 378,
    shippingGel: 0,
    totalGel: 378,
    status: "Delivered",
    invoiceNumber: "INV-2026-1038",
    waybillNumber: "WB-74102",
    waybillStatus: "Completed (Demo)",
  },
  {
    id: "CG-2026-1040",
    createdAt: "2026-12-26T15:45:00.000Z",
    customerName: "ნინო ბერიძე",
    phone: "+995 599 42 18 09",
    city: "თბილისი",
    address: "Coincasa თბილისი (ვაჟა-ფშაველას / აბაშიძის ფილიალი)",
    fulfillment: "pickup",
    paymentLast4: "4821",
    items: [
      {
        productId: "ba-03",
        sku: "CC-BA-153",
        nameKa: "პირსახოცი ZEFIRO 90X150 სმ.",
        nameEn: "Zefiro Cotton Bath Sheet 90×150 cm",
        unitPriceGel: 144,
        quantity: 2,
      },
    ],
    subtotalGel: 288,
    shippingGel: 0,
    totalGel: 288,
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
