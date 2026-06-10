import { useT } from "../context/LanguageContext";
import { getCountry } from "../data/countries";
import type { TranslationKey } from "../data/translations";

// Same mapping pattern as the current-imports card. "Critical" is included
// because this view's mock data uses it as a severity.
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

interface CountryOpportunityCardProps {
  product: string;
  category: string;
  hsCode: string;
  uaeDemand: number;
  uaeDemandUnit: string;
  currentTopSupplier: string;
  supplierShare: number;
  risk: string;
}

export default function CountryOpportunityCard({
  product,
  category,
  hsCode,
  uaeDemand,
  uaeDemandUnit,
  currentTopSupplier,
  supplierShare,
  risk,
}: CountryOpportunityCardProps) {
  const t = useT();
  const iconUrl = categoryIcons[category] || GrainIcon;
  const productLabel = PRODUCT_KEYS[product] ? t(PRODUCT_KEYS[product]) : product;
  const riskLabel = RISK_KEYS[risk] ? t(RISK_KEYS[risk]) : risk;
  const supplierCountry = getCountry(currentTopSupplier);
  const supplierLabel = supplierCountry ? t(supplierCountry.nameKey) : currentTopSupplier;

  const getRiskColors = (riskLevel: string) => {
    switch (riskLevel) {
      case "Critical":
        return { bg: "#faeded", text: "#cd4747" };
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

  const riskColors = getRiskColors(risk);

  return (
    <div className="relative transition-all duration-300 hover:shadow-[0px_17.634px_7.054px_rgba(140,178,196,0.06),0px_9.365px_3.746px_rgba(140,178,196,0.04),0px_3.897px_1.559px_rgba(140,178,196,0.03)] group rounded-[24px]">
      {/* Gradient Border Background on Hover */}
      <div 
        aria-hidden="true" 
        className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: 'linear-gradient(135deg, #8CB2C4 0%, #7BC4A5 25%, #D7C88D 50%, #ECCF7E 75%, #8CB2C4 100%)',
        }}
      />
      
      {/* Card Content with White Background */}
      <div className="relative bg-white rounded-[24px] p-[16px] flex flex-col gap-[16px] h-full m-[1px]">

      {/* Header: Product Info and Risk Badge */}
      <div className="flex items-start justify-between gap-[16px] w-full">
        <div className="flex items-center gap-[8px] flex-1 min-w-0">
          {/* Product Icon */}
          <div className="bg-[#d8e6ed] flex items-center justify-center rounded-[16px] shrink-0 size-[56px]">
            <img src={iconUrl} alt={category} className="size-[32px]" />
          </div>

          {/* Product Name and HS Code */}
          <div className="flex flex-col gap-[4px] justify-center min-w-0">
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[1.5] text-[#364153] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {productLabel}
            </p>
            <div className="bg-[#d8e6ed] px-[8px] py-[4px] rounded-[4px] inline-flex items-center justify-center">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#7797a7] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {hsCode}
              </p>
            </div>
          </div>
        </div>

        {/* Risk Badge */}
        <div className="px-[12px] py-[4px] rounded-[9999px] flex items-center justify-center shrink-0" style={{ backgroundColor: riskColors.bg }}>
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: riskColors.text }}>
            {riskLabel}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-0 w-full">
        <svg className="block w-full h-[0.5px]" fill="none" preserveAspectRatio="none" viewBox="0 0 346.75 0.5">
          <path d="M0.25 0.25H346.5" stroke="url(#paint0_linear_opportunity)" strokeLinecap="round" strokeWidth="0.5" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_opportunity" x1="-7.45472" x2="-7.04746" y1="0.10961" y2="12.1472">
              <stop stopColor="#8CB2C4" />
              <stop offset="0.478091" stopColor="#D7C88D" />
              <stop offset="0.855769" stopColor="#ECCF7E" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* UAE Demand and Current Top Supplier */}
      <div className="flex items-center justify-between w-full font-['Noto_Sans:Regular',sans-serif] font-normal">
        {/* UAE Demand */}
        <div className="flex flex-col gap-[6px] flex-1 min-w-0 h-[46px]">
          <p className="leading-[16px] text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("depCountry.col.uaeDemand")}
          </p>
          <p className="leading-[1.5] text-[#414042] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {uaeDemand},000 {uaeDemandUnit}
          </p>
        </div>

        {/* Current Top Supplier */}
        <div className="flex flex-col gap-[6px] flex-1 min-w-0 h-[46px]">
          <p className="leading-[16px] text-[#919396] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("depCountry.col.currentTopSupplier")}
          </p>
          <p className="leading-[1.5] text-[#414042] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {supplierLabel} ({supplierShare}%)
          </p>
        </div>
      </div>
      </div>
    </div>
  );
}