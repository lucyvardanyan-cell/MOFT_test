/**
 * ────────────────────────────────────────────────────────────────────────────
 *  CriticalGoodsDetail — the per-chapter drill-down page reached by clicking
 *  a row on the Critical Goods list. Mirrors Figma node 321:14489.
 *
 *  Layout:
 *    • Page chrome (breadcrumb + back link + title + subtitle) is rendered by
 *      App.tsx so it matches the other detail pages.
 *    • This component owns the body: the search input + the "Monitored
 *      Commodities" table.
 *
 *  Data:
 *    • Receives a `criticalGoodId` matching an entry in CRITICAL_GOODS.
 *    • Filters the existing dependencies dataset by the chapter's HS-code
 *      range (e.g. CH 01-05 → HS codes whose first two digits are 01–05).
 *    • This is intentional: the monitored commodities ARE the dependencies
 *      that fall within the chapter. When the backend lands, replace the
 *      filter with `getDependenciesByChapter(chapterId)` against the API.
 * ────────────────────────────────────────────────────────────────────────────
 */
import { useMemo, useState } from "react";
import { useT } from "../context/LanguageContext";
import { CRITICAL_GOODS } from "../data/criticalGoodsData";
import { getDependencies } from "../data/api/dependencies";
import { getCountry } from "../data/countries";
import type { TranslationKey } from "../data/translations";
import type { Dependency } from "../data/api/types";

// Reuse the category-icon registry from the Dependencies grid card. We import
// individual SVGs so the icon stays consistent with the rest of the platform.
import BeveragesIcon from "../../assets/category-icons/Icon_Beverages.svg";
import CleaningIcon from "../../assets/category-icons/Icon_Cleaning__Disinfection.svg";
import CondimentsIcon from "../../assets/category-icons/Icon_Condiments.svg";
import DairyIcon from "../../assets/category-icons/Icon_Dairy___Eggs.svg";
import EdibleOilsIcon from "../../assets/category-icons/Icon_Edible_Oils.svg";
import FruitsIcon from "../../assets/category-icons/Icon_Fruits.svg";
import GrainIcon from "../../assets/category-icons/Icon_Grain.svg";
import IndustrialChemicalsIcon from "../../assets/category-icons/Icon_Industrial_Chemicals.svg";
import LabIcon from "../../assets/category-icons/Icon_Lab.svg";
import LegumesIcon from "../../assets/category-icons/Icon_Legumes.svg";
import LiveAnimalsIcon from "../../assets/category-icons/Icon_Live_Animals.svg";
import MeasurementInstrumentsIcon from "../../assets/category-icons/Icon_Measurement_Instruments.svg";
import MeatIcon from "../../assets/category-icons/Icon_Meat.svg";
import MedicalIcon from "../../assets/category-icons/Icon_Medical.svg";
import MedicalDevicesIcon from "../../assets/category-icons/Icon_Medical_Devices.svg";
import MedicalSuppliesIcon from "../../assets/category-icons/Icon_Medical_Supplies.svg";
import PreparedFoodIcon from "../../assets/category-icons/Icon_Prepared_Food.svg";
import SweetenersIcon from "../../assets/category-icons/Icon_SWEETENERS.svg";
import SeaFoodIcon from "../../assets/category-icons/Icon_Sea_Food.svg";
import SpicesIcon from "../../assets/category-icons/Icon_Spices.svg";
import VegetablesIcon from "../../assets/category-icons/Icon_Vegetables.svg";
import WaterIcon from "../../assets/category-icons/Icon_Water___Infrastruction.svg";
import NoResultFound from "../../imports/NoResultFound71/NoResultFound71";

/* ── Static lookups ──────────────────────────────────────────────────── */

const categoryIcons: Record<string, string> = {
  Beverages: BeveragesIcon,
  Cleaning__Disinfection: CleaningIcon,
  Condiments: CondimentsIcon,
  Dairy___Eggs: DairyIcon,
  Edible_Oils: EdibleOilsIcon,
  Fruits: FruitsIcon,
  Grain: GrainIcon,
  Industrial_Chemicals: IndustrialChemicalsIcon,
  Lab: LabIcon,
  Legumes: LegumesIcon,
  Live_Animals: LiveAnimalsIcon,
  Measurement_Instruments: MeasurementInstrumentsIcon,
  Meat: MeatIcon,
  Medical: MedicalIcon,
  Medical_Devices: MedicalDevicesIcon,
  Medical_Supplies: MedicalSuppliesIcon,
  Prepared_Food: PreparedFoodIcon,
  SWEETENERS: SweetenersIcon,
  Sea_Food: SeaFoodIcon,
  Spices: SpicesIcon,
  Vegetables: VegetablesIcon,
  Water___Infrastruction: WaterIcon,
};

