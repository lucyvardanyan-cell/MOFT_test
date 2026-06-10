/**
 * ────────────────────────────────────────────────────────────────────────────
 *  api/tradeKpi.ts — TradeKPI data accessors
 *
 *  Backend integration seam for the TradeKPI use-case (sister to risks.ts and
 *  dependencies.ts). Today returns mock JSON; replace each function body with
 *  `apiFetch<T>(...)` when wiring the backend.
 *
 *  Companion docs:
 *    • handover/INTEGRATION_GUIDE.md  (step-by-step swap)
 * ────────────────────────────────────────────────────────────────────────────
 */
import annualJson from "../mock/tradeKpi/annual-trade.json";
import monthlyJson from "../mock/tradeKpi/monthly-trade.json";
import monthly2023Json from "../mock/tradeKpi/monthly-trade-2023.json";
import cepaJson from "../mock/tradeKpi/cepa-partners.json";
import partnersJson from "../mock/tradeKpi/trading-partners.json";
import commoditiesJson from "../mock/tradeKpi/commodities.json";

/* ── Types ─────────────────────────────────────────────────────────────── */

/** One year's worth of UAE trade values, in billions of AED. */
export interface AnnualTradeRow {
  year: number;
  totalTrade: number;
  totalExports: number;
  reExports: number;
  imports: number;
}

/** One month of UAE trade values for the current year, in billions of AED. */
export interface MonthlyTradeRow {
  /** Month number (1-12). The UI formats this as "Jan", "Feb", … */
  month: number;
  totalTrade: number;
  /** Non-oil exports — the metric the Monthly tab shows instead of "Total Exports". */
  nonOilExports: number;
  reExports: number;
  imports: number;
}

/** Trade-agreement classification for a partner card. */
export type TradeAgreementType = "FTA" | "CEPA";

/**
 * CEPA / FTA partner card.
 *
 * Each card shows the partner's trade-agreement classification, when the
 * agreement took effect, the latest year's bilateral trade value, and a
 * 6-year (2019-2024) mini-trend.
 */
export interface CepaPartner {
  country: string;
  /** ISO 3166-1 alpha-2 country code. */
  code: string;
  /** Type of trade agreement in force. Drives the pill label. */
  agreementType: TradeAgreementType;
  /** Display-ready effective date, e.g. "Nov 2023". Format kept loose so
   *  the backend can localize independently of the frontend dictionary. */
  effectiveDate: string;
  /** Bilateral trade value for the current year, in billions of AED. */
  tradeValue2024: number;
  /** Headline growth percentage for the period in {@link growthPeriod}. */
  growthPct: number;
  /** Display-ready comparison window, e.g. "2022 vs 2024". */
  growthPeriod: string;
  /** Six annual trade values, 2019 → 2024, in billions of AED.
   *  Renders as the mini bar chart at the bottom of the card. */
  yearlyTrend: number[];
}

/** One row in the Trading Partners table. */
export interface TradingPartner {
  rank: number;
  country: string;
  code: string;
  totalTrade: number;
  exports: number;
  imports: number;
  growthPct: number;
  /** Percentage of total UAE trade attributable to this partner. */
  share: number;
  /** Optional trade-agreement classification. Drives the CEPA/FTA pill on
   *  the Top Growth Leaders cards. */
  agreementType?: TradeAgreementType;
}

/** Bucket assignment used by the "Opportunity Spotlight" panel. */
export type CommodityBucket = "sweetSpot" | "emerging";

/** One row in the Stats by Commodity table. */
export interface CommodityRow {
  rank: number;
  /** HS chapter or chapter range, e.g. "27" or "84-85". */
  hsChapter: string;
  category: string;
  totalTrade: number;
  exports: number;
  /** Re-exports portion of the headline `exports`. The Growth Analysis chart
   *  uses both metrics, so they're separated. Backend can derive
   *  `reExports = totalReExports for this chapter`. */
  reExports: number;
  imports: number;
  /** Year-on-year growth %. */
  growthPct: number;
  /** Three-year compounded annual growth rate %. Drives the "Fastest Growing
   *  Category" KPI and the Growth Comparison chart. */
  growth3yrCagr: number;
  share: number;
  /** Optional strategic-opportunity tag. When set, the row also appears in
   *  the Opportunity Spotlight panel on the Stats by Commodity sub-tab. */
  bucket?: CommodityBucket;
}

/* ── Accessors ─────────────────────────────────────────────────────────── */

/**
 * Annual UAE trade evolution, 2010-2024.
 * @integration  GET /trade-kpi/annual → AnnualTradeRow[]
 */
export function getAnnualTrade(): AnnualTradeRow[] {
  return annualJson as AnnualTradeRow[];
}

/**
 * Monthly UAE trade values for the current year (2024).
 * @integration  GET /trade-kpi/monthly?year={year} → MonthlyTradeRow[]
 */
export function getMonthlyTrade(): MonthlyTradeRow[] {
  return monthlyJson as MonthlyTradeRow[];
}

