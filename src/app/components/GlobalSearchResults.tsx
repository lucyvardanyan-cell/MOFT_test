/**
 * Global search results — replaces the map when the user types in the
 * Global Monitor header search. Searches across four domains in parallel:
 *
 *   • Risks          → click opens the risk detail
 *   • Dependencies   → click opens the per-product detail
 *   • Critical Goods → click opens the Critical Goods page
 *   • Countries      → click opens Dependencies → By Country with the
 *                      country pre-selected
 *
 * The searchable index is kept minimal (just the fields actually matched
 * + display metadata) and lives here rather than the various source-of-
 * truth files so the search doesn't have to import all that data. Keep
 * entries in sync with their source data when items change.
 */
import { useMemo } from "react";
import { useT } from "../context/LanguageContext";
import { CRITICAL_GOODS } from "../data/criticalGoodsData";
import { COUNTRIES } from "../data/countries";
import NoResultFound from "../../imports/NoResultFound71/NoResultFound71";
import type { TranslationKey } from "../data/translations";

/* ── Search index ─────────────────────────────────────────────────────── */

// Risks — keep in sync with the `risks` array in GlobalMonitor.tsx.
const RISK_INDEX: Array<{
  id: number;
  title: string;
  titleKey?: TranslationKey;
  subtitle: string;
  subtitleKey?: TranslationKey;
  severity: "High" | "Moderate" | "Low";
}> = [
  { id: 1, title: "Strait of Hormuz Closure",      titleKey: "risk.hormuz.title",  subtitle: "IRGC Naval Exercises", subtitleKey: "risk.hormuz.subtitle",  severity: "High" },
  { id: 2, title: "Red Sea Shipping Threat",       titleKey: "risk.redSea.title",  subtitle: "Security Concerns",     subtitleKey: "risk.redSea.subtitle",  severity: "High" },
  { id: 3, title: "Suez Canal Disruption",         titleKey: "risk.suez.title",    subtitle: "Traffic Congestion",    subtitleKey: "risk.suez.subtitle",    severity: "Moderate" },
  { id: 4, title: "South China Sea Tensions",      subtitle: "Territorial Disputes", severity: "Moderate" },
  { id: 5, title: "Panama Canal Delays",           subtitle: "Water Level Issues",   severity: "Moderate" },
  { id: 6, title: "Strait of Gibraltar Monitoring", subtitle: "Routine Surveillance", severity: "Low" },
  { id: 7, title: "Strait of Malacca Watch",       subtitle: "Piracy Concerns",      severity: "Low" },
  { id: 8, title: "Singapore Strait Activity",     subtitle: "Heavy Traffic",        severity: "Low" },
  { id: 9, title: "Turkish Straits Passage",       subtitle: "Commercial Flow",      severity: "Low" },
];

// Dependencies — keep in sync with `dependenciesData` in Dependencies.tsx.
const PRODUCT_INDEX: Array<{
  id: number;
  product: string;
  productKey?: TranslationKey;
  hsCode: string;
  primarySupplier: string;
  risk: "High" | "Moderate" | "Low";
}> = [
  { id: 1, product: "Rice",                 productKey: "product.rice",    hsCode: "1006", primarySupplier: "India",       risk: "High" },
  { id: 2, product: "Wheat",                productKey: "product.wheat",   hsCode: "1001", primarySupplier: "Russia",      risk: "Moderate" },
  { id: 3, product: "Sugar",                productKey: "product.sugar",   hsCode: "1701", primarySupplier: "Brazil",      risk: "High" },
  { id: 4, product: "Palm Oil",             productKey: "product.palmOil", hsCode: "1511", primarySupplier: "Indonesia",   risk: "High" },
  { id: 5, product: "Poultry",              productKey: "product.poultry", hsCode: "0207", primarySupplier: "Brazil",      risk: "High" },
  { id: 6, product: "Beef",                 productKey: "product.beef",    hsCode: "0201", primarySupplier: "Australia",   risk: "Moderate" },
  { id: 7, product: "Dairy / Milk Powder",  productKey: "product.dairy",   hsCode: "0402", primarySupplier: "New Zealand", risk: "Moderate" },
  { id: 8, product: "Tea",                  productKey: "product.tea",     hsCode: "9002", primarySupplier: "Sri Lanka",   risk: "High" },
];

/* ── Match helper ─────────────────────────────────────────────────────── */

/** True if `haystack` (case-insensitive) contains the trimmed query. */
const matches = (haystack: string, q: string): boolean =>
  haystack.toLowerCase().includes(q);

/* ── Visual primitives ────────────────────────────────────────────────── */

