import { useState } from "react";
import svgPaths from "../../imports/MainContentContainer/svg-6bxmevgv7l";
import CountryCurrentImportCard from "./CountryCurrentImportCard";
import CountryOpportunityCard from "./CountryOpportunityCard";
import { useT } from "../context/LanguageContext";
import { getCountry } from "../data/countries";
import type { TranslationKey } from "../data/translations";

// Mock product names → translation key. Mirrors the table in Dependencies.tsx.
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

// Risk severity → translation key. Includes "Critical" (used in this view's
// "Import Opportunity" table) which the main dependencies view doesn't surface.
const RISK_KEYS: Record<string, TranslationKey> = {
  Critical: "risk.severity.critical",
  High: "risk.severity.high",
  Moderate: "risk.severity.moderate",
  Low: "risk.severity.low",
};

// Import category icons as URLs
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

// Category icon mapping
const categoryIcons: Record<string, string> = {
  "Beverages": BeveragesIcon,
  "Cleaning__Disinfection": CleaningIcon,
  "Condiments": CondimentsIcon,
  "Dairy___Eggs": DairyIcon,
  "Edible_Oils": EdibleOilsIcon,
  "Fruits": FruitsIcon,
  "Grain": GrainIcon,
  "Industrial_Chemicals": IndustrialChemicalsIcon,
  "Lab": LabIcon,
  "Legumes": LegumesIcon,
  "Live_Animals": LiveAnimalsIcon,
  "Measurement_Instruments": MeasurementInstrumentsIcon,
  "Meat": MeatIcon,
  "Medical": MedicalIcon,
  "Medical_Devices": MedicalDevicesIcon,
  "Medical_Supplies": MedicalSuppliesIcon,
  "Prepared_Food": PreparedFoodIcon,
  "SWEETENERS": SweetenersIcon,
  "Sea_Food": SeaFoodIcon,
  "Spices": SpicesIcon,
  "Vegetables": VegetablesIcon,
  "Water___Infrastruction": WaterIcon,
};

// Product icon component
function ProductIcon({ category }: { category: string }) {
  const iconUrl = categoryIcons[category] || GrainIcon;

  return (
    <div className="bg-[#e8f0f3] flex items-center justify-center relative rounded-[6px] shrink-0 size-[32px]">
      <img src={iconUrl} alt={category} className="size-[24px]" />
    </div>
  );
}

interface DependenciesByCountryProps {
  selectedCountry: string;
  activeView: "list" | "grid";
}