/**
 * Monthly UAE trade values for the prior year (2023). Used as the
 * year-over-year baseline by the Monthly Trade Trends charts.
 * @integration  GET /trade-kpi/monthly?year=2023 → MonthlyTradeRow[]
 */
export function getMonthlyTrade2023(): MonthlyTradeRow[] {
  return monthly2023Json as MonthlyTradeRow[];
}

/**
 * CEPA partner countries with mini trends.
 * @integration  GET /trade-kpi/cepa-partners → CepaPartner[]
 */
export function getCepaPartners(): CepaPartner[] {
  return cepaJson as CepaPartner[];
}

/**
 * Top trading partners for the Trading Partners sub-tab table.
 * @integration  GET /trade-kpi/trading-partners?limit=20 → TradingPartner[]
 */
export function getTradingPartners(): TradingPartner[] {
  return partnersJson as TradingPartner[];
}

/**
 * Headline overview metrics for the Trading Partners sub-tab — drives the
 * three KPI cards at the top (Trading Partners count, Top Partner, Avg
 * Growth) without each consuming view having to re-derive them.
 *
 * `totalCountries` is the global partner count UAE trades with at any
 * volume — a static reference figure separate from the size of the
 * `getTradingPartners()` index (which is just the top tracked partners).
 *
 * @integration  GET /trade-kpi/trading-partners/overview → typeof return
 */
export function getTradingPartnersOverview(): {
  totalCountries: number;
  topPartner: TradingPartner;
  avgGrowthPct: number;
  trackedPartnerCount: number;
} {
  const partners = getTradingPartners();
  // Highest single-country bilateral trade value drives the "Top Partner" card.
  const topPartner = partners.reduce((best, p) => (p.totalTrade > best.totalTrade ? p : best), partners[0]);
  const avgGrowthPct = Math.round((partners.reduce((sum, p) => sum + p.growthPct, 0) / partners.length) * 10) / 10;
  return {
    // Static reference: the UAE trades with roughly this many countries
    // worldwide. Backend should derive from the trade ledger, not the
    // tracked-partners list. 254 is a plausible global trade footprint.
    totalCountries: 254,
    topPartner,
    avgGrowthPct,
    trackedPartnerCount: partners.length,
  };
}

/**
 * Trade by commodity (HS chapter) for the Stats by Commodity sub-tab.
 * @integration  GET /trade-kpi/commodities → CommodityRow[]
 */
export function getCommodities(): CommodityRow[] {
  return commoditiesJson as CommodityRow[];
}

/**
 * Headline overview metrics for the Trade by Commodity sub-tab — drives the
 * three KPI cards at the top (Top Export Commodity, Top Import Commodity,
 * Fastest Growing Category) plus the Opportunity Spotlight panel.
 *
 * @integration  GET /trade-kpi/commodities/overview → typeof return
 */
export function getCommoditiesOverview(): {
  topExport: CommodityRow;
  topImport: CommodityRow;
  fastestGrowing: CommodityRow;
  sweetSpot: CommodityRow[];
  emerging: CommodityRow[];
} {
  const rows = getCommodities();
  // Highest single-row exports / imports / 3-year CAGR drive the three KPI cards.
  const topExport = rows.reduce((best, r) => (r.exports > best.exports ? r : best), rows[0]);
  const topImport = rows.reduce((best, r) => (r.imports > best.imports ? r : best), rows[0]);
  const fastestGrowing = rows.reduce((best, r) => (r.growth3yrCagr > best.growth3yrCagr ? r : best), rows[0]);
  return {
    topExport,
    topImport,
    fastestGrowing,
    sweetSpot: rows.filter((r) => r.bucket === "sweetSpot"),
    emerging: rows.filter((r) => r.bucket === "emerging"),
  };
}

/* ── Derived KPIs ──────────────────────────────────────────────────────── */

/**
 * Headline KPIs for the Trade Stats sub-tab — derived from the latest year
 * in the annual series so the cards stay in sync with the underlying data.
 */
export function getLatestKpis(): {
  year: number;
  totalTrade: number;
  totalExports: number;
  reExports: number;
  imports: number;
  totalTradeYoY: number;
  totalExportsYoY: number;
  reExportsYoY: number;
  importsYoY: number;
} {
  const series = getAnnualTrade();
  const latest = series[series.length - 1];
  const prev = series[series.length - 2];
  // Year-over-year percentage change, rounded to one decimal.
  const yoy = (curr: number, last: number) => Math.round(((curr - last) / last) * 1000) / 10;
  return {
    year: latest.year,
    totalTrade: latest.totalTrade,
    totalExports: latest.totalExports,
    reExports: latest.reExports,
    imports: latest.imports,
    totalTradeYoY: yoy(latest.totalTrade, prev.totalTrade),
    totalExportsYoY: yoy(latest.totalExports, prev.totalExports),
    reExportsYoY: yoy(latest.reExports, prev.reExports),
    importsYoY: yoy(latest.imports, prev.imports),
  };
}
