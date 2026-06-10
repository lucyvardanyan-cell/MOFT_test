/**
 * ────────────────────────────────────────────────────────────────────────────
 *  TradeOverview — TradeKPI use-case landing page.
 *
 *  Three sub-tabs:
 *    1. Trade Stats        — AI banner + 4 KPI cards + 8 annual/monthly bar
 *                            charts + CEPA partner country cards
 *    2. Trading Partners   — KPI card + horizontal bar chart + leadership
 *                            highlight + a complete top-16 table with search
 *    3. Stats by Commodity — 4 horizontal bar charts + complete HS-chapter
 *                            breakdown table
 *
 *  All charts are real Recharts components driven by the JSON mocks under
 *  /src/app/data/mock/tradeKpi/*.json (accessed via /src/app/data/api/tradeKpi.ts).
 *  Numbers are plausible synthetic values — see DATA_MODELS.md for the
 *  backend contract.
 *
 *  Layout fidelity to Figma 496:7550 — page chrome (sidebar, header) is
 *  rendered by App.tsx; this component owns the body below the page title.
 * ────────────────────────────────────────────────────────────────────────────
 */
import { useMemo, useRef, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  LabelList,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Sparkles, TrendingUp, TrendingDown, Search, Globe, ArrowUpRight, ArrowUpFromLine, ArrowDownToLine, Repeat, Download, Award } from "lucide-react";
import { useT, useLanguage } from "../context/LanguageContext";
import {
  getAnnualTrade,
  getMonthlyTrade,
  getMonthlyTrade2023,
  getCepaPartners,
  getTradingPartners,
  getTradingPartnersOverview,
  getCommodities,
  getCommoditiesOverview,
  getLatestKpis,
} from "../data/api/tradeKpi";
import type { TranslationKey } from "../data/translations";
import { ChartDownloadButton } from "../components/ChartDownloadButton";
import type { ChartColumn } from "../lib/chartDownload";

/* ── Visual primitives ───────────────────────────────────────────────── */

/** Brand chart palette — kept in sync with the platform's accent colors. */
const CHART_COLORS = {
  primary: "#8cb2c4",   // brand blue — totals
  exports: "#c39136",   // brand gold — exports
  reExports: "#e1c89b", // soft gold — re-exports
  imports: "#7797a7",   // muted blue — imports
  growthUp: "#1ea672",
  growthDown: "#cd4747",
} as const;

/**
 * Warm muted brown used for the annual trend chart titles + axis labels.
 * Matches the trend-line tone so the per-chart card reads as a single
 * cohesive palette (instead of bright gold competing with the bars).
 * Single source of truth — referenced by every annual-trend card.
 */
const TITLE_COLOR = "#9c8c64";

/** Format a number as "N.NB AED" or "N.NM AED" depending on size. */
function formatBillionAed(value: number, t: ReturnType<typeof useT>): string {
  // Values come in as billions already.
  return `${value.toFixed(1)} ${t("tradeKpi.unit.aedBillion")}`;
}

/** Color the YoY delta green when positive, red when negative.
 *  Kept for the existing CEPA partner card pattern (sentence form). */
function YoYDelta({ pct }: { pct: number }) {
  const t = useT();
  const isUp = pct >= 0;
  const Icon = isUp ? TrendingUp : TrendingDown;
  const color = isUp ? CHART_COLORS.growthUp : CHART_COLORS.growthDown;
  return (
    <span
      className="inline-flex items-center gap-[4px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px]"
      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color }}
    >
      <Icon size={12} />
      {isUp
        ? t("tradeKpi.yoy.up", { n: pct.toFixed(1) })
        : t("tradeKpi.yoy.down", { n: pct.toFixed(1) })}
    </span>
  );
}

/** Headline KPI card. Top row: small icon + title. Big value. Then a tiny
 *  arrow + % with a "YoY Growth (prev vs curr)" subtitle below — matches
 *  Figma node 781:6798. */