// Categories that spoil quickly. Drives the "Perishable" / "Non-Perishable"
// flag pill. Keep in sync with the categoryIcons keys.
const PERISHABLE_CATEGORIES = new Set([
  "Dairy___Eggs",
  "Fruits",
  "Live_Animals",
  "Meat",
  "Sea_Food",
  "Vegetables",
]);

// Product-name → translation key (mirrors Dependencies.tsx). Localised commodity
// names in the table when AR is active.
const PRODUCT_KEYS: Record<string, TranslationKey> = {
  Rice: "product.rice",
  Wheat: "product.wheat",
  Sugar: "product.sugar",
  "Palm Oil": "product.palmOil",
  Poultry: "product.poultry",
  Beef: "product.beef",
  "Dairy / Milk Powder": "product.dairy",
  Tea: "product.tea",
};

// Severity → translation key for the Risk pill.
const RISK_KEYS: Record<string, TranslationKey> = {
  Critical: "risk.severity.critical",
  High: "risk.severity.high",
  Moderate: "risk.severity.moderate",
  Low: "risk.severity.low",
};

/**
 * Per-chapter HS-code prefix range. The first two digits of the `hsCode`
 * field on a Dependency are matched against this range to decide whether the
 * dependency belongs to the chapter. Single-chapter entries use the same
 * value for min and max.
 */
const CHAPTER_HS_RANGES: Partial<Record<TranslationKey, [min: number, max: number]>> = {
  "chapter.01-05": [1, 5],
  "chapter.06-14": [6, 14],
  "chapter.10":    [10, 10],
  "chapter.15":    [15, 15],
  "chapter.17":    [17, 17],
  "chapter.27":    [27, 27],
  "chapter.28-38": [28, 38],
  "chapter.72-83": [72, 83],
  "chapter.84-85": [84, 85],
  "chapter.86-89": [86, 89],
};

/* ── Visual primitives ───────────────────────────────────────────────── */

const SEVERITY_STYLE: Record<string, { bg: string; text: string }> = {
  Critical: { bg: "#faeded", text: "#cd4747" },
  High:     { bg: "#faeded", text: "#cd4747" },
  Moderate: { bg: "#fff3eb", text: "#e06a2b" },
  Low:      { bg: "#f7e9d2", text: "#a96c25" },
};

/** Drives both the bar fill colour and its background tint. */
function getDependencyBarColor(dependency: number): { bg: string; bar: string } {
  if (dependency >= 50) return { bg: "#faeded", bar: "#f5555c" };
  if (dependency >= 40) return { bg: "#fff3eb", bar: "#f57f3a" };
  return { bg: "#e5f3eb", bar: "#414042" };
}

/* ── Component ───────────────────────────────────────────────────────── */

interface CriticalGoodsDetailProps {
  /** Id of the entry in CRITICAL_GOODS this page is showing. */
  criticalGoodId: number;
}

