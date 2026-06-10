// Per-product alternative-supplier data for the Import Dependency detail page.
// Keyed by the product `id` used in Dependencies.tsx (dependenciesData, ids 1-8).
// Mock data — values are illustrative but internally consistent.

import type { TranslationKey } from "./translations";

export type CepaStatus = "Active" | "In Progress" | "None";

/** Translation-key for each CEPA status label. */
export const CEPA_KEY: Record<CepaStatus, TranslationKey> = {
  Active: "cepa.active",
  "In Progress": "cepa.inProgress",
  None: "cepa.none",
};

export interface AltSupplier {
  /** Country name — must exist in COUNTRIES (src/app/data/countries.ts). */
  country: string;
  /** Annual export volume in metric tons, pre-formatted (e.g. "7.7M MT"). */
  exportVolume: string;
  /** Shipping transit time to the UAE, pre-formatted (e.g. "8-10 days"). */
  transitToUAE: string;
  /** Share of the UAE's current supply this country provides, as a percent. */
  currentSupply: number;
  /** Highlighted as the recommended alternative. */
  recommended?: boolean;
  /** UAE CEPA (trade agreement) status with this country. */
  cepa: CepaStatus;
}

export interface ProductSupplyData {
  productName: string;
  /** Translation-dictionary key for the product name. */
  productKey: TranslationKey;
  /** HS code without the "HS " prefix. */
  hsCode: string;
  /** false => shown as "Non-Perishable". */
  perishable: boolean;
  /** Primary country the UAE currently sources this product from. */
  currentSource: { country: string; percent: number; cepa: CepaStatus };
  /** Alternative supplier countries, shown as cards. */
  suppliers: AltSupplier[];
}

export const SUPPLIER_DATA: Record<string, ProductSupplyData> = {
  // 1 — Rice
  "1": {
    productName: "Rice",
    productKey: "product.rice",
    hsCode: "1006",
    perishable: false,
    currentSource: { country: "India", percent: 53, cepa: "Active" },
    suppliers: [
      { country: "Thailand", exportVolume: "7.7M MT", transitToUAE: "8-10 days", currentSupply: 8, recommended: true, cepa: "Active" },
      { country: "Pakistan", exportVolume: "4.0M MT", transitToUAE: "5-7 days", currentSupply: 31, cepa: "Active" },
      { country: "Vietnam", exportVolume: "6.8M MT", transitToUAE: "8-10 days", currentSupply: 4, cepa: "In Progress" },
    ],
  },

  // 2 — Wheat
  "2": {
    productName: "Wheat",
    productKey: "product.wheat",
    hsCode: "1001",
    perishable: false,
    currentSource: { country: "Russia", percent: 31, cepa: "None" },
    suppliers: [
      { country: "Canada", exportVolume: "26M MT", transitToUAE: "18-22 days", currentSupply: 28, recommended: true, cepa: "In Progress" },
      { country: "Australia", exportVolume: "24M MT", transitToUAE: "12-16 days", currentSupply: 18, cepa: "Active" },
      { country: "India", exportVolume: "5.5M MT", transitToUAE: "3-5 days", currentSupply: 12, cepa: "Active" },
    ],
  },

  // 3 — Sugar
  "3": {
    productName: "Sugar",
    productKey: "product.sugar",
    hsCode: "1701",
    perishable: false,
    currentSource: { country: "Brazil", percent: 42, cepa: "None" },
    suppliers: [
      { country: "India", exportVolume: "6.5M MT", transitToUAE: "3-5 days", currentSupply: 28, recommended: true, cepa: "Active" },
      { country: "Thailand", exportVolume: "8.0M MT", transitToUAE: "8-10 days", currentSupply: 15, cepa: "Active" },
      { country: "Pakistan", exportVolume: "1.2M MT", transitToUAE: "5-7 days", currentSupply: 9, cepa: "Active" },
    ],
  },

  // 4 — Palm Oil
  "4": {
    productName: "Palm Oil",
    productKey: "product.palmOil",
    hsCode: "1511",
    perishable: false,
    currentSource: { country: "Indonesia", percent: 54, cepa: "Active" },
    suppliers: [
      { country: "Malaysia", exportVolume: "15M MT", transitToUAE: "9-12 days", currentSupply: 38, recommended: true, cepa: "In Progress" },
      { country: "Thailand", exportVolume: "1.8M MT", transitToUAE: "8-10 days", currentSupply: 6, cepa: "Active" },
    ],
  },

  // 5 — Poultry
  "5": {
    productName: "Poultry",
    productKey: "product.poultry",
    hsCode: "0207",
    perishable: true,
    currentSource: { country: "Brazil", percent: 45, cepa: "None" },
    suppliers: [
      { country: "USA", exportVolume: "3.4M MT", transitToUAE: "18-22 days", currentSupply: 22, cepa: "None" },
      { country: "Thailand", exportVolume: "980K MT", transitToUAE: "8-10 days", currentSupply: 12, recommended: true, cepa: "Active" },
      { country: "India", exportVolume: "480K MT", transitToUAE: "3-5 days", currentSupply: 8, cepa: "Active" },
    ],
  },

  // 6 — Beef
  "6": {
    productName: "Beef",
    productKey: "product.beef",
    hsCode: "0201",
    perishable: true,
    currentSource: { country: "Australia", percent: 35, cepa: "Active" },
    suppliers: [
      { country: "Brazil", exportVolume: "2.3M MT", transitToUAE: "20-25 days", currentSupply: 28, cepa: "None" },
      { country: "India", exportVolume: "1.5M MT", transitToUAE: "3-5 days", currentSupply: 18, recommended: true, cepa: "Active" },
      { country: "New Zealand", exportVolume: "490K MT", transitToUAE: "16-20 days", currentSupply: 9, cepa: "In Progress" },
    ],
  },

  // 7 — Dairy / Milk Powder
  "7": {
    productName: "Dairy / Milk Powder",
    productKey: "product.dairy",
    hsCode: "0402",
    perishable: true,
    currentSource: { country: "New Zealand", percent: 32, cepa: "In Progress" },
    suppliers: [
      { country: "Netherlands", exportVolume: "1.6M MT", transitToUAE: "14-18 days", currentSupply: 24, recommended: true, cepa: "In Progress" },
      { country: "Australia", exportVolume: "820K MT", transitToUAE: "12-16 days", currentSupply: 14, cepa: "Active" },
      { country: "India", exportVolume: "710K MT", transitToUAE: "3-5 days", currentSupply: 11, cepa: "Active" },
    ],
  },

  // 8 — Tea
  "8": {
    productName: "Tea",
    productKey: "product.tea",
    hsCode: "9002",
    perishable: false,
    currentSource: { country: "Sri Lanka", percent: 48, cepa: "Active" },
    suppliers: [
      { country: "India", exportVolume: "240K MT", transitToUAE: "3-5 days", currentSupply: 28, recommended: true, cepa: "Active" },
      { country: "Kenya", exportVolume: "490K MT", transitToUAE: "6-8 days", currentSupply: 18, cepa: "None" },
      { country: "Vietnam", exportVolume: "130K MT", transitToUAE: "8-10 days", currentSupply: 6, cepa: "In Progress" },
    ],
  },
};

/** Look up a product's supply data by id, falling back to Rice ("1"). */
export function getSupplierData(productId: string): ProductSupplyData {
  return SUPPLIER_DATA[productId] ?? SUPPLIER_DATA["1"];
}