const SEVERITY_STYLE: Record<string, { bg: string; text: string }> = {
  High:     { bg: "#faeded", text: "#cd4747" },
  Moderate: { bg: "#fff3eb", text: "#e06a2b" },
  Low:      { bg: "#f7e9d2", text: "#a96c25" },
};

function SeverityBadge({ severity, label }: { severity: string; label: string }) {
  const s = SEVERITY_STYLE[severity] || { bg: "#f4f4f4", text: "#353434" };
  return (
    <span
      className="inline-flex items-center font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] px-[12px] py-[3px] rounded-[9999px] whitespace-nowrap"
      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", backgroundColor: s.bg, color: s.text }}
    >
      {label}
    </span>
  );
}

interface ResultRowProps {
  /** Lead element (flag, HS-code chip, or severity dot) shown at the inline-start edge. */
  lead: React.ReactNode;
  /** Primary line (product name, country name, risk title). */
  title: string;
  /** Optional secondary line (HS code, supplier, subtitle). */
  meta?: React.ReactNode;
  /** Optional badge shown at the inline-end edge. */
  trailing?: React.ReactNode;
  onClick: () => void;
}

function ResultRow({ lead, title, meta, trailing, onClick }: ResultRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full flex items-center gap-[12px] px-[16px] py-[12px] hover:bg-[#f9fafa] transition-colors text-start"
    >
      <div className="shrink-0">{lead}</div>
      <div className="flex-1 min-w-0">
        <p
          className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434] truncate"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {title}
        </p>
        {meta && (
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#8f8f8f] truncate mt-[2px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {meta}
          </p>
        )}
      </div>
      {trailing && <div className="shrink-0">{trailing}</div>}
    </button>
  );
}

function SectionCard({
  title,
  count,
  children,
}: {
  title: string;
  count: number;
  children: React.ReactNode;
}) {
  const t = useT();
  return (
    <div className="bg-white rounded-[16px] border border-[#e0e0e0] overflow-hidden">
      <div className="flex items-center justify-between px-[16px] py-[12px] border-b border-[#e0e0e0] bg-[#f9fafa]">
        <p
          className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {title}
        </p>
        <p
          className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#8f8f8f]"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          {t("search.matches", { n: count })}
        </p>
      </div>
      <div className="divide-y divide-[#f1f3f5]">{children}</div>
    </div>
  );
}

/* ── Main component ───────────────────────────────────────────────────── */

interface GlobalSearchResultsProps {
  query: string;
  isCollapsed: boolean;
  onSelectRisk: (id: number) => void;
  onSelectProduct: (id: string) => void;
  onNavigateToCriticalGoods: () => void;
  onNavigateToCountry: (countryName: string) => void;
}