export default function DependenciesByCountry({ selectedCountry, activeView }: DependenciesByCountryProps) {
  const t = useT();
  // Localized name for the selected country (Arabic in AR mode, English otherwise).
  const countryLabel = (() => {
    const c = getCountry(selectedCountry);
    return c ? t(c.nameKey) : selectedCountry;
  })();
  // Translation helpers — fall back to the raw string if there's no mapping.
  const tProduct = (name: string) => (PRODUCT_KEYS[name] ? t(PRODUCT_KEYS[name]) : name);
  const tRisk = (risk: string) => (RISK_KEYS[risk] ? t(RISK_KEYS[risk]) : risk);
  const tCountry = (name: string) => {
    const c = getCountry(name);
    return c ? t(c.nameKey) : name;
  };
  // Data for "Products UAE Currently Imports from [Country]" table
  const getCurrentImportsData = (country: string) => {
    const data: Record<string, Array<{
      id: number;
      product: string;
      category: string;
      hsCode: string;
      importShare: number;
      risk: string;
    }>> = {
      "Australia": [
        { id: 1, product: "Rice", category: "Legumes", hsCode: "1006", importShare: 35, risk: "Moderate" },
        { id: 2, product: "Wheat", category: "Grain", hsCode: "1001", importShare: 18, risk: "Moderate" },
      ],
      "India": [
        { id: 1, product: "Rice", category: "Legumes", hsCode: "1006", importShare: 42, risk: "High" },
        { id: 2, product: "Tea", category: "Beverages", hsCode: "9002", importShare: 28, risk: "Moderate" },
      ],
      "Brazil": [
        { id: 1, product: "Sugar", category: "SWEETENERS", hsCode: "1701", importShare: 42, risk: "High" },
        { id: 2, product: "Beef", category: "Meat", hsCode: "0201", importShare: 28, risk: "Moderate" },
      ],
    };
    return data[country] || data["Australia"];
  };

  // Data for "Import Opportunity" table
  const getImportOpportunitiesData = (country: string) => {
    const data: Record<string, Array<{
      id: number;
      product: string;
      category: string;
      hsCode: string;
      uaeDemand: number;
      uaeDemandUnit: string;
      currentTopSupplier: string;
      supplierShare: number;
      risk: string;
    }>> = {
      "Australia": [
        { id: 1, product: "Rice", category: "Legumes", hsCode: "1006", uaeDemand: 42, uaeDemandUnit: "MT", currentTopSupplier: "India", supplierShare: 53, risk: "Critical" },
        { id: 2, product: "Sugar", category: "SWEETENERS", hsCode: "1701", uaeDemand: 35, uaeDemandUnit: "MT", currentTopSupplier: "Brazil", supplierShare: 42, risk: "High" },
        { id: 3, product: "Palm Oil", category: "Edible_Oils", hsCode: "1511", uaeDemand: 28, uaeDemandUnit: "MT", currentTopSupplier: "Indonesia", supplierShare: 54, risk: "Critical" },
        { id: 4, product: "Poultry", category: "Live_Animals", hsCode: "0207", uaeDemand: 22, uaeDemandUnit: "MT", currentTopSupplier: "Brazil", supplierShare: 45, risk: "High" },
      ],
      "India": [
        { id: 1, product: "Wheat", category: "Grain", hsCode: "1001", uaeDemand: 38, uaeDemandUnit: "MT", currentTopSupplier: "Russia", supplierShare: 31, risk: "High" },
        { id: 2, product: "Palm Oil", category: "Edible_Oils", hsCode: "1511", uaeDemand: 28, uaeDemandUnit: "MT", currentTopSupplier: "Indonesia", supplierShare: 54, risk: "Critical" },
        { id: 3, product: "Beef", category: "Meat", hsCode: "0201", uaeDemand: 25, uaeDemandUnit: "MT", currentTopSupplier: "Australia", supplierShare: 35, risk: "Moderate" },
        { id: 4, product: "Poultry", category: "Live_Animals", hsCode: "0207", uaeDemand: 22, uaeDemandUnit: "MT", currentTopSupplier: "Brazil", supplierShare: 45, risk: "High" },
      ],
      "Brazil": [
        { id: 1, product: "Rice", category: "Legumes", hsCode: "1006", uaeDemand: 42, uaeDemandUnit: "MT", currentTopSupplier: "India", supplierShare: 53, risk: "Critical" },
        { id: 2, product: "Wheat", category: "Grain", hsCode: "1001", uaeDemand: 38, uaeDemandUnit: "MT", currentTopSupplier: "Russia", supplierShare: 31, risk: "High" },
        { id: 3, product: "Palm Oil", category: "Edible_Oils", hsCode: "1511", uaeDemand: 28, uaeDemandUnit: "MT", currentTopSupplier: "Indonesia", supplierShare: 54, risk: "Critical" },
        { id: 4, product: "Tea", category: "Beverages", hsCode: "9002", uaeDemand: 20, uaeDemandUnit: "MT", currentTopSupplier: "India", supplierShare: 28, risk: "Moderate" },
      ],
    };
    return data[country] || data["Australia"];
  };

  const getRiskBadgeStyle = (risk: string) => {
    switch (risk) {
      case "Critical":
        return { bg: "#faeded", text: "#cd4747" };
      case "High":
        return { bg: "#ffe5d9", text: "#e56d47" };
      case "Moderate":
        return { bg: "#f7e9d2", text: "#a96c25" };
      default:
        return { bg: "#f4f4f4", text: "#353434" };
    }
  };

  const getProgressBarColor = (percentage: number) => {
    if (percentage >= 30) return { bg: "#fff3eb", bar: "#f57f3a" };
    return { bg: "#e5f3eb", bar: "#414042" };
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 gap-[16px] overflow-auto pb-[16px]">
      {/* Products UAE Currently Imports Section */}
      <div className="flex flex-col gap-[16px]">
        {/* Section Header */}
        <div className="flex items-center gap-[16px]">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] text-[16px] text-black whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {(() => {
              // Splits the template on `{country}` so we can render the country
              // name in bold + an accent color — it's the focus of this view.
              const parts = t("depCountry.currentImportsTitle").split("{country}");
              return (
                <>
                  {parts[0]}
                  <span className="font-['Noto_Sans:Bold',sans-serif] font-bold text-[#8cb2c4]">{countryLabel}</span>
                  {parts[1] ?? ""}
                </>
              );
            })()}
          </p>
          <div className="bg-[#e5f3eb] px-[12px] py-[4px] rounded-[9999px]">
            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              <span className="text-[#353434]">{t("detail.cepa")}</span>
              <span className="text-[#083]"> {t("cepa.active")}</span>
            </p>
          </div>
        </div>

        {/* Current Imports - Conditional View */}
        {activeView === "grid" ? (
          // Grid View
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-[16px] auto-rows-fr">
            {getCurrentImportsData(selectedCountry).map((item) => (
              <CountryCurrentImportCard
                key={item.id}
                product={item.product}
                category={item.category}
                hsCode={item.hsCode}
                importShare={item.importShare}
                risk={item.risk}
              />
            ))}
          </div>
        ) : (
          // Table View
          <div className="bg-white rounded-[16px] border border-[#e0e0e0] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-[#efefef]">
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6] w-[50px]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>#</p>
                  </th>
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.product")}</p>
                  </th>
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#353434] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.hsCode")}</p>
                  </th>
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("depCountry.col.importShare")}</p>
                  </th>
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.risk")}</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                {getCurrentImportsData(selectedCountry).map((item, index) => {
                  const progressColors = getProgressBarColor(item.importShare);
                  const riskStyle = getRiskBadgeStyle(item.risk);
                  const bgColor = index % 2 === 0 ? "bg-white" : "bg-[#f9fafa]";

                  return (
                    <tr key={item.id} className={bgColor}>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] text-[#353434] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                          {item.id}
                        </p>
                      </td>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <div className="flex gap-[8px] items-center">
                          <ProductIcon category={item.category} />
                          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] text-[#353434] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {tProduct(item.product)}
                          </p>
                        </div>
                      </td>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <div className="bg-[#d8e6ed] inline-flex items-center px-[8px] py-[8px] rounded-[8px]">
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] text-[#7797a7] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {item.hsCode}
                          </p>
                        </div>
                      </td>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <div className="flex flex-col gap-[4px] w-[104px]">
                          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] text-[#353434] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {item.importShare}%
                          </p>
                          <div className="h-[4px] rounded-[99px] w-full" style={{ backgroundColor: progressColors.bg }}>
                            <div 
                              className="h-[4px] rounded-[99px]" 
                              style={{ 
                                backgroundColor: progressColors.bar, 
                                width: `${item.importShare}%` 
                              }} 
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <div className="inline-flex items-center px-[12px] py-[4px] rounded-[9999px]" style={{ backgroundColor: riskStyle.bg }}>
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: riskStyle.text }}>
                            {tRisk(item.risk)}
                          </p>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Import Opportunity Section */}
      <div className="flex flex-col gap-[16px]">
        {/* Section Header */}
        <div className="flex items-center">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] text-[16px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("depCountry.importOpportunity")}
          </p>
        </div>

        {/* Import Opportunities - Conditional View */}
        {activeView === "grid" ? (
          // Grid View
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-[16px] auto-rows-fr">
            {getImportOpportunitiesData(selectedCountry).map((item) => (
              <CountryOpportunityCard
                key={item.id}
                product={item.product}
                category={item.category}
                hsCode={item.hsCode}
                uaeDemand={item.uaeDemand}
                uaeDemandUnit={item.uaeDemandUnit}
                currentTopSupplier={item.currentTopSupplier}
                supplierShare={item.supplierShare}
                risk={item.risk}
              />
            ))}
          </div>
        ) : (
          // Table View
          <div className="bg-white rounded-[16px] border border-[#e0e0e0] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-[#efefef]">
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6] w-[50px]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>#</p>
                  </th>
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.product")}</p>
                  </th>
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#353434] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.hsCode")}</p>
                  </th>
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("depCountry.col.uaeDemand")}</p>
                  </th>
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("depCountry.col.currentTopSupplier")}</p>
                  </th>
                  <th className="px-[8px] py-[16px] text-start border-b border-[#aec9d6]">
                    <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[22px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("dependencies.col.risk")}</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                {getImportOpportunitiesData(selectedCountry).map((item, index) => {
                  const riskStyle = getRiskBadgeStyle(item.risk);
                  const bgColor = index % 2 === 0 ? "bg-white" : "bg-[#f9fafa]";
                  
                  return (
                    <tr key={item.id} className={bgColor}>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] text-[#353434] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                          {item.id}
                        </p>
                      </td>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <div className="flex gap-[8px] items-center">
                          <ProductIcon category={item.category} />
                          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] text-[#353434] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {tProduct(item.product)}
                          </p>
                        </div>
                      </td>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <div className="bg-[#d8e6ed] inline-flex items-center px-[8px] py-[8px] rounded-[8px]">
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[1.5] text-[#7797a7] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {item.hsCode}
                          </p>
                        </div>
                      </td>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] text-[#353434] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                          {item.uaeDemand}K<sub className="text-[11px]">{item.uaeDemandUnit}</sub>
                        </p>
                      </td>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] text-[#353434] text-[16px] tracking-[-0.48px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                          {tCountry(item.currentTopSupplier)} ({item.supplierShare}%)
                        </p>
                      </td>
                      <td className="px-[8px] py-[16px] border-b border-[#aec9d6]">
                        <div className="inline-flex items-center px-[12px] py-[4px] rounded-[9999px]" style={{ backgroundColor: riskStyle.bg }}>
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: riskStyle.text }}>
                            {tRisk(item.risk)}
                          </p>
                        </div>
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
  );
}