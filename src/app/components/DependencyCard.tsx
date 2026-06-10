import svgPaths from "../../imports/Card/svg-s1rwfjrylr";
import { imgGroup } from "../../imports/Card/svg-sfezl";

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

import { useT } from "../context/LanguageContext";
import { getCountry } from "../data/countries";
import type { TranslationKey } from "../data/translations";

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
const RISK_KEYS: Record<string, TranslationKey> = {
  High: "risk.severity.high",
  Moderate: "risk.severity.moderate",
  Low: "risk.severity.low",
};

interface DependencyCardProps {
  product: string;
  category: string;
  hsCode: string;
  primarySupplier: string;
  dependency: number;
  alternateSuppliers: string;
  uaeConsumption: string;
  uaeConsumptionUnit: string;
  inventory: number;
  inventoryStatus: string;
  topImporters: string;
  intlPrice: number;
  priceChange: number;
  mfgCapacity: string;
  risk: string;
}

export default function DependencyCard({
  product,
  category,
  hsCode,
  primarySupplier,
  dependency,
  alternateSuppliers,
  uaeConsumption,
  uaeConsumptionUnit,
  inventory,
  inventoryStatus,
  topImporters,
  intlPrice,
  priceChange,
  mfgCapacity,
  risk,
}: DependencyCardProps) {
  const t = useT();
  const tProduct = (n: string) => PRODUCT_KEYS[n] ? t(PRODUCT_KEYS[n]) : n;
  const tCountry = (n: string) => { const c = getCountry(n); return c ? t(c.nameKey) : n; };
  const tRisk = (r: string) => RISK_KEYS[r] ? t(RISK_KEYS[r]) : r;
  const iconUrl = categoryIcons[category] || GrainIcon;

  const getRiskColors = (riskLevel: string) => {
    switch (riskLevel) {
      case "High":
        return { bg: "#faeded", text: "#cd4747" };
      case "Moderate":
        return { bg: "#fff3eb", text: "#e06a2b" };
      case "Low":
        return { bg: "#e5f3eb", text: "#083" };
      default:
        return { bg: "#f4f4f4", text: "#353434" };
    }
  };

  const getProgressColors = (percentage: number) => {
    if (percentage >= 50) {
      return { bg: "#faeded", bar: "#f5555c" };
    } else if (percentage >= 40) {
      return { bg: "#fff3eb", bar: "#f57f3a" };
    }
    return { bg: "#fff3eb", bar: "#083" };
  };

  const getInventoryColor = (status: string) => {
    switch (status) {
      case "good":
        return "#083";
      case "warning":
        return "#f57f3a";
      case "critical":
        return "#f5555c";
      default:
        return "#353434";
    }
  };

  const riskColors = getRiskColors(risk);
  const progressColors = getProgressColors(dependency);
  const inventoryColor = getInventoryColor(inventoryStatus);
  const priceColor = priceChange >= 0 ? "#cd4747" : "#083";

  return (
    <div className="relative transition-all duration-300 hover:shadow-[0px_17.634px_7.054px_rgba(140,178,196,0.06),0px_9.365px_3.746px_rgba(140,178,196,0.04),0px_3.897px_1.559px_rgba(140,178,196,0.03)] group rounded-[20px]">
      {/* Gradient Border Background on Hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(135deg, #8CB2C4 0%, #7BC4A5 25%, #D7C88D 50%, #ECCF7E 75%, #8CB2C4 100%)',
        }}
      />

      {/* Card Content with White Background */}
      <div className="relative bg-white rounded-[20px] p-[16px] flex flex-col gap-[16px] h-full m-[1px]">

        {/* Header: Product Info and Risk Badge */}
        <div className="flex items-start justify-between gap-[16px] w-full">
          <div className="flex gap-[8px] items-center">
            {/* Product Icon */}
            <div className="bg-[#d8e6ed] flex items-center justify-center rounded-[16px] shrink-0 size-[56px]">
              <img src={iconUrl} alt={category} className="size-[32px]" />
            </div>
            {/* Product Name & HS Code */}
            <div className="flex flex-col gap-[4px] justify-center">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {tProduct(product)}
              </p>
              <div className="bg-[#d8e6ed] flex gap-[4px] items-center justify-center px-[8px] py-[4px] rounded-[4px] w-fit">
                <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#7797a7] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                  {hsCode}
                </p>
              </div>
            </div>
          </div>
          {/* Risk Badge */}
          <div className="flex gap-[4px] items-center justify-center px-[8px] py-[4px] rounded-[9999px] shrink-0" style={{ backgroundColor: riskColors.bg }}>
            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: riskColors.text }}>
              {tRisk(risk)}
            </p>
          </div>
        </div>

        {/* Gradient Divider */}
        <div className="h-[0.5px] w-full">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
            <path d="M0.25 0.25H340.5" stroke="url(#paint0_linear)" strokeLinecap="round" strokeWidth="0.5" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear" x1="-7.32121" x2="-6.90679" y1="0.10961" y2="12.1467">
                <stop stopColor="#8CB2C4" />
                <stop offset="0.478091" stopColor="#D7C88D" />
                <stop offset="0.855769" stopColor="#ECCF7E" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Content Sections */}
        <div className="flex flex-col gap-[8px] w-full">
          {/* Primary Supplier & Dependency */}
          <div className="flex items-start justify-between w-full">
            <div className="flex flex-col gap-[6px] h-[46px]">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("dependencies.col.primarySupplier")}
              </p>
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] text-[#414042] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {tCountry(primarySupplier)}
              </p>
            </div>
            <div className="flex flex-col gap-[6px]">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("depCard.dependency")}
              </p>
              <div className="flex flex-col items-end w-[100px]">
                <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[18px] text-[#353434] text-[14px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                  {dependency}%
                </p>
                {/* Progress Bar */}
                <div className="bg-[#faeded] h-[4px] rounded-[99px] w-full">
                  <div className="h-full rounded-[99px]" style={{ width: `${dependency}%`, backgroundColor: progressColors.bar }} />
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[0.5px] w-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
              <path d="M0.25 0.25H340.5" stroke="#BFD0EC" strokeLinecap="round" strokeOpacity="0.8" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Alternate Suppliers */}
          <div className="flex flex-col gap-[6px] w-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("depCard.alternateSuppliers")}
            </p>
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] text-[#414042] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {alternateSuppliers}
            </p>
          </div>

          {/* Divider */}
          <div className="h-[0.5px] w-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
              <path d="M0.25 0.25H340.5" stroke="#BFD0EC" strokeLinecap="round" strokeOpacity="0.8" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Top UAE Importers */}
          <div className="flex flex-col gap-[6px] w-full">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("depCard.topImporters")}
            </p>
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] text-[#414042] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {topImporters}
            </p>
          </div>

          {/* Divider */}
          <div className="h-[0.5px] w-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
              <path d="M0.25 0.25H340.5" stroke="#BFD0EC" strokeLinecap="round" strokeOpacity="0.8" strokeWidth="0.5" />
            </svg>
          </div>

          {/* UAE Consumption & Inventory */}
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col gap-[6px] whitespace-nowrap">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("depCard.uaeConsum")}
              </p>
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] text-[#414042] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {uaeConsumption} {uaeConsumptionUnit}
              </p>
            </div>
            <div className="flex flex-col gap-[6px]">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("depCard.inventory")}
              </p>
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: inventoryColor }}>
                {inventory} {t("depCard.days")}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-[0.5px] w-full">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 340.75 0.5">
              <path d="M0.25 0.25H340.5" stroke="#BFD0EC" strokeLinecap="round" strokeOpacity="0.8" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Mfg. Capacity & Intl. Price */}
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col gap-[6px] leading-[16px] text-[12px] whitespace-nowrap font-['Noto_Sans:Regular',sans-serif] font-normal">
              <p className="text-[#919396]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("dependencies.col.mfgCapacity")}
              </p>
              <p className="text-[#353434] tracking-[-0.36px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {mfgCapacity}
              </p>
            </div>
            <div className="flex flex-col h-[46px] justify-between">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[16px] text-[#919396] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("depCard.intlPrice")}
              </p>
              <div className="flex gap-[8px] items-center">
                <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] text-[#414042] text-[16px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                  {intlPrice} $ / MT
                </p>
                {priceChange !== 0 && (
                  <div className="flex gap-[4px] items-center">
                    <div className="h-[9.625px] w-[14px]" style={{ transform: priceChange < 0 ? 'rotate(180deg)' : 'none' }}>
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3538 9.88233">
                        <path d={svgPaths.p261a3980} fill={priceChange > 0 ? "#F5555C" : "#083"} />
                      </svg>
                    </div>
                    <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[0] text-[12px] tracking-[-0.36px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: priceColor }}>
                      {priceChange > 0 ? '+' : ''}{priceChange}% {t("depCard.mom")}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}