export default function GlobalSearchResults({
  query,
  isCollapsed,
  onSelectRisk,
  onSelectProduct,
  onNavigateToCriticalGoods,
  onNavigateToCountry,
}: GlobalSearchResultsProps) {
  const t = useT();
  const q = query.trim().toLowerCase();

  // Compute matches per section. Each entry's translated label is also
  // matched so users typing Arabic find the right thing.
  const { riskHits, productHits, criticalHits, countryHits, total } = useMemo(() => {
    if (!q) {
      return { riskHits: [], productHits: [], criticalHits: [], countryHits: [], total: 0 };
    }

    const riskHits = RISK_INDEX.filter((r) => {
      const titleT = r.titleKey ? t(r.titleKey) : r.title;
      const subT = r.subtitleKey ? t(r.subtitleKey) : r.subtitle;
      return (
        matches(r.title, q) || matches(titleT, q) ||
        matches(r.subtitle, q) || matches(subT, q) ||
        matches(r.severity, q) || matches(t(`risk.severity.${r.severity.toLowerCase()}` as TranslationKey), q)
      );
    });

    const productHits = PRODUCT_INDEX.filter((p) => {
      const nameT = p.productKey ? t(p.productKey) : p.product;
      return (
        matches(p.product, q) || matches(nameT, q) ||
        matches(p.hsCode, q) ||
        matches(p.primarySupplier, q)
      );
    });

    const criticalHits = CRITICAL_GOODS.filter((g) => (
      matches(t(g.chapterKey), q) ||
      matches(t(g.categoryKey), q) ||
      matches(t(g.commoditiesKey), q)
    ));

    const countryHits = Object.values(COUNTRIES).filter((c) => (
      matches(c.name, q) || matches(t(c.nameKey), q)
    ));

    return {
      riskHits,
      productHits,
      criticalHits,
      countryHits,
      total: riskHits.length + productHits.length + criticalHits.length + countryHits.length,
    };
  }, [q, t]);

  return (
    <div
      className="absolute top-[24px] bottom-[24px] end-[24px] transition-all duration-300"
      // Match the inset-inline-start used by other content views; sits
      // beside the (collapsible) sidebar and inside the floating header.
      style={{ insetInlineStart: isCollapsed ? "136px" : "263px" }}
    >
      <div className="h-full flex flex-col gap-[16px]">
        {/* Heading — leaves room above for the floating header (Frame2 + profile). */}
        <div className="flex items-baseline gap-[8px] pt-[56px]">
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[18px] text-black"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("search.results.heading")}
          </p>
          <p
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[18px] text-[#8cb2c4] truncate"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            “{query}”
          </p>
          {total > 0 && (
            <p
              className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#8f8f8f] ms-auto"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("search.matches", { n: total })}
            </p>
          )}
        </div>

        {/* Results body */}
        <div className="flex-1 min-h-0 overflow-auto pb-[16px] flex flex-col gap-[16px]">
          {total === 0 ? (
            <div className="bg-white rounded-[16px] border border-[#e0e0e0] flex flex-col items-center justify-center h-full py-[80px]">
              <div className="flex flex-col items-center gap-[16px] max-w-[300px]">
                <div className="size-[80px]">
                  <NoResultFound />
                </div>
                <div className="text-center">
                  <h3
                    className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[20px] text-[#353434] mb-[8px]"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    {t("common.noResults.title")}
                  </h3>
                  <p
                    className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#8f8f8f]"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    {t("common.noResults.body")}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              {riskHits.length > 0 && (
                <SectionCard title={t("search.section.risks")} count={riskHits.length}>
                  {riskHits.map((r) => (
                    <ResultRow
                      key={r.id}
                      lead={
                        <span
                          aria-hidden="true"
                          className="block rounded-full"
                          style={{ width: 10, height: 10, backgroundColor: SEVERITY_STYLE[r.severity].text }}
                        />
                      }
                      title={r.titleKey ? t(r.titleKey) : r.title}
                      meta={r.subtitleKey ? t(r.subtitleKey) : r.subtitle}
                      trailing={
                        <SeverityBadge
                          severity={r.severity}
                          label={t(`risk.severity.${r.severity.toLowerCase()}` as TranslationKey)}
                        />
                      }
                      onClick={() => onSelectRisk(r.id)}
                    />
                  ))}
                </SectionCard>
              )}

              {productHits.length > 0 && (
                <SectionCard title={t("search.section.dependencies")} count={productHits.length}>
                  {productHits.map((p) => (
                    <ResultRow
                      key={p.id}
                      lead={
                        <span
                          className="inline-flex items-center bg-[#d8e6ed] text-[#7797a7] font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] px-[8px] py-[4px] rounded-[8px]"
                          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                        >
                          {p.hsCode}
                        </span>
                      }
                      title={p.productKey ? t(p.productKey) : p.product}
                      meta={(() => {
                        const c = COUNTRIES[p.primarySupplier.toLowerCase()];
                        return c ? t(c.nameKey) : p.primarySupplier;
                      })()}
                      trailing={
                        <SeverityBadge
                          severity={p.risk}
                          label={t(`risk.severity.${p.risk.toLowerCase()}` as TranslationKey)}
                        />
                      }
                      onClick={() => onSelectProduct(p.id.toString())}
                    />
                  ))}
                </SectionCard>
              )}

              {criticalHits.length > 0 && (
                <SectionCard title={t("search.section.criticalGoods")} count={criticalHits.length}>
                  {criticalHits.map((g) => (
                    <ResultRow
                      key={g.id}
                      lead={
                        <span
                          className="inline-flex items-center bg-[#e8f0f3] text-[#627d89] font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] px-[8px] py-[4px] rounded-[8px] whitespace-nowrap"
                          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                        >
                          {t(g.chapterKey)}
                        </span>
                      }
                      title={t(g.categoryKey)}
                      meta={t(g.commoditiesKey)}
                      onClick={onNavigateToCriticalGoods}
                    />
                  ))}
                </SectionCard>
              )}

              {countryHits.length > 0 && (
                <SectionCard title={t("search.section.countries")} count={countryHits.length}>
                  {countryHits.map((c) => (
                    <ResultRow
                      key={c.name}
                      lead={
                        <img
                          src={c.flag}
                          alt=""
                          className="size-[28px] rounded-full object-cover"
                        />
                      }
                      title={t(c.nameKey)}
                      meta={c.name}
                      onClick={() => onNavigateToCountry(c.name)}
                    />
                  ))}
                </SectionCard>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