function KpiCard({
  title,
  value,
  yoy,
  year,
  icon: IconComponent,
}: {
  title: string;
  value: number;
  yoy: number;
  /** Latest year (current value); subtitle becomes "YoY Growth (year vs year-1)". */
  year: number;
  /** Lucide icon component shown at the top-left of the card. */
  icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;
}) {
  const t = useT();
  const isUp = yoy >= 0;
  const Arrow = isUp ? TrendingUp : TrendingDown;
  const deltaColor = isUp ? CHART_COLORS.growthUp : CHART_COLORS.growthDown;
  return (
    <div className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[8px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
      {/* Title row — icon + label */}
      <div className="flex items-center gap-[8px]">
        <IconComponent size={16} className="text-[#6f6e6f] shrink-0" strokeWidth={1.8} aria-hidden />
        <p
          className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {title}
        </p>
      </div>
      {/* Big value */}
      <p
        className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[24px] text-[#353434] leading-[1.2]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        {formatBillionAed(value, t)}
      </p>
      {/* Arrow + % (one line), then YoY subtitle (second line) */}
      <div className="flex flex-col gap-[2px]">
        <span
          className="inline-flex items-center gap-[3px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: deltaColor }}
        >
          <Arrow size={12} />
          {Math.abs(yoy).toFixed(1)}%
        </span>
        <p
          className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[11px] text-[#8f8f8f]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {t("tradeKpi.kpi.yoyLine", { prev: String(year), curr: String(year - 1) })}
        </p>
      </div>
    </div>
  );
}

/** Card frame used by each of the 8 main charts. */
function ChartCard({
  title,
  accent,
  children,
}: {
  title: string;
  accent?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[12px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
      <div className="flex items-center gap-[8px]">
        {accent && <span aria-hidden="true" className="size-[8px] rounded-full" style={{ backgroundColor: accent }} />}
        <p
          className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {title}
        </p>
      </div>
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">{children as React.ReactElement}</ResponsiveContainer>
      </div>
    </div>
  );
}

/**
 * Richer card variant used by the Trade Flow Breakdown by Activity section.
 *
 * Mirrors the Figma redesign:
 *   ┌────────────────────────────────────────────────┐
 *   │ [icon]  Top 10 Export Categories     [download]│
 *   │         Highest value exports by product type   │
 *   │                                                 │
 *   │  Exports                                        │
 *   │  [── chart ───────────────────────────]         │
 *   │                                                 │
 *   │             • Export Value (B AED)              │
 *   └────────────────────────────────────────────────┘
 *
 * The inner gold label + bottom legend match the Annual Trend cards on the
 * Trade Stats sub-tab so the visual language stays consistent.
 */
function FlowChartCard<TRow>({
  icon,
  title,
  subtitle,
  innerLabel,
  legendLabel,
  legendColor,
  downloadRows,
  downloadColumns,
  children,
}: {
  icon?: React.ReactNode;
  title: string;
  subtitle: string;
  innerLabel: string;
  legendLabel: string;
  legendColor: string;
  /** Rows handed to the download flow for the PDF/CSV data table. */
  downloadRows: TRow[];
  /** Column definitions for the PDF/CSV data table. */
  downloadColumns: ChartColumn<TRow>[];
  children: React.ReactNode;
}) {
  // Stable ref on the chart wrapper — ChartDownloadButton queries the live
  // <svg> at click time so the export reflects the current state.
  const chartRef = useRef<HTMLDivElement>(null);
  return (
    <div className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[10px] min-w-0 transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
      {/* Header row — icon + title/subtitle stack on the start, download on the end. */}
      <div className="flex items-start justify-between gap-[12px]">
        <div className="flex items-start gap-[10px] min-w-0">
          {icon && (
            <span
              aria-hidden="true"
              className="shrink-0 size-[28px] rounded-[8px] border border-[#e0d6bd] flex items-center justify-center text-[#6f6e6f] bg-white/40"
            >
              {icon}
            </span>
          )}
          <div className="flex flex-col gap-[2px] min-w-0">
            <p
              className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434] leading-[1.25]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {title}
            </p>
            <p
              className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#6f6e6f] leading-[1.4]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {subtitle}
            </p>
          </div>
        </div>
        <ChartDownloadButton
          title={title}
          subtitle={subtitle}
          innerLabel={innerLabel}
          chartContainerRef={chartRef}
          rows={downloadRows}
          columns={downloadColumns}
        />
      </div>
      {/* Inner gold label — matches the Annual Trend / Growth Comparison label tone. */}
      <p
        className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] mt-[2px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: TITLE_COLOR }}
      >
        {innerLabel}
      </p>
      {/* Chart body. */}
      <div ref={chartRef} className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">{children as React.ReactElement}</ResponsiveContainer>
      </div>
      {/* Manual legend — single coloured dot + label, centered. */}
      <div
        className="flex items-center justify-center gap-[8px] text-[11px] text-[#6f6e6f] font-['Noto_Sans:Regular',sans-serif] pt-[2px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <span aria-hidden="true" className="size-[8px] rounded-[2px]" style={{ backgroundColor: legendColor }} />
        {legendLabel}
      </div>
    </div>
  );
}

/* ── Annual trend chart (per-metric, dual-axis bar + line) ──────────── */

type AnnualMetric = "totalTrade" | "totalExports" | "reExports" | "imports";

interface AnnualTrendRow {
  year: number;
  value: number;
  /** YoY change vs the prior year (percent, one decimal). */
  yoyPct: number;
}

/**
 * Build the 2019-2024 value + YoY trend for a single metric.
 * Uses 2018 as the baseline to compute the 2019 YoY%, so the source data
 * file must include 2018 (it does — annual-trade.json covers 2010-2024).
 */
function computeAnnualTrend(metric: AnnualMetric): AnnualTrendRow[] {
  const annual = getAnnualTrade();
  const years = [2019, 2020, 2021, 2022, 2023, 2024];
  return years.map((year) => {
    const row = annual.find((r) => r.year === year)!;
    const prev = annual.find((r) => r.year === year - 1)!;
    const value = row[metric];
    const prevVal = prev[metric];
    const yoyPct = Math.round(((value - prevVal) / prevVal) * 1000) / 10;
    return { year, value, yoyPct };
  });
}

interface AnnualTrendChartProps {
  /** Localized chart title — e.g. "Total Exports". */
  title: string;
  /** Which annual metric to plot. */
  metric: AnnualMetric;
  /** Solid color for the bars; reused for the legend dot. */
  barColor: string;
  /** Stroke color for the YoY trend line (all 4 charts share a tone in
   *  the design, but exposed per-chart for flexibility). */
  lineColor: string;
}

/**
 * Single-metric annual trend card — bar + line ComposedChart with dual
 * Y-axes, a green/red YoY % pill above each bar, a value caption beneath
 * the pill, dashed cream gridlines, and a custom 2-item legend at the
 * bottom. Matches Figma node 781:6798's "Annual Trade Evolution" section.
 */
function AnnualTrendChart({ title, metric, barColor, lineColor }: AnnualTrendChartProps) {
  const t = useT();
  const data = useMemo(() => computeAnnualTrend(metric), [metric]);
  const valueUnit = t("tradeKpi.unit.billionsAed");
  const growthLabel = t("tradeKpi.legend.yoyGrowth");
  const chartRef = useRef<HTMLDivElement>(null);
  // Columns for the download flow — year + value + YoY %.
  const downloadCols = useMemo<ChartColumn<AnnualTrendRow>[]>(() => [
    { header: t("tradeKpi.col.year"),                                       format: (r) => String(r.year) },
    { header: `${title} (${valueUnit})`,                       align: "end", format: (r) => `${r.value.toFixed(1)} B AED` },
    { header: t("tradeKpi.legend.yoyGrowth"),                  align: "end", format: (r) => `${r.yoyPct >= 0 ? "+" : ""}${r.yoyPct.toFixed(1)}%` },
  ], [t, title, valueUnit]);

  // Per-bar label content: a pill (green if +, red if -) with the YoY%
  // and the absolute value caption beneath. Recharts passes (x, y) of the
  // top of the bar; we offset upward to clear the bar top.
  const PillLabelContent = (props: {
    x?: number;
    y?: number;
    width?: number;
    index?: number;
  }) => {
    const { x = 0, y = 0, width = 0, index } = props;
    if (index == null || index >= data.length) return null;
    const row = data[index];
    const isPositive = row.yoyPct >= 0;
    const fmtPct = `${isPositive ? "+" : ""}${row.yoyPct.toFixed(1)}%`;
    const fmtVal = `${Math.round(row.value)}B AED`;
    const pillBg = isPositive ? "#d8e9d8" : "#fcd9d9";
    const pillText = isPositive ? "#3a9d4f" : "#cd4747";
    const cx = x + width / 2;
    const pillW = 50;
    const pillH = 18;
    return (
      <g>
        <rect
          x={cx - pillW / 2}
          y={y - 44}
          width={pillW}
          height={pillH}
          rx={9}
          ry={9}
          fill={pillBg}
        />
        <text x={cx} y={y - 31} textAnchor="middle" fontSize={10} fontWeight={600} fill={pillText}>
          {fmtPct}
        </text>
        <text x={cx} y={y - 12} textAnchor="middle" fontSize={10} fill="#6f6e6f">
          {fmtVal}
        </text>
      </g>
    );
  };

  return (
    <div
      className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[12px] min-w-0 transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]"
      // Matches the design's subtle warm-tan outline.
    >
      {/* Card header — title (start) + download icon (end). The title color
          mirrors the trend-line / axis-label tone (warm muted brown) so the
          whole card reads as a single soft palette. */}
      <div className="flex items-center justify-between">
        <p
          className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: TITLE_COLOR }}
        >
          {title}
        </p>
        <ChartDownloadButton
          title={title}
          subtitle={`${title} ${valueUnit} · 2019-2024`}
          innerLabel={title}
          chartContainerRef={chartRef}
          rows={data}
          columns={downloadCols}
        />
      </div>
      {/* Chart body. Margins are intentionally generous on top (room for the
          YoY pill labels) and slimmed on the sides; explicit YAxis widths
          below pin each side independently of the tick-label string length
          so all four charts plot at the same x position. */}
      <div ref={chartRef} className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 50, right: 8, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="5 5" stroke="#e8d8a0" />
            <XAxis
              dataKey="year"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6f6e6f", fontSize: 11 }}
            />
            <YAxis
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6f6e6f", fontSize: 10 }}
              // Fixed width — keeps the plotted area left-aligned across all
              // four charts regardless of whether the largest tick is "900"
              // (Imports) or "1500" (Total Trade).
              width={70}
              label={{
                value: `${title} (${valueUnit})`,
                angle: -90,
                position: "insideLeft",
                offset: 10,
                style: { fill: TITLE_COLOR, fontSize: 10, fontWeight: 500, textAnchor: "middle" },
              }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6f6e6f", fontSize: 10 }}
              width={56}
              label={{
                value: t("tradeKpi.axis.growthPct"),
                angle: 90,
                position: "insideRight",
                offset: 5,
                style: { fill: TITLE_COLOR, fontSize: 10, fontWeight: 500, textAnchor: "middle" },
              }}
            />
            <Tooltip
              cursor={false}
              contentStyle={{ borderRadius: 8, border: "1px solid #e0e0e0", fontSize: 12 }}
            />
            <Bar
              yAxisId="left"
              dataKey="value"
              fill={barColor}
              radius={[4, 4, 0, 0]}
              barSize={26}
              isAnimationActive={false}
            >
              <LabelList content={PillLabelContent as React.ComponentType<unknown>} />
            </Bar>
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="yoyPct"
              stroke={lineColor}
              strokeWidth={2}
              dot={{ fill: lineColor, r: 3 }}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      {/* Manual legend — Recharts' built-in Legend doesn't match the design's
          "— line · ● dot" treatment cleanly. */}
      <div
        className="flex items-center justify-center gap-[24px] text-[11px] text-[#6f6e6f] font-['Noto_Sans:Regular',sans-serif] pt-[4px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <span className="flex items-center gap-[6px]">
          <span aria-hidden="true" className="w-[16px] h-[2px] rounded-full" style={{ backgroundColor: lineColor }} />
          {growthLabel}
        </span>
        <span className="flex items-center gap-[6px]">
          <span aria-hidden="true" className="size-[8px] rounded-full" style={{ backgroundColor: barColor }} />
          {title} ({valueUnit})
        </span>
      </div>
    </div>
  );
}

/* ── Monthly trend chart (per-metric, dual-axis bar + line) ─────────── */

type MonthlyMetric = "totalTrade" | "nonOilExports" | "reExports" | "imports";

interface MonthlyTrendRow {
  month: number;
  /** Display label, e.g. "01/2024". Pre-computed to avoid recharts XAxis
   *  reformatting and to make RTL output deterministic. */
  label: string;
  value: number;
  /** YoY change vs the same month in 2023 (percent, one decimal). */
  yoyPct: number;
}

/**
 * Build the 12-month 2024 value + YoY trend for a single metric.
 * Uses the matching month in 2023 as the baseline for each row.
 */
function computeMonthlyTrend(metric: MonthlyMetric): MonthlyTrendRow[] {
  const m2024 = getMonthlyTrade();
  const m2023 = getMonthlyTrade2023();
  return m2024.map((row, idx) => {
    const value = row[metric];
    const prev = m2023[idx][metric];
    const yoyPct = Math.round(((value - prev) / prev) * 1000) / 10;
    return {
      month: row.month,
      label: `${String(row.month).padStart(2, "0")}/2024`,
      value,
      yoyPct,
    };
  });
}

interface MonthlyTrendChartProps {
  title: string;
  metric: MonthlyMetric;
  barColor: string;
  lineColor: string;
}