export default function CriticalGoodsDetail({ criticalGoodId }: CriticalGoodsDetailProps) {
  const t = useT();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  // Resolve the chapter record. Defaults to the first one if the caller
  // passed an id that doesn't exist (only happens during dev/HMR transitions).
  const chapter = CRITICAL_GOODS.find((c) => c.id === criticalGoodId) ?? CRITICAL_GOODS[0];

  // Compute monitored commodities for this chapter from the existing
  // dependencies dataset using the HS-code prefix range.
  const allChapterCommodities = useMemo<Dependency[]>(() => {
    const range = CHAPTER_HS_RANGES[chapter.chapterKey];
    if (!range) return [];
    return getDependencies().filter((d) => {
      const hsChapter = parseInt(d.hsCode.slice(0, 2), 10);
      return !Number.isNaN(hsChapter) && hsChapter >= range[0] && hsChapter <= range[1];
    });
  }, [chapter.chapterKey]);

  // Apply the in-page search filter (commodity, HS code, supplier, severity).
  const filteredCommodities = useMemo<Dependency[]>(() => {
    if (!searchQuery.trim()) return allChapterCommodities;
    const q = searchQuery.trim().toLowerCase();
    return allChapterCommodities.filter((d) => {
      const productLabel = PRODUCT_KEYS[d.product] ? t(PRODUCT_KEYS[d.product]).toLowerCase() : "";
      const supplierKey = getCountry(d.primarySupplier);
      const supplierLabel = supplierKey ? t(supplierKey.nameKey).toLowerCase() : "";
      return (
        d.product.toLowerCase().includes(q) ||
        productLabel.includes(q) ||
        d.hsCode.toLowerCase().includes(q) ||
        d.primarySupplier.toLowerCase().includes(q) ||
        supplierLabel.includes(q) ||
        d.risk.toLowerCase().includes(q) ||
        t(`risk.severity.${d.risk.toLowerCase()}` as TranslationKey).toLowerCase().includes(q)
      );
    });
  }, [allChapterCommodities, searchQuery, t]);

  const tProduct = (name: string) => (PRODUCT_KEYS[name] ? t(PRODUCT_KEYS[name]) : name);
  const tCountry = (name: string) => {
    const c = getCountry(name);
    return c ? t(c.nameKey) : name;
  };
  const tRisk = (risk: string) => (RISK_KEYS[risk] ? t(RISK_KEYS[risk]) : risk);
  const isPerishable = (category: string) => PERISHABLE_CATEGORIES.has(category);

  const count = allChapterCommodities.length;

  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      {/* Background container — matches the Critical Goods list page chrome */}
      <div className="bg-[rgba(255,255,255,0.4)] rounded-[20px] p-[24px] flex-1 flex flex-col min-h-0 gap-[16px]">

        {/* Section header — title + subtitle pulled into the body too,
            because the Figma design shows them above the search bar inside
            the card (in addition to the outer breadcrumb header). */}
        <div className="flex flex-col gap-[8px]">
          <p
            className="font-['Noto_Sans:Display_SemiBold',sans-serif] font-semibold leading-[32px] text-[#414042] text-[24px]"
            style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}
          >
            {t(chapter.categoryKey)}
          </p>
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f] tracking-[-0.42px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {count === 0 ? t("cgDetail.subtitle.zero") : t("cgDetail.subtitle", { n: count })}
          </p>
        </div>

        {/* Search input — same styling as the parent Critical Goods list */}
        <div className="w-full h-[44px]">
          <div
            className={`relative rounded-[16px] border h-full transition-all duration-200 ${
              searchFocused
                ? "bg-white border-[#8cb2c4] shadow-[0_0_0_3px_rgba(140,178,196,0.1)]"
                : searchQuery
                  ? "bg-white border-[#c5d8e1]"
                  : "bg-[#f9fafa] border-[#c5d8e1] hover:bg-white hover:border-[#aec9d6]"
            }`}
          >
            <div className="flex items-center gap-[12px] px-[16px] h-full">
              <div className="flex-shrink-0 size-[16px] text-[#919396]">
                <svg className="block size-full" fill="none" viewBox="0 0 16 16">
                  <path d="M11 10.5L14 13.5M6.5 12C3.46 12 1 9.54 1 6.5S3.46 1 6.5 1 12 3.46 12 6.5 9.54 12 6.5 12Z" stroke={searchFocused || searchQuery ? "#627d89" : "#919396"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder={t("cgDetail.search")}
                className="flex-1 min-w-0 bg-transparent border-none outline-none font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[14px] text-[#353434] placeholder:text-[#8f8f8f]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              />
            </div>
          </div>
        </div>

        {/* "Monitored Commodities" card */}
        <div className="bg-white rounded-[16px] border border-[#e0e0e0] flex-1 flex flex-col min-h-0 overflow-hidden">
          {/* Card title bar */}
          <div className="px-[24px] py-[16px] border-b border-[#e0e0e0]">
            <p
              className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#353434]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("cgDetail.monitored")}
            </p>
          </div>

          {filteredCommodities.length === 0 ? (
            // Empty state — both "no commodities in chapter" and "search no
            // results" share this surface; the search input is visible above
            // so it's clear what's happening.
            <div className="flex-1 flex flex-col items-center justify-center py-[60px]">
              <div className="flex flex-col items-center gap-[16px] max-w-[320px] text-center">
                <div className="size-[80px]">
                  <NoResultFound />
                </div>
                <h3
                  className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[18px] text-[#353434]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {searchQuery ? t("common.noResults.title") : t("cgDetail.empty.title")}
                </h3>
                <p
                  className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#8f8f8f]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {searchQuery ? t("common.noResults.body") : t("cgDetail.empty.body")}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-auto">
              <table className="w-full min-w-[900px]">
                <thead>
                  <tr className="bg-[#efefef]">
                    <th className="px-[16px] py-[14px] text-start">
                      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t("cgDetail.col.commodity")}
                      </p>
                    </th>
                    <th className="px-[16px] py-[14px] text-start">
                      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t("dependencies.col.hsCode")}
                      </p>
                    </th>
                    <th className="px-[16px] py-[14px] text-start">
                      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t("cgDetail.col.topSupplier")}
                      </p>
                    </th>
                    <th className="px-[16px] py-[14px] text-start">
                      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t("dependencies.col.dependency")}
                      </p>
                    </th>
                    <th className="px-[16px] py-[14px] text-start">
                      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t("cgDetail.col.stock")}
                      </p>
                    </th>
                    <th className="px-[16px] py-[14px] text-start">
                      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t("cgDetail.col.flags")}
                      </p>
                    </th>
                    <th className="px-[16px] py-[14px] text-start">
                      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t("dependencies.col.risk")}
                      </p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCommodities.map((item) => {
                    const depColors = getDependencyBarColor(item.dependency);
                    const riskStyle = SEVERITY_STYLE[item.risk] ?? SEVERITY_STYLE.Moderate;
                    const iconUrl = categoryIcons[item.category] ?? GrainIcon;
                    return (
                      <tr key={item.id} className="border-b border-[#f0f0f0] last:border-b-0 hover:bg-[#fafbfc] transition-colors">
                        {/* Commodity */}
                        <td className="px-[16px] py-[16px]">
                          <div className="flex items-center gap-[12px]">
                            <div className="bg-[#e8f0f3] flex items-center justify-center rounded-[8px] shrink-0 size-[36px]">
                              <img src={iconUrl} alt="" aria-hidden="true" className="size-[24px]" />
                            </div>
                            <p
                              className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[15px] text-[#353434]"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              {tProduct(item.product)}
                            </p>
                          </div>
                        </td>
                        {/* HS Code chip */}
                        <td className="px-[16px] py-[16px]">
                          <span
                            className="inline-flex items-center bg-[#d8e6ed] text-[#7797a7] font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] px-[10px] py-[5px] rounded-[8px] whitespace-nowrap"
                            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                          >
                            {item.hsCode}
                          </span>
                        </td>
                        {/* Top Supplier */}
                        <td className="px-[16px] py-[16px]">
                          <p
                            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[15px] text-[#353434]"
                            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                          >
                            {tCountry(item.primarySupplier)}
                          </p>
                        </td>
                        {/* Dependency — % + thin progress bar */}
                        <td className="px-[16px] py-[16px]">
                          <div className="flex flex-col gap-[4px] w-[110px]">
                            <p
                              className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              {item.dependency}%
                            </p>
                            <div className="h-[4px] w-full rounded-[99px]" style={{ backgroundColor: depColors.bg }}>
                              <div
                                className="h-full rounded-[99px]"
                                style={{ width: `${item.dependency}%`, backgroundColor: depColors.bar }}
                              />
                            </div>
                          </div>
                        </td>
                        {/* Stock days */}
                        <td className="px-[16px] py-[16px]">
                          <p
                            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[15px] text-[#353434]"
                            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                          >
                            {item.inventory} {t("dependencies.unit.days")}
                          </p>
                        </td>
                        {/* Flags — Perishable / Non-Perishable */}
                        <td className="px-[16px] py-[16px]">
                          <p
                            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[15px] text-[#353434]"
                            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                          >
                            {isPerishable(item.category) ? t("common.perishable") : t("common.nonPerishable")}
                          </p>
                        </td>
                        {/* Risk pill */}
                        <td className="px-[16px] py-[16px]">
                          <span
                            className="inline-flex items-center px-[12px] py-[4px] rounded-[9999px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px]"
                            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", backgroundColor: riskStyle.bg, color: riskStyle.text }}
                          >
                            {tRisk(item.risk)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