/**
 * 12-month bar + line ComposedChart card. Same visual treatment as
 * AnnualTrendChart but adapted for 12 narrower bars with rotated X-axis
 * labels and shorter YoY pills so everything fits in the same card width.
 */
function MonthlyTrendChart({ title, metric, barColor, lineColor }: MonthlyTrendChartProps) {
  const t = useT();
  const data = useMemo(() => computeMonthlyTrend(metric), [metric]);
  const valueUnit = t("tradeKpi.unit.billionsAed");
  const growthLabel = t("tradeKpi.legend.yoyGrowth");
  const chartRef = useRef<HTMLDivElement>(null);
  const downloadCols = useMemo<ChartColumn<MonthlyTrendRow>[]>(() => [
    { header: t("tradeKpi.col.month"),                                      format: (r) => r.label },
    { header: `${title} (${valueUnit})`,                       align: "end", format: (r) => `${r.value.toFixed(1)} B AED` },
    { header: t("tradeKpi.legend.yoyGrowth"),                  align: "end", format: (r) => `${r.yoyPct >= 0 ? "+" : ""}${r.yoyPct.toFixed(1)}%` },
  ], [t, title, valueUnit]);

  // 12 bars need narrower pills; vertical layout the same as annual:
  // green/red percentage on top + value caption beneath, both centered.
  // Sized to fit 12 bars within a single full-width chart (the monthly grid
  // is single-column up to 2xl — see the call site).
  const PillLabelContent = (props: {
    x?: number;
    y?: number;
    width?: number;
    index?: number;
  }) => {
    const { x = 0, y = 0, width = 0, index } = props;
    if (index == null || index >= data.length) return null;
    const row = data[index];
    const isPositive = row.yoyPct >= 0;
    const fmtPct = `${isPositive ? "+" : ""}${row.yoyPct.toFixed(1)}%`;
    const fmtVal = `${Math.round(row.value)}B AED`;
    const pillBg = isPositive ? "#d8e9d8" : "#fcd9d9";
    const pillText = isPositive ? "#3a9d4f" : "#cd4747";
    const cx = x + width / 2;
    const pillW = 38;
    const pillH = 14;
    return (
      <g>
        <rect
          x={cx - pillW / 2}
          y={y - 36}
          width={pillW}
          height={pillH}
          rx={7}
          ry={7}
          fill={pillBg}
        />
        <text x={cx} y={y - 26} textAnchor="middle" fontSize={9} fontWeight={600} fill={pillText}>
          {fmtPct}
        </text>
        <text x={cx} y={y - 12} textAnchor="middle" fontSize={9} fill="#6f6e6f">
          {fmtVal}
        </text>
      </g>
    );
  };

  return (
    <div
      className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[12px] min-w-0 transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]"
    >
      {/* Card header */}
      <div className="flex items-center justify-between">
        <p
          className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: TITLE_COLOR }}
        >
          {title}
        </p>
        <ChartDownloadButton
          title={title}
          subtitle={`${title} ${valueUnit} · 2024 monthly`}
          innerLabel={title}
          chartContainerRef={chartRef}
          rows={data}
          columns={downloadCols}
        />
      </div>
      {/* Chart body. Height bumped a touch + bottom margin reserved for the
          rotated MM/YYYY x-axis labels. */}
      <div ref={chartRef} className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 50, right: 8, left: 0, bottom: 30 }}>
            <CartesianGrid strokeDasharray="5 5" stroke="#e8d8a0" />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              // 12 labels at -30° rotation prevents collisions on narrower viewports.
              tick={{ fill: "#6f6e6f", fontSize: 10 }}
              angle={-30}
              textAnchor="end"
              height={50}
              interval={0}
            />
            <YAxis
              yAxisId="left"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6f6e6f", fontSize: 10 }}
              width={70}
              label={{
                value: `${title} (${valueUnit})`,
                angle: -90,
                position: "insideLeft",
                offset: 10,
                style: { fill: TITLE_COLOR, fontSize: 10, fontWeight: 500, textAnchor: "middle" },
              }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#6f6e6f", fontSize: 10 }}
              width={56}
              label={{
                value: t("tradeKpi.axis.growthPct"),
                angle: 90,
                position: "insideRight",
                offset: 5,
                style: { fill: TITLE_COLOR, fontSize: 10, fontWeight: 500, textAnchor: "middle" },
              }}
            />
            <Tooltip
              cursor={false}
              contentStyle={{ borderRadius: 8, border: "1px solid #e0e0e0", fontSize: 12 }}
            />
            <Bar
              yAxisId="left"
              dataKey="value"
              fill={barColor}
              radius={[3, 3, 0, 0]}
              barSize={16}
              isAnimationActive={false}
            >
              <LabelList content={PillLabelContent as React.ComponentType<unknown>} />
            </Bar>
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="yoyPct"
              stroke={lineColor}
              strokeWidth={2}
              dot={{ fill: lineColor, r: 2.5 }}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      {/* Manual legend — identical to the annual cards. */}
      <div
        className="flex items-center justify-center gap-[24px] text-[11px] text-[#6f6e6f] font-['Noto_Sans:Regular',sans-serif] pt-[4px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <span className="flex items-center gap-[6px]">
          <span aria-hidden="true" className="w-[16px] h-[2px] rounded-full" style={{ backgroundColor: lineColor }} />
          {growthLabel}
        </span>
        <span className="flex items-center gap-[6px]">
          <span aria-hidden="true" className="size-[8px] rounded-full" style={{ backgroundColor: barColor }} />
          {title} ({valueUnit})
        </span>
      </div>
    </div>
  );
}

/* ── Sub-tab: Trade Stats ────────────────────────────────────────────── */

function TradeStatsTab() {
  const t = useT();
  // The annual + monthly charts each fetch their own series via the
  // AnnualTrendChart / MonthlyTrendChart components below. Only KPI-card
  // and CEPA-partner data is loaded here.
  const cepa = useMemo(getCepaPartners, []);
  const kpis = useMemo(getLatestKpis, []);

  return (
    <div className="flex flex-col gap-[16px]">
      {/* Trade Highlights banner — FULL WIDTH at the top (per Figma 781:6798).
          Multi-color brand-gradient stroke with the soft brand-tinted gradient
          fill inside. Implemented with the classic "padding-box + border-box"
          technique: a 1.5px transparent border is filled by the second
          background layer (border-box), and the first background layer
          (padding-box) paints just the interior. Subtle blue drop shadow
          matches the Figma spec. */}
      <div
        className="rounded-[16px] p-[16px] flex gap-[12px] items-start"
        style={{
          // Two-layer background:
          //   1. INNER (padding-box) — near-opaque tinted gradient. Must be
          //      opaque enough to hide the colorful border-box layer behind
          //      it; otherwise the bright stroke bleeds into the interior.
          //      Uses white tinted with brand-color hints so the body text
          //      stays readable while still feeling cream/branded.
          //   2. OUTER (border-box) — the multi-color brand gradient that's
          //      only visible through the 1.5px transparent border.
          background:
            "linear-gradient(111.65deg, rgba(245,250,253,0.95) 3%, rgba(252,247,232,0.95) 42%, rgba(253,247,225,0.95) 78%) padding-box, " +
            "linear-gradient(135deg, #8CB2C4 0%, #7BC4A5 25%, #ECCF7E 50%, #E8B5C5 75%, #8CB2C4 100%) border-box",
          border: "1.5px solid transparent",
          boxShadow: "0px 12px 16px 0px rgba(83,165,201,0.1)",
        }}
      >
        <Sparkles size={18} className="text-[#86c393] shrink-0 mt-[2px]" />
        <div className="flex flex-col gap-[4px] min-w-0">
          <p
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeOverview.ai.label")}
          </p>
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] leading-[1.5] text-[#6f6e6f]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeOverview.ai.body")}
          </p>
        </div>
      </div>

      {/* 4 KPI cards — now full width below the banner, each with its
          per-metric lucide icon in the title row. Non-Oil Exports replaces
          the previous "Total UAE Exports" card to align with the Figma. */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
        <KpiCard
          title={`${t("tradeKpi.card.totalTrade")} ${kpis.year}`}
          value={kpis.totalTrade}
          yoy={kpis.totalTradeYoY}
          year={kpis.year}
          icon={Globe}
        />
        <KpiCard
          title={`${t("tradeKpi.card.nonOilExports")} ${kpis.year}`}
          value={kpis.totalExports}
          yoy={kpis.totalExportsYoY}
          year={kpis.year}
          icon={ArrowUpRight}
        />
        <KpiCard
          title={`${t("tradeKpi.card.reExports")} ${kpis.year}`}
          value={kpis.reExports}
          yoy={kpis.reExportsYoY}
          year={kpis.year}
          icon={Repeat}
        />
        <KpiCard
          title={`${t("tradeKpi.card.imports")} ${kpis.year}`}
          value={kpis.imports}
          yoy={kpis.importsYoY}
          year={kpis.year}
          icon={Download}
        />
      </div>

      {/* Annual section — 2x2 grid of dual-axis trend charts (bar + line)
          with YoY pills per bar. Matches Figma node 781:6798. */}
      <section className="flex flex-col gap-[12px]">
        <div>
          <h2
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.section.annual")}
          </h2>
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f] mt-[2px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.section.annual.sub")}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px]">
          <AnnualTrendChart
            title={t("tradeKpi.chart.totalExports")}
            metric="totalExports"
            barColor="#c79d8a"
            lineColor="#a89878"
          />
          <AnnualTrendChart
            title={t("tradeKpi.card.totalTrade")}
            metric="totalTrade"
            barColor="#d4a574"
            lineColor="#a89878"
          />
          <AnnualTrendChart
            title={t("tradeKpi.card.reExports")}
            metric="reExports"
            barColor="#9ec5d0"
            lineColor="#a89878"
          />
          <AnnualTrendChart
            title={t("tradeKpi.card.imports")}
            metric="imports"
            barColor="#a8a298"
            lineColor="#7a8086"
          />
        </div>
      </section>

      {/* Monthly section — 2x2 grid of 4 bar charts */}
      <section className="flex flex-col gap-[12px]">
        <div>
          <h2
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.section.monthly")}
          </h2>
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f] mt-[2px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.section.monthly.sub")}
          </p>
        </div>
        {/* Monthly charts have 12 bars each — twice as many as the annual
            section's 6. They need much more horizontal room per chart to
            keep the per-bar YoY pills from overlapping. Stay single-column
            up to 2xl (1536px); only at very wide screens do we go 2-col. */}
        <div className="grid grid-cols-1 2xl:grid-cols-2 gap-[16px]">
          <MonthlyTrendChart
            title={t("tradeKpi.card.totalTrade")}
            metric="totalTrade"
            barColor="#d4a574"
            lineColor="#a89878"
          />
          <MonthlyTrendChart
            title={t("tradeKpi.card.nonOilExports")}
            metric="nonOilExports"
            barColor="#c79d8a"
            lineColor="#a89878"
          />
          <MonthlyTrendChart
            title={t("tradeKpi.card.reExports")}
            metric="reExports"
            barColor="#9ec5d0"
            lineColor="#a89878"
          />
          <MonthlyTrendChart
            title={t("tradeKpi.card.imports")}
            metric="imports"
            barColor="#a8a298"
            lineColor="#7a8086"
          />
        </div>
      </section>

      {/* CEPA Partner Countries — 5 mini-trend cards in a single row on wide screens */}
      <section className="flex flex-col gap-[12px]">
        <div>
          <h2
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.section.cepa")}
          </h2>
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f] mt-[2px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.section.cepa.sub")}
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[16px]">
          {cepa.map((p) => {
            // Look up the localized country name; fall back to the raw
            // English string if no dictionary entry exists.
            const countryKey = `country.${p.country.toLowerCase().replace(/\s+/g, "")}` as TranslationKey;
            const localizedName = t(countryKey) === countryKey ? p.country : t(countryKey);
            // Build the [{year, value}] series for the mini 6-bar chart.
            const trendData = p.yearlyTrend.map((v, i) => ({ year: 2019 + i, value: v }));
            const firstYear = 2019;
            const lastYear = 2019 + p.yearlyTrend.length - 1;
            return (
              <div
                key={p.code}
                className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[8px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]"
              >
                {/* Title row — country name (start) + agreement pill (end) */}
                <div className="flex items-start justify-between gap-[8px]">
                  <p
                    className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434]"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    {localizedName}
                  </p>
                  <span
                    className="inline-flex items-center font-['Noto_Sans:Medium',sans-serif] font-medium text-[10px] px-[8px] py-[2px] rounded-[9999px] whitespace-nowrap shrink-0"
                    style={{
                      fontVariationSettings: "'CTGR' 0, 'wdth' 100",
                      backgroundColor: "#f4ebd6",
                      color: "#c39136",
                    }}
                  >
                    {p.agreementType}
                  </span>
                </div>
                {/* Effective date subtext */}
                <p
                  className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[11px] text-[#919396]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {t("tradeKpi.cepa.effective", { type: p.agreementType, date: p.effectiveDate })}
                </p>
                {/* Big value */}
                <p
                  className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[22px] text-[#353434] leading-[1.1] mt-[2px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {formatBillionAed(p.tradeValue2024, t)}
                </p>
                {/* Growth: green/red arrow + percentage (big) + period (small grey) */}
                <div className="flex items-baseline gap-[6px]">
                  <span
                    className="inline-flex items-center gap-[3px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px]"
                    style={{
                      fontVariationSettings: "'CTGR' 0, 'wdth' 100",
                      color: p.growthPct >= 0 ? CHART_COLORS.growthUp : CHART_COLORS.growthDown,
                    }}
                  >
                    {p.growthPct >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {`${p.growthPct >= 0 ? "+" : ""}${p.growthPct.toFixed(1)}%`}
                  </span>
                  <span
                    className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[11px] text-[#8f8f8f]"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    {p.growthPeriod}
                  </span>
                </div>
                {/* Mini 6-bar yearly chart — slim bars matching the design.
                    All bars in soft tan; last bar (current year) sits in a
                    deeper olive-gold tone to draw the eye to "now". */}
                <div className="h-[64px] w-full mt-[4px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={trendData} margin={{ top: 4, right: 2, left: 2, bottom: 2 }}>
                      <Bar dataKey="value" radius={[2, 2, 0, 0]} barSize={8} isAnimationActive={false}>
                        {trendData.map((_, idx) => (
                          <Cell
                            key={`cell-${idx}`}
                            fill={idx === trendData.length - 1 ? "#b89870" : "#dac8a0"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                {/* Year labels under the bars — only first + last */}
                <div
                  className="flex items-center justify-between text-[10px] text-[#919396] font-['Noto_Sans:Regular',sans-serif]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <span>{firstYear}</span>
                  <span>{lastYear}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/* ── Sub-tab: Trading Partners ───────────────────────────────────────── */

/** Background tint for the ranking badge on a Top Growth Leader card.
 *  Top 3 use medal-tone gradients (gold/silver/bronze); 4+ falls back to
 *  a neutral grey so the eye still settles on the podium positions. */
function badgeColor(rank: number): string {
  if (rank === 1) return "#c39136"; // gold
  if (rank === 2) return "#a8b2bc"; // silver
  if (rank === 3) return "#8a6638"; // bronze
  return "#a8a298";                 // neutral grey for ranks 4-8
}

/** Single "Top Growth Leader" card. Two-row layout: badge + growth pill,
 *  then country + optional CEPA pill, then the trade value. */
function LeaderCard({
  rank,
  partner,
}: {
  rank: number;
  partner: TradingPartner;
}) {
  const t = useT();
  const isPositive = partner.growthPct >= 0;
  return (
    <div className="bg-white/50 rounded-[12px] p-[14px] flex flex-col gap-[8px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
      {/* Top row — ranking badge (start) + green/red growth pill (end) */}
      <div className="flex items-start justify-between">
        <span
          aria-hidden="true"
          className="flex items-center justify-center text-white text-[10px] font-['Noto_Sans:Medium',sans-serif] font-medium w-[28px] h-[22px] rounded-[6px]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", backgroundColor: badgeColor(rank) }}
        >
          {String(rank).padStart(2, "0")}
        </span>
        <span
          className="inline-flex items-center font-['Noto_Sans:Medium',sans-serif] font-medium text-[11px] px-[8px] py-[2px] rounded-[9999px] whitespace-nowrap"
          style={{
            fontVariationSettings: "'CTGR' 0, 'wdth' 100",
            backgroundColor: isPositive ? "#d8e9d8" : "#fcd9d9",
            color: isPositive ? "#3a9d4f" : "#cd4747",
          }}
        >
          {`${isPositive ? "+" : ""}${partner.growthPct.toFixed(1)}%`}
        </span>
      </div>
      {/* Country name + optional CEPA/FTA pill */}
      <div className="flex items-center gap-[6px] flex-wrap">
        <p
          className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434] leading-[1.2]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {partner.country}
        </p>
        {partner.agreementType && (
          <span
            className="inline-flex items-center font-['Noto_Sans:Medium',sans-serif] font-medium text-[10px] px-[8px] py-[2px] rounded-[9999px] whitespace-nowrap"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", backgroundColor: "#f4ebd6", color: "#c39136" }}
          >
            {partner.agreementType}
          </span>
        )}
      </div>
      {/* Trade value, AED prefix per design */}
      <p
        className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        AED {partner.totalTrade.toFixed(1)}B
      </p>
    </div>
  );
}

function TradingPartnersTab() {
  const t = useT();
  const partners = useMemo(getTradingPartners, []);
  const overview = useMemo(getTradingPartnersOverview, []);
  const [search, setSearch] = useState("");

  // Top 10 sorted by trade value — drives the horizontal bar chart.
  const topTen = useMemo(
    () => [...partners].sort((a, b) => b.totalTrade - a.totalTrade).slice(0, 10),
    [partners],
  );
  // Chart ref + column definitions for the Trading Partners download flow.
  const partnersChartRef = useRef<HTMLDivElement>(null);
  const partnersCols = useMemo<ChartColumn<ReturnType<typeof getTradingPartners>[number]>[]>(() => [
    { header: t("tradeKpi.col.rank"),     format: (_r, i) => String(i + 1) },
    { header: t("tradeKpi.col.country"),  format: (r) => r.country },
    { header: t("tradeKpi.col.totalTrade"), align: "end", format: (r) => formatBillionAed(r.totalTrade, t) },
    { header: t("tradeKpi.col.exports"),    align: "end", format: (r) => formatBillionAed(r.exports, t) },
    { header: t("tradeKpi.col.imports"),    align: "end", format: (r) => formatBillionAed(r.imports, t) },
    { header: t("tradeKpi.col.growth"),     align: "end", format: (r) => `${r.growthPct >= 0 ? "+" : ""}${r.growthPct.toFixed(1)}%` },
    { header: t("tradeKpi.col.share"),      align: "end", format: (r) => `${r.share.toFixed(1)}%` },
  ], [t]);
  // Top 8 sorted by YoY growth % — drives the Top Growth Leaders panel.
  const topGrowth = useMemo(
    () => [...partners].sort((a, b) => b.growthPct - a.growthPct).slice(0, 8),
    [partners],
  );

  const filtered = useMemo(() => {
    if (!search.trim()) return partners;
    const q = search.trim().toLowerCase();
    return partners.filter((p) =>
      p.country.toLowerCase().includes(q) || p.code.toLowerCase().includes(q),
    );
  }, [partners, search]);

  return (
    <div className="flex flex-col gap-[24px]">
      {/* TOP LAYOUT — two columns. LEFT: 3 KPI cards + horizontal chart.
          RIGHT: "Top Growth Leaders" panel with 8 leader cards. */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px]">
        {/* LEFT COLUMN */}
        <div className="flex flex-col gap-[16px]">
          {/* 3 KPI cards in a row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px]">
            {/* Card 1 — Trading Partners count */}
            <div className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[8px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
              <p
                className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradingPartners.kpi.count.title")}
              </p>
              <p
                className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[28px] text-[#353434] leading-[1.1]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {overview.totalCountries}
              </p>
              <p
                className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[11px] text-[#8f8f8f]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradingPartners.kpi.count.sub")}
              </p>
            </div>
            {/* Card 2 — Top Partner */}
            <div className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[8px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
              <p
                className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradingPartners.kpi.top.title")}
              </p>
              <p
                className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[24px] text-[#353434] leading-[1.1] truncate"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {overview.topPartner.country}
              </p>
              <p
                className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[11px] text-[#8f8f8f]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradingPartners.kpi.top.sub", { value: `${overview.topPartner.totalTrade.toFixed(1)}B` })}
              </p>
            </div>
            {/* Card 3 — Average Growth */}
            <div className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[8px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
              <p
                className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradingPartners.kpi.avg.title")}
              </p>
              <p
                className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[28px] leading-[1.1]"
                style={{
                  fontVariationSettings: "'CTGR' 0, 'wdth' 100",
                  color: overview.avgGrowthPct >= 0 ? CHART_COLORS.growthUp : CHART_COLORS.growthDown,
                }}
              >
                {`${overview.avgGrowthPct >= 0 ? "+" : ""}${overview.avgGrowthPct.toFixed(1)}%`}
              </p>
              <p
                className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[11px] text-[#8f8f8f]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradingPartners.kpi.avg.sub", { n: overview.trackedPartnerCount })}
              </p>
            </div>
          </div>
          {/* Horizontal bar chart — tan bars per design, download icon top-right,
              section subhead, and a manual legend at the bottom. Natural
              (non-flex) height so the chart card stays compact and its bottom
              aligns with the Top Growth Leaders panel's bottom — see the
              chart-body height below for the controlling value. */}
          <div className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[10px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-[2px]">
                <p
                  className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {t("tradeKpi.partners.chartTitle")}
                </p>
                <p
                  className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#6f6e6f]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {t("tradeKpi.partners.chartSub")}
                </p>
              </div>
              <ChartDownloadButton
                title={t("tradeKpi.partners.chartTitle")}
                subtitle={t("tradeKpi.partners.chartSub")}
                innerLabel={t("tradeKpi.partners.chartLabel")}
                chartContainerRef={partnersChartRef}
                rows={topTen}
                columns={partnersCols}
              />
            </div>
            {/* "Top Partners" tan subhead */}
            <p
              className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] mt-[4px]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: TITLE_COLOR }}
            >
              {t("tradeKpi.partners.chartLabel")}
            </p>
            {/* Fixed 230px body — tuned so the chart card's total height
                (chrome ~140 + body 230 = 370) plus the KPI row above (~120)
                equals the right column total (leaders header ~50 + 4 cards
                grid ~450 = 500). Result: chart-card bottom ≈ leaders-grid
                bottom at typical desktop viewports. */}
            <div ref={partnersChartRef} className="h-[230px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topTen} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="4 4" stroke="#e8d8a0" horizontal={false} />
                  <XAxis
                    type="number"
                    tick={{ fill: "#6f6e6f", fontSize: 10 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${v.toFixed(1)}B AED`}
                  />
                  <YAxis
                    dataKey="country"
                    type="category"
                    tick={{ fill: "#353434", fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                    width={180}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(218,200,160,0.15)" }}
                    contentStyle={{ borderRadius: 8, border: "1px solid #e0e0e0", fontSize: 12 }}
                    formatter={(value: number) => [`${value.toFixed(1)}B AED`, t("tradeKpi.partners.chartLegend")]}
                  />
                  <Bar dataKey="totalTrade" fill="#dac8a0" radius={[0, 3, 3, 0]} barSize={10} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            {/* Manual legend — keeps parity with the trend cards above. */}
            <div
              className="flex items-center justify-center gap-[8px] text-[11px] text-[#6f6e6f] font-['Noto_Sans:Regular',sans-serif]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              <span aria-hidden="true" className="size-[8px] rounded-[2px]" style={{ backgroundColor: "#dac8a0" }} />
              {t("tradeKpi.partners.chartLegend")}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN — Top Growth Leaders panel */}
        <div className="flex flex-col gap-[12px]">
          <div className="flex items-start gap-[10px]">
            <Award size={20} className="text-[#c39136] mt-[2px]" strokeWidth={1.8} />
            <div className="flex flex-col gap-[2px]">
              <p
                className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradingPartners.leaders.title")}
              </p>
              <p
                className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#6f6e6f]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradingPartners.leaders.sub")}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px]">
            {topGrowth.map((p, idx) => (
              <LeaderCard key={p.code} rank={idx + 1} partner={p} />
            ))}
          </div>
        </div>
      </div>

      {/* Complete top-16 table with search — kept below the new top section. */}
      <PartnersTable rows={filtered} search={search} onSearchChange={setSearch} />
    </div>
  );
}

function PartnersTable({
  rows,
  search,
  onSearchChange,
}: {
  rows: ReturnType<typeof getTradingPartners>;
  search: string;
  onSearchChange: (v: string) => void;
}) {
  const t = useT();
  return (
    <div className="bg-white/50 rounded-[16px] overflow-hidden flex flex-col transition-shadow duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)]">
      {/* Header */}
      <div className="px-[24px] py-[16px] border-b border-[#e0e0e0] flex items-start justify-between gap-[16px] flex-wrap">
        <div className="flex flex-col gap-[4px]">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("tradeKpi.partners.tableTitle")}
          </p>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("tradeKpi.partners.tableSub")}
          </p>
        </div>
        <div className="w-[260px] relative">
          <Search size={14} className="absolute top-1/2 -translate-y-1/2 start-[12px] text-[#919396] pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t("tradeKpi.partners.search")}
            className="w-full h-[40px] ps-[36px] pe-[12px] rounded-[12px] border border-[#c5d8e1] bg-[#f9fafa] hover:bg-white focus:bg-white focus:border-[#8cb2c4] focus:outline-none transition-colors font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434] placeholder:text-[#8f8f8f]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          />
        </div>
      </div>
      {/* Table */}
      <div className="overflow-auto">
        <table className="w-full min-w-[820px]">
          <thead>
            <tr className="bg-[#efefef]">
              <th className="px-[16px] py-[12px] text-start w-[60px]"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.rank")}</span></th>
              <th className="px-[16px] py-[12px] text-start"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.country")}</span></th>
              <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.totalTrade")}</span></th>
              <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.exports")}</span></th>
              <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.imports")}</span></th>
              <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.growth")}</span></th>
              <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.share")}</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.rank} className="border-b border-[#f0f0f0] last:border-b-0 hover:bg-[#fafbfc] transition-colors">
                <td className="px-[16px] py-[14px]"><span className="text-[14px] text-[#6f6e6f] font-['Noto_Sans:Regular',sans-serif]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{p.rank}</span></td>
                <td className="px-[16px] py-[14px]">
                  <div className="flex items-center gap-[8px]">
                    <span className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{p.country}</span>
                    <span className="text-[11px] text-[#919396] font-mono">{p.code}</span>
                  </div>
                </td>
                <td className="px-[16px] py-[14px] text-end"><span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{formatBillionAed(p.totalTrade, t)}</span></td>
                <td className="px-[16px] py-[14px] text-end"><span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{formatBillionAed(p.exports, t)}</span></td>
                <td className="px-[16px] py-[14px] text-end"><span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{formatBillionAed(p.imports, t)}</span></td>
                <td className="px-[16px] py-[14px] text-end"><YoYDelta pct={p.growthPct} /></td>
                <td className="px-[16px] py-[14px] text-end"><span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{p.share.toFixed(1)}%</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Sub-tab: Stats by Commodity ─────────────────────────────────────── */

/** Small bordered card used for the 3 KPIs at the top of Commodities tab. */
function CommodityKpiCard({
  title,
  value,
  caption,
  valueColor,
}: {
  title: string;
  value: string;
  caption: string;
  valueColor?: string;
}) {
  return (
    <div className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[6px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
      <p
        className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        {title}
      </p>
      <p
        className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[22px] leading-[1.15]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: valueColor ?? "#353434" }}
      >
        {value}
      </p>
      <p
        className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#8f8f8f]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        {caption}
      </p>
    </div>
  );
}

/** One row in the Opportunity Spotlight panel. Blue tint for sweet spot,
 *  gold tint for emerging — matches the Figma color coding. */
function OpportunityCard({
  rank,
  row,
  variant,
}: {
  rank: number;
  row: CommodityRow;
  variant: "sweet" | "emerging";
}) {
  const t = useT();
  const bg = variant === "sweet"
    ? "rgba(140,178,196,0.10)"   // soft brand-blue tint
    : "rgba(236,207,126,0.18)";  // soft gold tint
  return (
    <div
      className="rounded-[12px] p-[14px] flex items-center justify-between gap-[12px] transition duration-300 ease-out hover:shadow-[0_8px_22px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]"
      style={{ backgroundColor: bg }}
    >
      <div className="flex flex-col gap-[2px] min-w-0">
        <p
          className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434] truncate"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {`${rank}. ${row.category}`}
        </p>
        <p
          className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#6f6e6f]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {t("tradeKpi.commodities.bucket.exports", { value: `${row.exports.toFixed(1)}B` })}
        </p>
      </div>
      <div className="flex flex-col items-end gap-[2px] shrink-0">
        <span
          className="inline-flex items-center font-['Noto_Sans:Medium',sans-serif] font-medium text-[11px] px-[8px] py-[2px] rounded-[9999px] whitespace-nowrap"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", backgroundColor: "#d8e9d8", color: "#3a9d4f" }}
        >
          {`+${row.growth3yrCagr.toFixed(1)}%`}
        </span>
        <p
          className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[11px] text-[#8f8f8f]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {t("tradeKpi.commodities.bucket.cagr")}
        </p>
      </div>
    </div>
  );
}

function CommoditiesTab() {
  const t = useT();
  const commodities = useMemo(getCommodities, []);
  const overview = useMemo(getCommoditiesOverview, []);

  // Pre-computed slices for the 4 Trade-Flow-by-Activity charts. The first
  // three are top-10; trade balance is top-15 per the Figma design (so the
  // deficit/surplus distribution is more visible).
  const topExports = useMemo(() => [...commodities].sort((a, b) => b.exports - a.exports).slice(0, 10), [commodities]);
  const topReExports = useMemo(() => [...commodities].sort((a, b) => b.reExports - a.reExports).slice(0, 10), [commodities]);
  const topImports = useMemo(() => [...commodities].sort((a, b) => b.imports - a.imports).slice(0, 10), [commodities]);
  // Trade balance = exports - imports. Positive = export surplus (gold),
  // negative = import deficit (red). Sorted by signed balance (surplus
  // first, deficit last) so the colour split reads cleanly top→bottom.
  const tradeBalance = useMemo(
    () => commodities
      .map((c) => ({ ...c, balance: Math.round((c.exports - c.imports) * 10) / 10 }))
      .sort((a, b) => b.balance - a.balance)
      .slice(0, 15),
    [commodities],
  );
  // Column definitions reused by the download flow for each of the 4
  // Trade-Flow-by-Activity charts. Kept inside the component so each
  // column's `header` re-translates whenever the language flips.
  const valueCols = useMemo<ChartColumn<CommodityRow>[]>(() => [
    { header: t("tradeKpi.col.rank"),       format: (_r, i) => String(i + 1) },
    { header: t("tradeKpi.col.hsChapter"),  format: (r) => `CH ${r.hsChapter}` },
    { header: t("tradeKpi.col.category"),   format: (r) => r.category },
    { header: t("tradeKpi.col.exports"),    align: "end", format: (r) => formatBillionAed(r.exports, t) },
    { header: t("tradeKpi.col.imports"),    align: "end", format: (r) => formatBillionAed(r.imports, t) },
    { header: t("tradeKpi.col.share"),      align: "end", format: (r) => `${r.share.toFixed(1)}%` },
  ], [t]);
  const reExportCols = useMemo<ChartColumn<CommodityRow>[]>(() => [
    { header: t("tradeKpi.col.rank"),       format: (_r, i) => String(i + 1) },
    { header: t("tradeKpi.col.hsChapter"),  format: (r) => `CH ${r.hsChapter}` },
    { header: t("tradeKpi.col.category"),   format: (r) => r.category },
    { header: t("tradeKpi.commodities.chartReExports.legend"), align: "end", format: (r) => formatBillionAed(r.reExports, t) },
    { header: t("tradeKpi.col.share"),      align: "end", format: (r) => `${r.share.toFixed(1)}%` },
  ], [t]);
  const balanceCols = useMemo<ChartColumn<CommodityRow & { balance: number }>[]>(() => [
    { header: t("tradeKpi.col.rank"),       format: (_r, i) => String(i + 1) },
    { header: t("tradeKpi.col.hsChapter"),  format: (r) => `CH ${r.hsChapter}` },
    { header: t("tradeKpi.col.category"),   format: (r) => r.category },
    { header: t("tradeKpi.col.exports"),    align: "end", format: (r) => formatBillionAed(r.exports, t) },
    { header: t("tradeKpi.col.imports"),    align: "end", format: (r) => formatBillionAed(r.imports, t) },
    {
      header: t("tradeKpi.commodities.chartBalance.legend"),
      align: "end",
      format: (r) => `${r.balance >= 0 ? "+" : ""}${r.balance.toFixed(1)}B AED`,
    },
  ], [t]);

  // Refs + column definitions used by the download flow on the Growth
  // Analysis card (downloads alongside the 4 Trade-Flow charts).
  const growthChartRef = useRef<HTMLDivElement>(null);
  const growthCols = useMemo<ChartColumn<{ category: string; exportsGrowth: number; reExportsGrowth: number }>[]>(() => [
    { header: t("tradeKpi.col.rank"),                                                  format: (_r, i) => String(i + 1) },
    { header: t("tradeKpi.col.category"),                                              format: (r) => r.category },
    { header: t("tradeKpi.commodities.growth.legend.exports"),            align: "end", format: (r) => `${r.exportsGrowth >= 0 ? "+" : ""}${r.exportsGrowth.toFixed(1)}%` },
    { header: t("tradeKpi.commodities.growth.legend.reExports"),          align: "end", format: (r) => `${r.reExportsGrowth >= 0 ? "+" : ""}${r.reExportsGrowth.toFixed(1)}%` },
  ], [t]);

  // Growth comparison: top 10 by exports CAGR, with both exports + re-exports CAGRs.
  // Mocked: re-export CAGR derived as a small variation of the exports CAGR.
  const growthComparison = useMemo(
    () => [...commodities]
      .sort((a, b) => b.growth3yrCagr - a.growth3yrCagr)
      .slice(0, 10)
      .map((c) => ({
        category: c.category,
        exportsGrowth: c.growth3yrCagr,
        // Re-exports trend slightly differently per category — derived to add
        // visual variety without inventing a new field. Caps at ±60%.
        reExportsGrowth: Math.max(-60, Math.min(60, Math.round((c.growth3yrCagr * 0.85 - 2 + (c.rank % 3) * 4) * 10) / 10)),
      })),
    [commodities],
  );

  return (
    <div className="flex flex-col gap-[24px]">
      {/* ── TOP SECTION — single column, full width ──────────────────────
          Header + 3 KPI cards + Opportunity Spotlight panel.
          Growth Analysis lives in its own full-width block below this one
          so the grouped CAGR bars have more horizontal room to breathe. */}
      <div className="flex flex-col gap-[16px] min-w-0">
        <div>
          <h2
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.commodities.header.title")}
          </h2>
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f] mt-[2px] leading-[1.5]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.commodities.header.sub")}
          </p>
        </div>
        {/* 3 KPI cards in a row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[12px]">
          <CommodityKpiCard
            title={t("tradeKpi.commodities.kpi.topExport")}
            value={`${overview.topExport.exports.toFixed(1)}B AED`}
            caption={overview.topExport.category}
          />
          <CommodityKpiCard
            title={t("tradeKpi.commodities.kpi.topImport")}
            value={`${overview.topImport.imports.toFixed(1)}B AED`}
            caption={overview.topImport.category}
          />
          <CommodityKpiCard
            title={t("tradeKpi.commodities.kpi.fastest")}
            value={`+${overview.fastestGrowing.growth3yrCagr.toFixed(1)}%`}
            caption={`${t("tradeKpi.commodities.kpi.cagrLabel")} · ${overview.fastestGrowing.category}`}
            valueColor={CHART_COLORS.growthUp}
          />
        </div>
        {/* Opportunity Spotlight panel */}
        <div className="flex flex-col gap-[10px] mt-[4px]">
          <div>
            <h3
              className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[15px] text-[#353434]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("tradeKpi.commodities.opportunity.title")}
            </h3>
            <p
              className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#6f6e6f] mt-[2px]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("tradeKpi.commodities.opportunity.sub")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px]">
            {/* Sweet Spot column */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center gap-[6px]">
                <span aria-hidden="true" className="size-[8px] rounded-full" style={{ backgroundColor: CHART_COLORS.primary }} />
                <p
                  className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] text-[#353434]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {t("tradeKpi.commodities.bucket.sweet")}
                </p>
              </div>
              <div className="flex flex-col gap-[8px]">
                {overview.sweetSpot.map((c, i) => (
                  <OpportunityCard key={c.rank} rank={i + 1} row={c} variant="sweet" />
                ))}
              </div>
            </div>
            {/* Emerging column */}
            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center gap-[6px]">
                <span aria-hidden="true" className="size-[8px] rounded-full" style={{ backgroundColor: CHART_COLORS.exports }} />
                <p
                  className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] text-[#353434]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {t("tradeKpi.commodities.bucket.emerging")}
                </p>
              </div>
              <div className="flex flex-col gap-[8px]">
                {overview.emerging.map((c, i) => (
                  <OpportunityCard key={c.rank} rank={i + 1} row={c} variant="emerging" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── GROWTH ANALYSIS (3-Year CAGR) — full-width section ──────────
          Moved out of the previous 2-column top grid so the grouped
          horizontal bar chart gets the full viewport width. */}
      <div className="flex flex-col gap-[16px] min-w-0">
        <div>
          <h2
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.commodities.growth.title")}
          </h2>
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f] mt-[2px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.commodities.growth.sub")}
          </p>
        </div>
        {/* Chart card — grouped horizontal bar chart, blue + tan bars.
            With full width available we drop the flex-1/min-h-0 sizing
            that was matching the old right-column height, and just give
            the chart container a sensible fixed-ish height. */}
        <div className="bg-white/50 rounded-[16px] p-[16px] flex flex-col gap-[10px] transition duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)] hover:scale-[1.01]">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-[2px] min-w-0">
              <p
                className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradeKpi.commodities.growth.cardTitle")}
              </p>
              <p
                className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#6f6e6f] leading-[1.4]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("tradeKpi.commodities.growth.cardSub")}
              </p>
            </div>
            <ChartDownloadButton
              title={t("tradeKpi.commodities.growth.cardTitle")}
              subtitle={t("tradeKpi.commodities.growth.cardSub")}
              innerLabel={t("tradeKpi.commodities.growth.comparison")}
              chartContainerRef={growthChartRef}
              rows={growthComparison}
              columns={growthCols}
            />
          </div>
          <p
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] mt-[4px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: TITLE_COLOR }}
          >
            {t("tradeKpi.commodities.growth.comparison")}
          </p>
          {/* Auto-fit the X domain so the bars actually use the full width.
              We pad +20% of the max so the longest bar doesn't kiss the
              right edge, and clamp the lower bound at min(0, …) so the
              zero baseline always shows. */}
          <div ref={growthChartRef} className="h-[460px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={growthComparison} layout="vertical" margin={{ top: 4, right: 32, left: 8, bottom: 4 }} barCategoryGap="22%">
                <CartesianGrid strokeDasharray="4 4" stroke="#e8d8a0" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[
                    (dataMin: number) => Math.min(0, Math.floor(dataMin - 2)),
                    (dataMax: number) => Math.ceil(dataMax * 1.2),
                  ]}
                  tick={{ fill: "#6f6e6f", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v.toFixed(0)}%`}
                />
                <YAxis
                  dataKey="category"
                  type="category"
                  tick={{ fill: "#353434", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={220}
                  tickFormatter={(v, i) => `${i + 1}. ${v}`}
                />
                <Tooltip
                  cursor={{ fill: "rgba(140,178,196,0.10)" }}
                  contentStyle={{ borderRadius: 8, border: "1px solid #e0e0e0", fontSize: 12 }}
                  formatter={(value: number) => `${value.toFixed(1)}%`}
                />
                <Bar dataKey="exportsGrowth" fill={CHART_COLORS.primary} radius={[0, 3, 3, 0]} barSize={12} isAnimationActive={false} />
                <Bar dataKey="reExportsGrowth" fill="#dac8a0" radius={[0, 3, 3, 0]} barSize={12} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {/* Manual legend — keeps parity with the Trade Stats / Partners charts */}
          <div
            className="flex items-center justify-center gap-[20px] text-[11px] text-[#6f6e6f] font-['Noto_Sans:Regular',sans-serif] pt-[2px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            <span className="flex items-center gap-[6px]">
              <span aria-hidden="true" className="size-[8px] rounded-[2px]" style={{ backgroundColor: CHART_COLORS.primary }} />
              {t("tradeKpi.commodities.growth.legend.exports")}
            </span>
            <span className="flex items-center gap-[6px]">
              <span aria-hidden="true" className="size-[8px] rounded-[2px]" style={{ backgroundColor: "#dac8a0" }} />
              {t("tradeKpi.commodities.growth.legend.reExports")}
            </span>
          </div>
        </div>
      </div>

      {/* ── TRADE PERFORMANCE BY CATEGORY — 2×2 horizontal bar charts ── */}
      <div className="flex flex-col gap-[12px]">
        <div>
          <h2
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.commodities.perf.title")}
          </h2>
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f] mt-[2px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.commodities.perf.sub")}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[16px]">
          {/* Top 10 Export Categories — gold bars. */}
          <FlowChartCard
            icon={<ArrowUpFromLine size={14} />}
            title={t("tradeKpi.commodities.chartExports")}
            subtitle={t("tradeKpi.commodities.chartExports.sub")}
            innerLabel={t("tradeKpi.commodities.chartExports.inner")}
            legendLabel={t("tradeKpi.commodities.chartExports.legend")}
            legendColor={CHART_COLORS.exports}
            downloadRows={topExports}
            downloadColumns={valueCols}
          >
            <BarChart data={topExports} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 4 }} barCategoryGap="22%">
              <CartesianGrid strokeDasharray="4 4" stroke="#e8d8a0" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#6f6e6f", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v.toFixed(1)}B`} />
              <YAxis dataKey="category" type="category" tick={{ fill: "#353434", fontSize: 10 }} axisLine={false} tickLine={false} width={150} tickFormatter={(v, i) => `${i + 1}. ${v}`} />
              <Tooltip cursor={{ fill: "rgba(195,145,54,0.10)" }} contentStyle={{ borderRadius: 8, border: "1px solid #e0e0e0", fontSize: 12 }} formatter={(v: number) => `${v.toFixed(1)}B AED`} />
              <Bar dataKey="exports" fill={CHART_COLORS.exports} radius={[0, 3, 3, 0]} barSize={10} isAnimationActive={false} />
            </BarChart>
          </FlowChartCard>

          {/* Top 10 Re-Export Categories — soft gold bars. */}
          <FlowChartCard
            icon={<Repeat size={14} />}
            title={t("tradeKpi.commodities.chartReExports")}
            subtitle={t("tradeKpi.commodities.chartReExports.sub")}
            innerLabel={t("tradeKpi.commodities.chartReExports.inner")}
            legendLabel={t("tradeKpi.commodities.chartReExports.legend")}
            legendColor={CHART_COLORS.reExports}
            downloadRows={topReExports}
            downloadColumns={reExportCols}
          >
            <BarChart data={topReExports} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 4 }} barCategoryGap="22%">
              <CartesianGrid strokeDasharray="4 4" stroke="#e8d8a0" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#6f6e6f", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v.toFixed(1)}B`} />
              <YAxis dataKey="category" type="category" tick={{ fill: "#353434", fontSize: 10 }} axisLine={false} tickLine={false} width={150} tickFormatter={(v, i) => `${i + 1}. ${v}`} />
              <Tooltip cursor={{ fill: "rgba(225,200,155,0.18)" }} contentStyle={{ borderRadius: 8, border: "1px solid #e0e0e0", fontSize: 12 }} formatter={(v: number) => `${v.toFixed(1)}B AED`} />
              <Bar dataKey="reExports" fill={CHART_COLORS.reExports} radius={[0, 3, 3, 0]} barSize={10} isAnimationActive={false} />
            </BarChart>
          </FlowChartCard>

          {/* Top 10 Import Categories — slate bars. */}
          <FlowChartCard
            icon={<ArrowDownToLine size={14} />}
            title={t("tradeKpi.commodities.chartImports")}
            subtitle={t("tradeKpi.commodities.chartImports.sub")}
            innerLabel={t("tradeKpi.commodities.chartImports.inner")}
            legendLabel={t("tradeKpi.commodities.chartImports.legend")}
            legendColor={CHART_COLORS.imports}
            downloadRows={topImports}
            downloadColumns={valueCols}
          >
            <BarChart data={topImports} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 4 }} barCategoryGap="22%">
              <CartesianGrid strokeDasharray="4 4" stroke="#e8d8a0" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#6f6e6f", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v.toFixed(1)}B`} />
              <YAxis dataKey="category" type="category" tick={{ fill: "#353434", fontSize: 10 }} axisLine={false} tickLine={false} width={150} tickFormatter={(v, i) => `${i + 1}. ${v}`} />
              <Tooltip cursor={{ fill: "rgba(119,151,167,0.10)" }} contentStyle={{ borderRadius: 8, border: "1px solid #e0e0e0", fontSize: 12 }} formatter={(v: number) => `${v.toFixed(1)}B AED`} />
              <Bar dataKey="imports" fill={CHART_COLORS.imports} radius={[0, 3, 3, 0]} barSize={10} isAnimationActive={false} />
            </BarChart>
          </FlowChartCard>

          {/* Trade Balance by Category — top 15, gold for surplus / red for deficit. */}
          <FlowChartCard
            title={t("tradeKpi.commodities.chartBalance")}
            subtitle={t("tradeKpi.commodities.chartBalance.sub")}
            innerLabel={t("tradeKpi.commodities.chartBalance.inner")}
            legendLabel={t("tradeKpi.commodities.chartBalance.legend")}
            legendColor={CHART_COLORS.exports}
            downloadRows={tradeBalance}
            downloadColumns={balanceCols}
          >
            <BarChart data={tradeBalance} layout="vertical" margin={{ top: 4, right: 16, left: 4, bottom: 4 }} barCategoryGap="20%">
              <CartesianGrid strokeDasharray="4 4" stroke="#e8d8a0" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#6f6e6f", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v >= 0 ? "+" : ""}${v.toFixed(0)}B AED`} />
              <YAxis dataKey="category" type="category" tick={{ fill: "#353434", fontSize: 10 }} axisLine={false} tickLine={false} width={150} tickFormatter={(v, i) => `${i + 1}. ${v}`} />
              <Tooltip cursor={{ fill: "rgba(195,145,54,0.08)" }} contentStyle={{ borderRadius: 8, border: "1px solid #e0e0e0", fontSize: 12 }} formatter={(v: number) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}B AED`} />
              <Bar dataKey="balance" radius={[0, 3, 3, 0]} barSize={9} isAnimationActive={false}>
                {tradeBalance.map((entry, idx) => (
                  <Cell key={`bal-${idx}`} fill={entry.balance >= 0 ? CHART_COLORS.exports : CHART_COLORS.growthDown} />
                ))}
              </Bar>
            </BarChart>
          </FlowChartCard>
        </div>
      </div>

      {/* Complete commodity table */}
      <div className="bg-white/50 rounded-[16px] overflow-hidden flex flex-col transition-shadow duration-300 ease-out hover:shadow-[0_10px_28px_-8px_rgba(80,80,80,0.10)]">
        <div className="px-[24px] py-[16px] border-b border-[#e0e0e0]">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("tradeKpi.commodities.tableTitle")}
          </p>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[13px] text-[#6f6e6f] mt-[2px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("tradeKpi.commodities.tableSub")}
          </p>
        </div>
        <div className="overflow-auto">
          <table className="w-full min-w-[820px]">
            <thead>
              <tr className="bg-[#efefef]">
                <th className="px-[16px] py-[12px] text-start w-[60px]"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.rank")}</span></th>
                <th className="px-[16px] py-[12px] text-start"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.hsChapter")}</span></th>
                <th className="px-[16px] py-[12px] text-start"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.category")}</span></th>
                <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.totalTrade")}</span></th>
                <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.exports")}</span></th>
                <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.imports")}</span></th>
                <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.growth")}</span></th>
                <th className="px-[16px] py-[12px] text-end"><span className="text-[12px] text-[#6f6e6f] font-['Noto_Sans:Medium',sans-serif] font-medium" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("tradeKpi.col.share")}</span></th>
              </tr>
            </thead>
            <tbody>
              {commodities.map((c) => (
                <tr key={c.rank} className="border-b border-[#f0f0f0] last:border-b-0 hover:bg-[#fafbfc] transition-colors">
                  <td className="px-[16px] py-[14px]"><span className="text-[14px] text-[#6f6e6f] font-['Noto_Sans:Regular',sans-serif]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{c.rank}</span></td>
                  <td className="px-[16px] py-[14px]">
                    <span className="inline-flex items-center bg-[#d8e6ed] text-[#7797a7] font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] px-[8px] py-[3px] rounded-[6px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      CH {c.hsChapter}
                    </span>
                  </td>
                  <td className="px-[16px] py-[14px]"><span className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{c.category}</span></td>
                  <td className="px-[16px] py-[14px] text-end"><span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{formatBillionAed(c.totalTrade, t)}</span></td>
                  <td className="px-[16px] py-[14px] text-end"><span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{formatBillionAed(c.exports, t)}</span></td>
                  <td className="px-[16px] py-[14px] text-end"><span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{formatBillionAed(c.imports, t)}</span></td>
                  <td className="px-[16px] py-[14px] text-end"><YoYDelta pct={c.growthPct} /></td>
                  <td className="px-[16px] py-[14px] text-end"><span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{c.share.toFixed(1)}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── Top-level page ──────────────────────────────────────────────────── */

type TradeOverviewTab = "stats" | "partners" | "commodities";

const TABS: { id: TradeOverviewTab; labelKey: TranslationKey }[] = [
  { id: "stats",       labelKey: "tradeOverview.tab.stats" },
  { id: "partners",    labelKey: "tradeOverview.tab.partners" },
  { id: "commodities", labelKey: "tradeOverview.tab.commodities" },
];

export default function TradeOverview() {
  const t = useT();
  // `useLanguage` is imported so RTL-aware Recharts margins can be added later
  // without an extra import round-trip. Currently unused but stable.
  useLanguage();
  const [tab, setTab] = useState<TradeOverviewTab>("stats");

  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      <div className="bg-[rgba(255,255,255,0.4)] rounded-[20px] p-[24px] flex-1 flex flex-col min-h-0 gap-[16px]">
        {/* Tab row — sub-tabs only. The "filter" dropdown was removed at the
            client's request; the `tradeOverview.filter` translation key is
            kept in the dictionary for now in case it returns. */}
        <div className="flex items-center border-b border-[#e8eff3] -mt-[8px] -mx-[8px] px-[8px]">
          <div className="flex items-center gap-[8px]">
            {TABS.map((tabDef) => {
              const isActive = tab === tabDef.id;
              return (
                <button
                  key={tabDef.id}
                  type="button"
                  onClick={() => setTab(tabDef.id)}
                  className={`relative px-[16px] py-[12px] text-[14px] transition-colors ${
                    isActive
                      ? "text-[#353434] font-['Noto_Sans:Medium',sans-serif] font-medium"
                      : "text-[#6f6e6f] hover:text-[#353434] font-['Noto_Sans:Regular',sans-serif]"
                  }`}
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {t(tabDef.labelKey)}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-[12px] -bottom-[1px] h-[2px] rounded-full bg-[#8cb2c4]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 min-h-0 overflow-auto pb-[16px]">
          {tab === "stats" && <TradeStatsTab />}
          {tab === "partners" && <TradingPartnersTab />}
          {tab === "commodities" && <CommoditiesTab />}
        </div>
      </div>
    </div>
  );
}
