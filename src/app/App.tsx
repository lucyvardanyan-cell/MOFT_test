import { useState } from "react";
import { FileText, ChevronDown, ChevronUp, X, Calendar, AlertTriangle } from "lucide-react";
import svgPaths from "../imports/RiskIntelligenceDetailsV2/svg-ah73b0vlif";
import imgUserProfileImage from "../imports/RiskIntelligenceDetailsV2/d60f323e448b8a6a85a40a1d45dbb3c1ddd962c0.png";
import { imgGroup, imgGroup1, imgGroup2, imgGroup3 } from "../imports/RiskIntelligenceDetailsV2/svg-0alhe";
import LogoComponent from "../imports/Logo-1/Logo";
import LogoIconOnly from "../imports/Logo-1-1/Logo-2050-895";
import VuesaxLinearMessageAi from "../imports/VuesaxLinearMessageAi/VuesaxLinearMessageAi";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import RiskListScreen from "./components/RiskListScreen";
import GlobalMonitor from "./components/GlobalMonitor";
import GlobalSearchResults from "./components/GlobalSearchResults";
import AIChat from "./components/AIChat";
import Dependencies from "./components/Dependencies";
import DependencyDetail from "./pages/DependencyDetail";
import CriticalGoods from "./components/CriticalGoods";
import CriticalGoodsDetail from "./pages/CriticalGoodsDetail";
import { CRITICAL_GOODS } from "./data/criticalGoodsData";
import UseCaseSwitcher, { type UseCase } from "./components/UseCaseSwitcher";
import TradeOverview from "./pages/TradeOverview";
import TradeHighlights from "./pages/TradeHighlights";
import NotificationBell from "./components/NotificationBell";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { useT, useLanguage } from "./context/LanguageContext";
import type { TranslationKey } from "./data/translations";
import { getActiveRisks, getArchivedRisks } from "./data/api/risks";
import Frame2 from "../imports/Frame2147225150/Frame2147225150";
import svgPathsFrame2 from "../imports/Frame2147225150/svg-h687ssdz79";
import { imgGroup1 as imgGroupFrame2 } from "../imports/Frame2147225150/svg-7i27k";

// Mock data for impact chain table
const impactChainData = [
  { product: "Petroleum Products", hsCode: "2710", impactType: "Direct", dependency: 32, stock: 45, inTransit: "12.0K MT" },
  { product: "Fertilizers", hsCode: "3102", impactType: "Direct", dependency: 28, stock: 60, inTransit: "3.2K MT" },
  { product: "Rice", hsCode: "1006", impactType: "Indirect", dependency: 53, stock: 90, inTransit: "8.5K MT" },
  { product: "Wheat", hsCode: "1001", impactType: "Direct", dependency: 41, stock: 75, inTransit: "15.2K MT" },
  { product: "Machinery Parts", hsCode: "8483", impactType: "Indirect", dependency: 18, stock: 120, inTransit: "2.1K MT" },
  { product: "Pharmaceuticals", hsCode: "3004", impactType: "Direct", dependency: 22, stock: 180, inTransit: "850 MT" },
  { product: "Plastics", hsCode: "3901", impactType: "Indirect", dependency: 35, stock: 55, inTransit: "4.8K MT" },
  { product: "Steel Products", hsCode: "7208", impactType: "Direct", dependency: 44, stock: 40, inTransit: "22.5K MT" },
  { product: "Chemicals", hsCode: "2902", impactType: "Direct", dependency: 38, stock: 65, inTransit: "6.3K MT" },
  { product: "Textiles", hsCode: "5205", impactType: "Indirect", dependency: 15, stock: 95, inTransit: "3.7K MT" },
];

// Detail page data for each risk
const riskDetailData: Record<number, {
  title: string;
  breadcrumb: string;
  impactChain: Array<{ product: string; hsCode: string; impactType: string; dependency: number; stock: number; inTransit: string; }>;
}> = {
  1: {
    title: "Strait of Hormuz Blockade",
    titleKey: "riskList.straitOfHormuzBlockade",
    subtitleKey: "riskList.straitOfHormuzBlockade.sub",
    categoryKey: "risk.category.supplyChain",
    breadcrumb: "Strait of Hormuz Closure",
    impactChain: impactChainData
  },
  2: {
    title: "Red Sea Shipping Disruption",
    breadcrumb: "Red Sea Shipping Threat",
    impactChain: [
      { product: "Container Goods", hsCode: "9999", impactType: "Direct", dependency: 45, stock: 35, inTransit: "28.5K TEU" },
      { product: "Crude Oil", hsCode: "2709", impactType: "Direct", dependency: 38, stock: 50, inTransit: "185K BBL" },
      { product: "Electronics", hsCode: "8517", impactType: "Indirect", dependency: 42, stock: 65, inTransit: "4.8K MT" },
      { product: "Textiles", hsCode: "6204", impactType: "Indirect", dependency: 28, stock: 80, inTransit: "6.2K MT" },
      { product: "Automotive Parts", hsCode: "8708", impactType: "Direct", dependency: 35, stock: 55, inTransit: "3.5K MT" },
      { product: "Coffee", hsCode: "0901", impactType: "Indirect", dependency: 24, stock: 95, inTransit: "2.1K MT" },
      { product: "Furniture", hsCode: "9403", impactType: "Indirect", dependency: 19, stock: 110, inTransit: "1.8K MT" }
    ]
  },
  3: {
    title: "Suez Canal Traffic Congestion",
    breadcrumb: "Suez Canal Disruption",
    impactChain: [
      { product: "Container Freight", hsCode: "9999", impactType: "Direct", dependency: 40, stock: 42, inTransit: "32.0K TEU" },
      { product: "Grain", hsCode: "1001", impactType: "Direct", dependency: 36, stock: 68, inTransit: "18.5K MT" },
      { product: "Machinery", hsCode: "8479", impactType: "Indirect", dependency: 30, stock: 88, inTransit: "5.2K MT" },
      { product: "Chemicals", hsCode: "2902", impactType: "Direct", dependency: 33, stock: 62, inTransit: "7.8K MT" },
      { product: "Steel", hsCode: "7208", impactType: "Direct", dependency: 38, stock: 48, inTransit: "15.0K MT" },
      { product: "Plastics", hsCode: "3920", impactType: "Indirect", dependency: 25, stock: 75, inTransit: "3.9K MT" }
    ]
  },
  4: {
    title: "South China Sea Maritime Tensions",
    breadcrumb: "South China Sea Tensions",
    impactChain: [
      { product: "Electronics", hsCode: "8517", impactType: "Direct", dependency: 48, stock: 38, inTransit: "8.2K MT" },
      { product: "Auto Parts", hsCode: "8708", impactType: "Direct", dependency: 42, stock: 52, inTransit: "6.5K MT" },
      { product: "Semiconductors", hsCode: "8542", impactType: "Direct", dependency: 55, stock: 25, inTransit: "850 MT" },
      { product: "Textiles", hsCode: "6204", impactType: "Indirect", dependency: 32, stock: 72, inTransit: "9.1K MT" },
      { product: "Plastics", hsCode: "3901", impactType: "Indirect", dependency: 28, stock: 65, inTransit: "4.2K MT" },
      { product: "Machinery", hsCode: "8479", impactType: "Direct", dependency: 36, stock: 58, inTransit: "5.8K MT" }
    ]
  },
  5: {
    title: "Panama Canal Water Shortage",
    breadcrumb: "Panama Canal Delays",
    impactChain: [
      { product: "LNG", hsCode: "2711", impactType: "Direct", dependency: 52, stock: 28, inTransit: "95K CBM" },
      { product: "Container Goods", hsCode: "9999", impactType: "Direct", dependency: 44, stock: 40, inTransit: "25.5K TEU" },
      { product: "Grain", hsCode: "1005", impactType: "Direct", dependency: 38, stock: 70, inTransit: "22.0K MT" },
      { product: "Automobiles", hsCode: "8703", impactType: "Indirect", dependency: 30, stock: 85, inTransit: "3.2K Units" },
      { product: "Chemicals", hsCode: "2902", impactType: "Direct", dependency: 34, stock: 62, inTransit: "8.5K MT" },
      { product: "Lumber", hsCode: "4407", impactType: "Indirect", dependency: 22, stock: 95, inTransit: "12.0K CBM" }
    ]
  },
  6: {
    title: "Gibraltar Strait Monitoring Operations",
    breadcrumb: "Strait of Gibraltar Monitoring",
    impactChain: [
      { product: "Container Goods", hsCode: "9999", impactType: "Direct", dependency: 28, stock: 68, inTransit: "18.2K TEU" },
      { product: "Crude Oil", hsCode: "2709", impactType: "Direct", dependency: 32, stock: 58, inTransit: "125K BBL" },
      { product: "Natural Gas", hsCode: "2711", impactType: "Indirect", dependency: 24, stock: 75, inTransit: "42K CBM" },
      { product: "Grain", hsCode: "1001", impactType: "Indirect", dependency: 20, stock: 88, inTransit: "8.5K MT" }
    ]
  },
  7: {
    title: "Malacca Strait Security Watch",
    breadcrumb: "Strait of Malacca Watch",
    impactChain: [
      { product: "Crude Oil", hsCode: "2709", impactType: "Direct", dependency: 42, stock: 45, inTransit: "245K BBL" },
      { product: "Palm Oil", hsCode: "1511", impactType: "Direct", dependency: 38, stock: 62, inTransit: "15.5K MT" },
      { product: "Container Goods", hsCode: "9999", impactType: "Direct", dependency: 36, stock: 55, inTransit: "28.0K TEU" },
      { product: "Electronics", hsCode: "8517", impactType: "Indirect", dependency: 30, stock: 72, inTransit: "6.2K MT" },
      { product: "Chemicals", hsCode: "2902", impactType: "Indirect", dependency: 26, stock: 80, inTransit: "5.8K MT" }
    ]
  },
  8: {
    title: "Singapore Strait High Traffic Volume",
    breadcrumb: "Singapore Strait Activity",
    impactChain: [
      { product: "Container Goods", hsCode: "9999", impactType: "Direct", dependency: 40, stock: 48, inTransit: "35.5K TEU" },
      { product: "Petroleum Products", hsCode: "2710", impactType: "Direct", dependency: 36, stock: 52, inTransit: "18.0K MT" },
      { product: "Chemicals", hsCode: "2902", impactType: "Direct", dependency: 32, stock: 65, inTransit: "9.2K MT" },
      { product: "Electronics", hsCode: "8517", impactType: "Indirect", dependency: 28, stock: 75, inTransit: "5.5K MT" },
      { product: "Machinery", hsCode: "8479", impactType: "Indirect", dependency: 24, stock: 82, inTransit: "4.0K MT" }
    ]
  },
  9: {
    title: "Turkish Straits Commercial Traffic",
    breadcrumb: "Turkish Straits Passage",
    impactChain: [
      { product: "Grain", hsCode: "1001", impactType: "Direct", dependency: 44, stock: 62, inTransit: "28.5K MT" },
      { product: "Crude Oil", hsCode: "2709", impactType: "Direct", dependency: 40, stock: 55, inTransit: "165K BBL" },
      { product: "Iron & Steel", hsCode: "7208", impactType: "Direct", dependency: 35, stock: 68, inTransit: "18.0K MT" },
      { product: "Sunflower Oil", hsCode: "1512", impactType: "Indirect", dependency: 28, stock: 78, inTransit: "6.5K MT" },
      { product: "Fertilizers", hsCode: "3102", impactType: "Indirect", dependency: 32, stock: 70, inTransit: "8.2K MT" }
    ]
  }
};

function Logo({ isCollapsed }: { isCollapsed?: boolean }) {
  if (isCollapsed) {
    // Show only the logo icon when collapsed
    return (
      <div className="flex items-center justify-center w-full">
        <LogoIconOnly />
      </div>
    );
  }
  return <LogoComponent />;
}

function Group() {
  return (
    <div className="absolute inset-[5.21%_5.21%_5.21%_5.25%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.26px_-1.25px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9084 17.9167">
        <g id="Group">
          <path d={svgPaths.p27374d00} fill="url(#paint0_linear_1_4260)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4260" x1="-0.398495" x2="17.8918" y1="-2.51533" y2="-0.954696">
            <stop stopColor="#8CB2C4" />
            <stop offset="0.478091" stopColor="#D7C88D" />
            <stop offset="0.855769" stopColor="#ECCF7E" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group />
    </div>
  );
}

function ArrowDown() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="arrow-down-02 1">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="arrow-down-02 1">
          <path d={svgPaths.p34766a40} fill="var(--fill-0, #CECECE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Icon({ isCollapsed }: { isCollapsed?: boolean }) {
  const t = useT();
  return (
    <div className="h-[40px] relative rounded-[12px] shrink-0" style={{ width: isCollapsed ? '40px' : '100%', backgroundImage: "linear-gradient(109.616deg, rgba(140, 178, 196, 0.1) 3.1544%, rgba(215, 200, 141, 0.1) 42.162%, rgba(236, 207, 126, 0.1) 76.19%, rgba(255, 240, 200, 0.1) 91.631%)" }} data-name="icon">
      <div aria-hidden="true" className="absolute border-[#8cb2c4] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_3px_10px_0px_rgba(160,184,181,0.32)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[8px] relative size-full" style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="icons">
            <ClipPathGroup />
          </div>
          {!isCollapsed && (
            <>
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#353434] text-[14px] text-center tracking-[-0.42px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("nav.supplyChain")}
              </p>
              <ArrowDown />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Group1({ isActive }: { isActive: boolean }) {
  const fillColor = isActive ? "white" : "#353434";
  return (
    <div className="absolute inset-[8.64%_11%_5.36%_11%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.16px_-1.2px] mask-size-[23.04px_23.04px]" style={{ maskImage: `url('${imgGroup1}')` }} data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.6 17.2">
        <g id="Group">
          <path d={svgPaths.p22b9a70} fill={fillColor} id="Vector" />
          <path d={svgPaths.p84c780} fill={fillColor} id="Vector_2" />
          <path d={svgPaths.p1185be00} fill={fillColor} id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup1({ isActive }: { isActive: boolean }) {
  return (
    <div className="absolute contents inset-[3.64%_2%_0.36%_2%]" data-name="Clip path group">
      <Group1 isActive={isActive} />
    </div>
  );
}

function Frame({ currentView, onNavigateToGlobalMonitor, onNavigateToRiskIntelligence, onNavigateToDependencies, isCollapsed }: { currentView: string, onNavigateToGlobalMonitor: () => void, onNavigateToRiskIntelligence: () => void, onNavigateToDependencies: () => void, isCollapsed: boolean }) {
  const t = useT();
  const isGlobalMonitorActive = currentView === "globalMonitor";
  const isRiskIntelligenceActive = currentView === "list" || currentView === "detail";
  const isDependenciesActive = currentView === "dependencies" || currentView === "dependencyDetail";

  return (
    <div className="content-stretch flex flex-col gap-[8px] relative shrink-0" style={{ width: isCollapsed ? '40px' : '100%', alignItems: isCollapsed ? 'center' : 'flex-start' }}>
      <button
        onClick={onNavigateToGlobalMonitor}
        className={`h-[40px] relative rounded-[12px] shrink-0 cursor-pointer transition-colors ${isGlobalMonitorActive ? 'bg-[#414042] drop-shadow-[0px_8px_7px_rgba(112,113,127,0.2)]' : 'bg-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.7)]'}`}
        style={{ width: isCollapsed ? '40px' : '100%' }}
        data-name="Menu tab"
      >
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[8px] relative size-full" style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="icons">
              <div className="absolute inset-[5.21%_5.09%_5.21%_5.33%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9167 17.9167">
                  <path d={svgPaths.p2067e180} fill={isGlobalMonitorActive ? "white" : "#353434"} id="Vector" />
                </svg>
              </div>
              <div className="absolute inset-[7.45%_48.69%_31.54%_7.57%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.74921 12.2014">
                  <path d={svgPaths.p314e3580} fill={isGlobalMonitorActive ? "white" : "#353434"} id="Vector" />
                </svg>
              </div>
              <div className="absolute inset-[68.83%_22.74%_5.33%_43.36%]" data-name="Vector">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.78108 5.16771">
                  <path d={svgPaths.p294cb800} fill={isGlobalMonitorActive ? "white" : "#353434"} id="Vector" />
                </svg>
              </div>
            </div>
            {!isCollapsed && (
              <p className={`font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-center tracking-[-0.42px] whitespace-nowrap ${isGlobalMonitorActive ? 'text-white' : 'text-[#353434]'}`} style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("nav.globalMonitor")}
              </p>
            )}
          </div>
        </div>
      </button>
      <button
        onClick={onNavigateToRiskIntelligence}
        className={`h-[40px] relative rounded-[12px] shrink-0 cursor-pointer transition-colors ${isRiskIntelligenceActive ? 'bg-[#414042] drop-shadow-[0px_8px_7px_rgba(112,113,127,0.2)]' : 'bg-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.7)]'}`}
        style={{ width: isCollapsed ? '40px' : '100%' }}
        data-name="Menu tab"
      >
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[8px] relative size-full" style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="icons">
              <ClipPathGroup1 isActive={isRiskIntelligenceActive} />
            </div>
            {!isCollapsed && (
              <p className={`font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-center tracking-[-0.42px] whitespace-nowrap ${isRiskIntelligenceActive ? 'text-white' : 'text-[#353434]'}`} style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("nav.riskIntelligence")}
              </p>
            )}
          </div>
        </div>
      </button>
      
      {/* ANALYZE Section Label */}
      {!isCollapsed && (
        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#70717f] text-[10px] tracking-[0.4px] w-full mt-[8px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
          {t("nav.section.analyze")}
        </p>
      )}
      
      <button
        onClick={onNavigateToDependencies}
        className={`h-[40px] relative rounded-[12px] shrink-0 cursor-pointer transition-colors ${isDependenciesActive ? 'bg-[#414042] drop-shadow-[0px_8px_7px_rgba(112,113,127,0.2)]' : 'bg-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.7)]'}`}
        style={{ width: isCollapsed ? '40px' : '100%' }}
        data-name="Menu tab"
      >
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[8px] relative size-full" style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="icons">
              <ClipPathGroup2 isActive={isDependenciesActive} />
            </div>
            {!isCollapsed && (
              <p className={`font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-center tracking-[-0.42px] whitespace-nowrap ${isDependenciesActive ? 'text-white' : 'text-[#353434]'}`} style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("nav.dependencies")}
              </p>
            )}
          </div>
        </div>
      </button>
    </div>
  );
}

function Group2({ isActive }: { isActive: boolean }) {
  const fillColor = isActive ? "white" : "#353434";
  return (
    <div className="absolute inset-[5.21%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1.25px_-1.25px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9167 17.9167">
        <g id="Group">
          <path d={svgPaths.p13454900} fill={fillColor} id="Vector" />
          <path d={svgPaths.p81b800} fill={fillColor} id="Vector_2" />
          <path d={svgPaths.p27d65580} fill={fillColor} id="Vector_3" />
          <path d={svgPaths.p3ac09300} fill={fillColor} id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup2({ isActive }: { isActive: boolean }) {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group2 isActive={isActive} />
    </div>
  );
}

function Frame1({ isCollapsed }: { isCollapsed: boolean }) {
  return (
    <div className="content-stretch flex flex-col gap-[8px] relative shrink-0" style={{ width: isCollapsed ? '40px' : '100%', alignItems: isCollapsed ? 'center' : 'flex-start' }}>
      <div className="bg-[rgba(255,255,255,0.5)] h-[40px] relative rounded-[12px] shrink-0" style={{ width: isCollapsed ? '40px' : '100%' }} data-name="Menu tab">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[8px] relative size-full" style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="icons">
              <ClipPathGroup2 isActive={false} />
            </div>
            {!isCollapsed && (
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#353434] text-[14px] text-center tracking-[-0.42px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                Dependencies
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Group3({ isActive }: { isActive: boolean }) {
  const fillColor = isActive ? "white" : "#353434";
  return (
    <div className="absolute inset-[5.21%_9.38%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-2.25px_-1.25px] mask-size-[24px_24px]" style={{ maskImage: `url('${imgGroup}')` }} data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.25 17.9167">
        <g id="Group">
          <path d={svgPaths.p25487e00} fill={fillColor} id="Vector" />
          <path d={svgPaths.p3d932380} fill={fillColor} id="Vector_2" />
          <path d={svgPaths.p2366800} fill={fillColor} id="Vector_3" />
          <path d={svgPaths.p2577b00} fill={fillColor} id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function ClipPathGroup3({ isActive }: { isActive: boolean }) {
  return (
    <div className="absolute contents inset-0" data-name="Clip path group">
      <Group3 isActive={isActive} />
    </div>
  );
}

/** A single nav button — used by the TradeKPI sidebar items. The Supply
 *  Chain sidebar still uses its own bespoke buttons (kept for design
 *  fidelity with the Figma export). */
function NavMenuButton({
  label,
  isActive,
  isCollapsed,
  onClick,
  icon,
}: {
  label: string;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: () => void;
  icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`h-[40px] relative rounded-[12px] shrink-0 cursor-pointer transition-colors ${isActive ? 'bg-[#414042] drop-shadow-[0px_8px_7px_rgba(112,113,127,0.2)]' : 'bg-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.7)]'}`}
      style={{ width: isCollapsed ? '40px' : '100%' }}
      data-name="Menu tab"
    >
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[8px] relative size-full" style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
          <div className="overflow-clip relative shrink-0 size-[20px]">{icon}</div>
          {!isCollapsed && (
            <p className={`font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-center tracking-[-0.42px] whitespace-nowrap ${isActive ? 'text-white' : 'text-[#353434]'}`} style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {label}
            </p>
          )}
        </div>
      </div>
    </button>
  );
}

/** Lucide-equivalent SVG icons for the TradeKPI sidebar. Matched in stroke
 *  weight to the supply-chain icons. */
function TradeOverviewIcon({ isActive }: { isActive: boolean }) {
  const color = isActive ? "white" : "#353434";
  return (
    <svg viewBox="0 0 20 20" fill="none" className="size-full">
      <path d="M3 17V8M3 8L7 4L11 8L17 3M17 3H13M17 3V7" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 17H17" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
function TradeHighlightsIcon({ isActive }: { isActive: boolean }) {
  const color = isActive ? "white" : "#353434";
  return (
    <svg viewBox="0 0 20 20" fill="none" className="size-full">
      <path d="M10 2L12.39 6.84L17.5 7.57L13.75 11.23L14.78 16.5L10 14L5.22 16.5L6.25 11.23L2.5 7.57L7.61 6.84L10 2Z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

interface LeftNavProps {
  currentView: string;
  useCase: UseCase;
  onUseCaseChange: (next: UseCase) => void;
  // Supply Chain nav handlers
  onNavigateToGlobalMonitor: () => void;
  onNavigateToRiskIntelligence: () => void;
  onNavigateToDependencies: () => void;
  onNavigateToCriticalGoods: () => void;
  // TradeKPI nav handlers
  onNavigateToTradeOverview: () => void;
  onNavigateToTradeHighlights: () => void;
  isCollapsed: boolean;
}

function LeftNav({
  currentView,
  useCase,
  onUseCaseChange,
  onNavigateToGlobalMonitor,
  onNavigateToRiskIntelligence,
  onNavigateToDependencies,
  onNavigateToCriticalGoods,
  onNavigateToTradeOverview,
  onNavigateToTradeHighlights,
  isCollapsed,
}: LeftNavProps) {
  const t = useT();
  return (
    <div className="content-stretch flex flex-col gap-[16px] relative shrink-0" style={{ width: isCollapsed ? '40px' : '167px', alignItems: isCollapsed ? 'center' : 'flex-start', transition: 'all 0.3s ease' }} data-name="Left nav">
      {/* Use-case switcher (replaces the static "Supply Chain" pill) */}
      <UseCaseSwitcher value={useCase} onChange={onUseCaseChange} isCollapsed={isCollapsed} />

      {/* Gradient divider between the use-case chip and the nav items */}
      <div className="h-0 relative shrink-0" style={{ width: isCollapsed ? '40px' : '100%' }}>
        <div className="absolute inset-[-0.25px_-0.15%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 167.5 0.5">
            <path d="M0.25 0.25H167.25" id="Line 16" stroke="url(#paint0_linear_1_4371)" strokeLinecap="round" strokeWidth="0.5" />
            <defs>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_4371" x1="-3.46607" x2="-2.62485" y1="0.10961" y2="12.102">
                <stop stopColor="#8CB2C4" />
                <stop offset="0.478091" stopColor="#D7C88D" />
                <stop offset="0.855769" stopColor="#ECCF7E" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {useCase === "supplyChain" ? (
        // ── Supply Chain nav (original items) ──────────────────────────
        <>
          <Frame currentView={currentView} onNavigateToGlobalMonitor={onNavigateToGlobalMonitor} onNavigateToRiskIntelligence={onNavigateToRiskIntelligence} onNavigateToDependencies={onNavigateToDependencies} isCollapsed={isCollapsed} />
          {!isCollapsed && (
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#70717f] text-[10px] tracking-[0.4px] w-full" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("nav.section.utility")}
            </p>
          )}
          <button
            onClick={onNavigateToCriticalGoods}
            className={`h-[40px] relative rounded-[12px] shrink-0 cursor-pointer transition-colors ${currentView === 'criticalGoods' ? 'bg-[#414042] drop-shadow-[0px_8px_7px_rgba(112,113,127,0.2)]' : 'bg-[rgba(255,255,255,0.5)] hover:bg-[rgba(255,255,255,0.7)]'}`}
            style={{ width: isCollapsed ? '40px' : '100%' }}
            data-name="Menu tab"
          >
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[10px] items-center px-[12px] py-[8px] relative size-full" style={{ justifyContent: isCollapsed ? 'center' : 'flex-start' }}>
                <div className="overflow-clip relative shrink-0 size-[20px]" data-name="icons">
                  <ClipPathGroup3 isActive={currentView === 'criticalGoods'} />
                </div>
                {!isCollapsed && (
                  <p className={`font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-center tracking-[-0.42px] whitespace-nowrap ${currentView === 'criticalGoods' ? 'text-white' : 'text-[#353434]'}`} style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("nav.criticalGoods")}
                  </p>
                )}
              </div>
            </div>
          </button>
        </>
      ) : (
        // ── TradeKPI nav — currently a single entry (Trade Overview).
        //  "Trade Intelligence" was removed at the client's request; the
        //  underlying view, route and TradeHighlights.tsx page remain in
        //  place as inert infrastructure so they can be re-added later by
        //  uncommenting the second NavMenuButton.
        <div className="flex flex-col gap-[8px]" style={{ width: isCollapsed ? '40px' : '100%' }}>
          <NavMenuButton
            label={t("tradeKpi.nav.overview")}
            isActive={currentView === "tradeOverview"}
            isCollapsed={isCollapsed}
            onClick={onNavigateToTradeOverview}
            icon={<TradeOverviewIcon isActive={currentView === "tradeOverview"} />}
          />
        </div>
      )}
    </div>
  );
}

interface Frame3Props extends LeftNavProps {}
function Frame3(props: Frame3Props) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" style={{ gap: props.isCollapsed ? '40px' : '56px', transition: 'all 0.3s ease' }}>
      <Logo isCollapsed={props.isCollapsed} />
      <LeftNav {...props} />
    </div>
  );
}

interface LeftSidebarProps extends LeftNavProps {
  setIsCollapsed: (value: boolean) => void;
}
function LeftSidebar({ setIsCollapsed, ...navProps }: LeftSidebarProps) {
  const { currentView, isCollapsed } = navProps;
  const { isRTL } = useLanguage();
  // The chevron points "away from the sidebar" — that direction is mirrored in RTL.
  const arrowRotation = (isCollapsed !== isRTL) ? "rotate(180deg)" : "rotate(0deg)";

  return (
    // z-40 keeps the sidebar above the global-search overlay (z-20) and
    // the GlobalMonitor header (z-30), but still below the risk modal (z-50).
    <div className="absolute bottom-[24px] start-[24px] top-[24px] z-40">
      <div className="backdrop-blur-[24px] bg-[rgba(255,255,255,0.5)] rounded-[24px] p-[24px] relative h-full">
        <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.6)] border-solid inset-0 pointer-events-none rounded-[24px]" />
        <Frame3 {...navProps} />

        {/* Collapse Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute bg-[#f4f4f4] flex items-center justify-center rounded-[99px] size-[32px] shadow-[0px_1px_1.5px_rgba(53,52,52,0.06)] hover:bg-[#e8e8e8] transition-all duration-300"
          style={{
            insetInlineStart: isCollapsed ? '72px' : '192px',
            // Vertically centered on the divider between Supply Chain and Global Monitor
            top: '160px'
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            style={{
              transform: arrowRotation,
              transition: 'transform 0.3s ease'
            }}
          >
            <path
              d="M12.5 15L7.5 10L12.5 5"
              stroke="#353434"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

function BriefingCard() {
  const t = useT();
  const bulletText = "font-['Noto_Sans:Regular',sans-serif] font-normal leading-[22px] text-[#353434] text-[14px]";
  const fvs = { fontVariationSettings: "'CTGR' 0, 'wdth' 100" } as const;
  const Bullet = ({ color, children }: { color: string; children: React.ReactNode }) => (
    <li className="flex gap-[8px] items-start">
      <span className="mt-[7px] text-[8px]" style={{ color }}>●</span>
      <span className={bulletText} style={fvs}>{children}</span>
    </li>
  );

  const sections = [
    {
      title: t("briefing.overview.title"),
      gradient: "from-[#29AEEC]/10 to-[#82C49A]/10",
      content: (
        <div className="space-y-[12px]">
          <p className={bulletText} style={fvs}>{t("briefing.overview.intro")}</p>
          <ul className="grid grid-cols-2 gap-x-[20px] gap-y-[10px] ps-[4px]">
            <Bullet color="#8CB2C4">{t("briefing.overview.b1a")} {t("briefing.overview.b1b")}</Bullet>
            <Bullet color="#8CB2C4">{t("briefing.overview.b2a")} {t("briefing.overview.b2b")}</Bullet>
            <Bullet color="#8CB2C4">{t("briefing.overview.b3")}</Bullet>
            <Bullet color="#CD4747">
              <span className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[#CD4747]">{t("briefing.overview.b4a")}</span>{" "}{t("briefing.overview.b4b")}
            </Bullet>
          </ul>
        </div>
      ),
    },
    {
      title: t("briefing.exposure.title"),
      gradient: "from-[#82C49A]/10 to-[#D7C88D]/10",
      content: (
        <ul className="grid grid-cols-2 gap-x-[20px] gap-y-[10px] ps-[4px]">
          <Bullet color="#CD4747">{t("briefing.exposure.b1a")} {t("briefing.exposure.b1b")}</Bullet>
          <Bullet color="#E06A2B">{t("briefing.exposure.b2a")} {t("briefing.exposure.b2b")} {t("briefing.exposure.b2c")} {t("briefing.exposure.b2d")} {t("briefing.exposure.b2e")}</Bullet>
          <Bullet color="#E06A2B">{t("briefing.exposure.b3a")} {t("briefing.exposure.b3b")}, {t("briefing.exposure.b3c")} {t("briefing.exposure.b3d")}</Bullet>
          <Bullet color="#8CB2C4">{t("briefing.exposure.b4a")} {t("briefing.exposure.b4b")}</Bullet>
        </ul>
      ),
    },
    {
      title: t("briefing.operational.title"),
      gradient: "from-[#D7C88D]/10 to-[#ECCF7E]/10",
      content: (
        <div className="space-y-[12px]">
          <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold leading-[22px] text-[#353434] text-[14px]" style={fvs}>{t("briefing.operational.intro")}</p>
          <ul className="grid grid-cols-2 gap-x-[20px] gap-y-[10px] ps-[4px]">
            <Bullet color="#E06A2B">{t("briefing.operational.b1a")} {t("briefing.operational.b1b")} {t("briefing.operational.b1c")}</Bullet>
            <Bullet color="#E06A2B">{t("briefing.operational.b2a")} {t("briefing.operational.b2b")}</Bullet>
            <Bullet color="#8CB2C4">{t("briefing.operational.b3a")} {t("briefing.operational.b3b")}</Bullet>
            <Bullet color="#E06A2B">{t("briefing.operational.b4a")} {t("briefing.operational.b4b")} {t("briefing.operational.b4c")} {t("briefing.operational.b4d")} {t("briefing.operational.b4e")}</Bullet>
          </ul>
        </div>
      ),
    },
    {
      title: t("briefing.impact.title"),
      gradient: "from-[#8CB2C4]/10 to-[#29AEEC]/10",
      content: (
        <div className="grid grid-cols-2 gap-x-[20px] gap-y-[12px]">
          {[
            { label: t("briefing.impact.shortTerm"),  color: "#CD4747", desc: t("briefing.impact.shortDesc") },
            { label: t("briefing.impact.mediumTerm"), color: "#E06A2B", desc: t("briefing.impact.mediumDesc") },
            { label: t("briefing.impact.longTerm"),   color: "#8CB2C4", desc: t("briefing.impact.longDesc") },
          ].map((row, i) => (
            <div key={i}>
              <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold leading-[22px] text-[#353434] text-[14px] mb-[8px]" style={fvs}>{row.label}</p>
              <div className="flex gap-[8px] items-start ps-[4px]">
                <span className="mt-[7px] text-[8px]" style={{ color: row.color }}>●</span>
                <span className={bulletText} style={fvs}>{row.desc}</span>
              </div>
            </div>
          ))}
        </div>
      ),
    },
  ];

  const recommendedActions = [
    t("briefing.actions.a1"),
    t("briefing.actions.a2"),
    t("briefing.actions.a3"),
  ];
  const priorityBadges = [
    { label: t("risk.severity.high"),     bg: "bg-[#faeded]", text: "text-[#cd4747]" },
    { label: t("risk.severity.moderate"), bg: "bg-[#fff3eb]", text: "text-[#e06a2b]" },
    { label: t("risk.severity.low"),      bg: "bg-[#f4f4f4]", text: "text-[#6f6e6f]" },
  ];

  return (
    <div className="relative rounded-[20px] w-full overflow-hidden shadow-[0px_8px_32px_rgba(0,0,0,0.08)]">
      {/* Gradient background - very subtle */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(140,178,196,0.04)] via-[rgba(215,200,141,0.04)] to-[rgba(236,207,126,0.04)]" />

      {/* Glass effect border with inset highlight */}
      <div aria-hidden="true" className="absolute border border-solid inset-0 pointer-events-none rounded-[20px]" style={{
        borderColor: "rgba(255,255,255,0.6)"
      }} />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[20px] shadow-[inset_0px_1px_1px_rgba(255,255,255,0.9),inset_0px_-1px_1px_rgba(0,0,0,0.02)]" />

      {/* Content */}
      <div className="relative bg-white/50 backdrop-blur-[20px] rounded-[20px] p-[20px]">
        {/* Header */}
        <div className="content-stretch flex gap-[10px] items-center mb-[16px]">
          <div className="relative shrink-0 size-[20px]">
            <VuesaxLinearMessageAi />
          </div>
          <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[#353434] text-[18px] uppercase whitespace-nowrap" style={fvs}>
            {t("riskDetail.aiBriefing")}
          </p>
        </div>

        {/* Content */}
        <div>
          <div className="flex flex-col gap-[16px]">
          {sections.map((section, idx) => (
            <div key={idx} className={`rounded-[12px] overflow-hidden backdrop-blur-[12px] bg-gradient-to-r ${section.gradient} border border-[rgba(255,255,255,0.6)] shadow-[0px_2px_8px_rgba(140,178,196,0.1),inset_0px_1px_0px_rgba(255,255,255,0.5)]`}>
              <div className="p-[16px]">
                <p className="font-['Noto_Sans:Bold',sans-serif] font-bold text-[17px] text-[#353434] mb-[12px]" style={fvs}>
                  {section.title}
                </p>
                {section.content}
              </div>
            </div>
          ))}

          <div className="mt-[16px]">
            <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[15px] text-[#353434] mb-[16px] flex items-center gap-[8px]" style={fvs}>
              <span className="w-[3px] h-[16px] bg-gradient-to-b from-[#29AEEC] via-[#82C49A] to-[#ECCF7E] rounded-full shadow-[0px_0px_8px_rgba(41,174,236,0.4)]" />
              {t("riskDetail.topActions")}
            </p>
            <div className="grid grid-cols-3 gap-[12px]">
              {recommendedActions.map((action, idx) => {
                const badge = priorityBadges[idx];
                return (
                  <div key={idx} className="group relative rounded-[12px] bg-white/40 hover:bg-white/60 border border-[rgba(255,255,255,0.6)] backdrop-blur-[12px] shadow-[0px_2px_8px_rgba(140,178,196,0.1),inset_0px_1px_0px_rgba(255,255,255,0.6)] transition-all duration-300 hover:shadow-[0px_4px_16px_rgba(140,178,196,0.15),inset_0px_1px_0px_rgba(255,255,255,0.8)] overflow-hidden">
                    <div className="p-[14px] flex flex-col gap-[10px]">
                      <div className="flex items-center justify-between">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-[#29AEEC] via-[#82C49A] to-[#ECCF7E] rounded-full blur-[8px] opacity-40" />
                          <div className="relative bg-gradient-to-br from-[#29AEEC] via-[#82C49A] to-[#ECCF7E] rounded-full size-[32px] flex items-center justify-center">
                            <span className="font-['Noto_Sans:Bold',sans-serif] font-bold text-[15px] text-white">{idx + 1}</span>
                          </div>
                        </div>
                        {badge && (
                          <div className={`${badge.bg} flex gap-[4px] items-center px-[10px] py-[3px] rounded-[9999px]`}>
                            <p className={`font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] ${badge.text} text-[11px] whitespace-nowrap`} style={fvs}>
                              {badge.label}
                            </p>
                          </div>
                        )}
                      </div>
                      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#353434] text-[13px]" style={fvs}>
                        {action}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

// Map raw English product names from the impact-chain data to translation keys.
const IMPACT_PRODUCT_KEYS: Record<string, string> = {
  "Petroleum Products": "impact.product.petroleum",
  "Fertilizers": "impact.product.fertilizers",
  "Rice": "product.rice",
  "Wheat": "product.wheat",
  "Machinery Parts": "impact.product.machineryParts",
  "Pharmaceuticals": "impact.product.pharmaceuticals",
  "Plastics": "impact.product.plastics",
  "Container Goods": "impact.product.containerGoods",
  "Crude Oil": "impact.product.crudeOil",
  "Electronics": "impact.product.electronics",
  "Textiles": "impact.product.textiles",
  "Automotive Parts": "impact.product.automotiveParts",
  "Coffee": "impact.product.coffee",
  "Furniture": "impact.product.furniture",
  "Container Freight": "impact.product.containerFreight",
  "Grain": "impact.product.grain",
  "Machinery": "impact.product.machinery",
  "Chemicals": "impact.product.chemicals",
  "Steel": "impact.product.steel",
};

function ImpactChainTable({ selectedRiskId }: { selectedRiskId: number | null }) {
  const t = useT();
  const currentImpactChain = selectedRiskId && riskDetailData[selectedRiskId] ? riskDetailData[selectedRiskId].impactChain : impactChainData;
  const tImpactProduct = (name: string) => {
    const key = IMPACT_PRODUCT_KEYS[name];
    return key ? t(key as never) : name;
  };
  const tImpactType = (kind: string) => t(kind === "Direct" ? "riskDetail.impactType.direct" : "riskDetail.impactType.indirect");
  const fvs = { fontVariationSettings: "'CTGR' 0, 'wdth' 100" } as const;

  return (
    <div className="bg-white relative rounded-[20px] shrink-0 w-full overflow-hidden">
      <div className="p-[24px]">
        <div className="flex items-center justify-between mb-[16px]">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[normal] text-[18px] text-black" style={fvs}>
            {t("riskDetail.impactChain")}
          </p>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f]" style={fvs}>
            {t("riskDetail.affectedGoods", { n: currentImpactChain.length })}
          </p>
        </div>

        <div className="overflow-auto max-h-[400px] rounded-[12px] border border-[#e0e0e0]">
          <table className="w-full">
            <thead className="bg-[#f5f5f5] sticky top-0">
              <tr>
                <th className="px-[16px] py-[12px] text-start font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434]" style={fvs}>
                  {t("riskDetail.col.product")}
                </th>
                <th className="px-[16px] py-[12px] text-start font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434]" style={fvs}>
                  {t("riskDetail.col.hsCode")}
                </th>
                <th className="px-[16px] py-[12px] text-start font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434]" style={fvs}>
                  {t("riskDetail.col.impactType")}
                </th>
                <th className="px-[16px] py-[12px] text-end font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434]" style={fvs}>
                  {t("riskDetail.col.dependency")}
                </th>
                <th className="px-[16px] py-[12px] text-end font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434]" style={fvs}>
                  {t("riskDetail.col.stock")}
                </th>
                <th className="px-[16px] py-[12px] text-end font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434]" style={fvs}>
                  {t("riskDetail.col.inTransit")}
                </th>
              </tr>
            </thead>
            <tbody>
              {currentImpactChain.map((item, idx) => (
                <tr key={idx} className="border-t border-[#e0e0e0] hover:bg-[#f9f9f9]">
                  <td className="px-[16px] py-[14px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434]" style={fvs}>
                    {tImpactProduct(item.product)}
                  </td>
                  <td className="px-[16px] py-[14px] font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f]" style={fvs}>
                    {item.hsCode}
                  </td>
                  <td className="px-[16px] py-[14px]">
                    <span className={`px-[8px] py-[4px] rounded-[4px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-white ${item.impactType === 'Direct' ? 'bg-[#083]' : 'bg-[#353434]'}`} style={fvs}>
                      {tImpactType(item.impactType)}
                    </span>
                  </td>
                  <td className="px-[16px] py-[14px] text-end font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={fvs}>
                    {item.dependency}%
                  </td>
                  <td className="px-[16px] py-[14px] text-end font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={fvs}>
                    {item.stock}{t("impact.product.dayShort")}
                  </td>
                  <td className="px-[16px] py-[14px] text-end font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]" style={fvs}>
                    {item.inTransit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function SourceEvidenceCollapsible() {
  const t = useT();
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState("news");

  const sourcesByCategory = {
    news: [
      { title: "IRGC announces closure of Strait of Hormuz", outlet: "Reuters", date: "2026-02-28" },
      { title: "Oil tankers redirected from Persian Gulf", outlet: "Bloomberg", date: "2026-02-28" },
      { title: "Regional tensions escalate in Middle East", outlet: "Al Jazeera", date: "2026-02-27" },
      { title: "Commodity markets react to shipping disruption", outlet: "Financial Times", date: "2026-02-28" },
      { title: "OPEC emergency meeting scheduled", outlet: "Wall Street Journal", date: "2026-03-01" }
    ],
    weather: [
      { title: "Clear conditions in Strait of Hormuz region", outlet: "Weather.com", date: "2026-02-28" },
      { title: "No adverse weather affecting naval operations", outlet: "AccuWeather", date: "2026-03-01" }
    ],
    shipping: [
      { title: "Container ships rerouted via Cape route", outlet: "Lloyd's List", date: "2026-02-28" },
      { title: "Tanker rates spike 40% on alternative routes", outlet: "TradeWinds", date: "2026-03-01" },
      { title: "Port congestion reported in Fujairah", outlet: "Shipping Herald", date: "2026-03-02" }
    ],
    market: [
      { title: "Brent crude surges to $95 per barrel", outlet: "MarketWatch", date: "2026-02-28" },
      { title: "Fertilizer futures jump 15% on supply concerns", outlet: "CME Group", date: "2026-03-01" }
    ]
  };

  const totalSources = Object.values(sourcesByCategory).reduce((acc, sources) => acc + sources.length, 0);

  const tabs = [
    { id: "news",     label: t("sourceEv.tab.news"),     count: sourcesByCategory.news.length },
    { id: "weather",  label: t("sourceEv.tab.weather"),  count: sourcesByCategory.weather.length },
    { id: "shipping", label: t("sourceEv.tab.shipping"), count: sourcesByCategory.shipping.length },
    { id: "market",   label: t("sourceEv.tab.market"),   count: sourcesByCategory.market.length },
  ];

  return (
    <div className="bg-white relative rounded-[20px] shrink-0 w-full">
      <div className="p-[24px]">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between cursor-pointer"
        >
          <div className="flex items-center gap-[8px]">
            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[normal] text-[18px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("sourceEv.title")}
            </p>
            <span className="bg-[#8cb2c4] text-white px-[8px] py-[2px] rounded-[12px] font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[12px]">
              {totalSources}
            </span>
          </div>
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {!isExpanded && (
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f] mt-[8px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("sourceEv.summary", { n: totalSources, k: tabs.length })}
          </p>
        )}

        {isExpanded && (
          <div className="mt-[20px]">
            {/* Tabs */}
            <div className="flex gap-[4px] mb-[16px] border-b border-[#e0e0e0]">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-[16px] py-[10px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] transition-all relative ${
                    activeTab === tab.id
                      ? "text-[#8cb2c4]"
                      : "text-[#6f6e6f] hover:text-[#353434]"
                  }`}
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {tab.label} ({tab.count})
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8cb2c4]" />
                  )}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="grid grid-cols-2 gap-[12px] max-h-[400px] overflow-y-auto">
              {sourcesByCategory[activeTab].map((source, idx) => (
                <div key={idx} className="border border-[#e0e0e0] rounded-[12px] p-[16px] hover:bg-[#f9f9f9] transition-colors">
                  <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[15px] text-[#353434] mb-[8px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {source.title}
                  </p>
                  <div className="flex items-center gap-[12px] text-[14px] text-[#6f6e6f]">
                    <span className="font-['Noto_Sans:Regular',sans-serif] font-normal" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {source.outlet}
                    </span>
                    <span>•</span>
                    <span className="font-['Noto_Sans:Regular',sans-serif] font-normal" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {source.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Active + archived risk data moved to /src/app/data/mock/*.json and is
// loaded via /src/app/data/api/risks.ts. See handover/INTEGRATION_GUIDE.md.


// Translation keys for the few risks that have full Arabic content in the dictionary.
// Other risks just fall back to their English data values.
const RISK_DETAIL_KEYS: Record<number, { title: string; breadcrumb: string }> = {
  1: { title: "risk.hormuz.title",   breadcrumb: "globalMonitor.straitOfHormuz" },
  2: { title: "risk.redSea.title",   breadcrumb: "globalMonitor.redSea" },
  3: { title: "risk.suez.title",     breadcrumb: "risk.suez.title" },
};

// Severity per risk id — drives the hero banner color + badge on the detail
// view. Kept in sync with the `risks` array in components/GlobalMonitor.tsx
// (each map pin's severity is the same one shown on the detail page).
type RiskSeverity = "Critical" | "High" | "Moderate" | "Low";
const RISK_SEVERITY_BY_ID: Record<number, RiskSeverity> = {
  1: "High",      // Strait of Hormuz Closure
  2: "High",      // Red Sea Shipping Threat
  3: "Moderate",  // Suez Canal Disruption
  4: "Moderate",  // South China Sea Tensions
  5: "Moderate",  // Panama Canal Delays
  6: "Low",       // Strait of Gibraltar Monitoring
  7: "Low",       // Strait of Malacca Watch
  8: "Low",       // Singapore Strait Activity
  9: "Low",       // Turkish Straits Passage
};

// Per-severity styling for the detail-page hero banner + badge. The hero
// uses a 10% tint of the solid color so the title still reads cleanly.
const SEVERITY_DETAIL_STYLE: Record<RiskSeverity, {
  /** Solid color used for the badge background and the rgba(...,0.1) hero tint. */
  solid: string;
  heroBg: string;
  /** Translation key for the badge label. */
  labelKey: TranslationKey;
}> = {
  Critical: { solid: "#cd4747", heroBg: "rgba(205,71,71,0.1)",  labelKey: "risk.severity.critical" },
  High:     { solid: "#cd4747", heroBg: "rgba(205,71,71,0.1)",  labelKey: "risk.severity.high" },
  Moderate: { solid: "#e06a2b", heroBg: "rgba(224,106,43,0.1)", labelKey: "risk.severity.moderate" },
  Low:      { solid: "#a96c25", heroBg: "rgba(169,108,37,0.1)", labelKey: "risk.severity.low" },
};

export default function App() {
  const t = useT();
  const tRiskTitle = (id: number | null, fallback: string) => {
    const k = id != null ? RISK_DETAIL_KEYS[id] : null;
    return k ? t(k.title as never) : fallback;
  };
  const tRiskBreadcrumb = (id: number | null, fallback: string) => {
    const k = id != null ? RISK_DETAIL_KEYS[id] : null;
    return k ? t(k.breadcrumb as never) : fallback;
  };
  // Detail-page hero/badge styling derived from the selected risk's severity.
  // Defaults to High (the previous hard-coded behavior) when we don't have a
  // mapping — keeps the legacy fallback path visually identical.
  const getDetailSeverityStyle = (id: number | null) => {
    const severity = (id != null && RISK_SEVERITY_BY_ID[id]) || "High";
    return { severity, ...SEVERITY_DETAIL_STYLE[severity] };
  };
  // Active app use-case. Drives both the sidebar nav contents and the
  // initial landing view. Switching use-cases routes to that use-case's
  // default view (Supply Chain → Global Monitor / TradeKPI → Trade Overview).
  const [useCase, setUseCase] = useState<UseCase>("supplyChain");
  const [currentView, setCurrentView] = useState<
    | "list" | "detail" | "globalMonitor" | "dependencies"
    | "criticalGoods" | "dependencyDetail" | "criticalGoodsDetail"
    | "tradeOverview" | "tradeHighlights"
  >("globalMonitor");
  const [selectedRiskId, setSelectedRiskId] = useState<number | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  // Currently-selected Critical Goods chapter (id from CRITICAL_GOODS). Set
  // when the user clicks a row on the Critical Goods list; cleared on back.
  const [selectedCriticalGoodId, setSelectedCriticalGoodId] = useState<number | null>(null);
  // Risk lists — sourced from /src/app/data/api/risks.ts (mock for now,
  // swap to async fetch when the backend is ready; see api/risks.ts).
  const [activeRisks, setActiveRisks] = useState(() => getActiveRisks());
  const [archivedRisks, setArchivedRisks] = useState(() => getArchivedRisks());
  const [showDismissModal, setShowDismissModal] = useState(false);
  const [dismissReason, setDismissReason] = useState("");
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [fileName, setFileName] = useState(`Risk_Intelligence_Report_Strait_of_Hormuz_${new Date().toISOString().split('T')[0]}`);
  const [isCollapsed, setIsCollapsed] = useState(false);
  // Global Monitor header search — lifted here so the search-results overlay
  // and the Frame2 input on the map both stay in sync.
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>("");
  // When the user clicks a Country result, we navigate to Dependencies and
  // pre-select that country. Dependencies reads this on mount.
  const [pendingCountry, setPendingCountry] = useState<string | null>(null);

  const handleSelectRisk = (id: number) => {
    setSelectedRiskId(id);
    setCurrentView("detail");
    setGlobalSearchQuery("");
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setSelectedRiskId(null);
  };

  const handleNavigateToGlobalMonitor = () => {
    setCurrentView("globalMonitor");
    setGlobalSearchQuery("");
  };

  const handleNavigateToRiskIntelligence = () => {
    setCurrentView("list");
    setGlobalSearchQuery("");
  };

  const handleNavigateToDependencies = () => {
    setCurrentView("dependencies");
    setPendingCountry(null);
    setGlobalSearchQuery("");
  };

  const handleNavigateToCriticalGoods = () => {
    setCurrentView("criticalGoods");
    setSelectedCriticalGoodId(null);
    setGlobalSearchQuery("");
  };

  // Triggered by a row/card click on the Critical Goods list. Stores the
  // chapter id and routes to the per-chapter detail page.
  const handleSelectCriticalGood = (id: number) => {
    setSelectedCriticalGoodId(id);
    setCurrentView("criticalGoodsDetail");
    setGlobalSearchQuery("");
  };

  // Detail-page back button — returns to the Critical Goods list.
  const handleBackToCriticalGoods = () => {
    setCurrentView("criticalGoods");
    setSelectedCriticalGoodId(null);
  };

  /* ── TradeKPI use-case ────────────────────────────────────────────── */

  const handleNavigateToTradeOverview = () => {
    setCurrentView("tradeOverview");
    setGlobalSearchQuery("");
  };

  const handleNavigateToTradeHighlights = () => {
    setCurrentView("tradeHighlights");
    setGlobalSearchQuery("");
  };

  /**
   * Switch the entire app between use-cases. Routes to the destination
   * use-case's default landing view so the user never lands on a stale
   * view from the other use-case.
   */
  const handleSwitchUseCase = (next: UseCase) => {
    setUseCase(next);
    setGlobalSearchQuery("");
    setSelectedRiskId(null);
    setSelectedProductId(null);
    setSelectedCriticalGoodId(null);
    if (next === "tradeKpi") {
      setCurrentView("tradeOverview");
    } else {
      setCurrentView("globalMonitor");
    }
  };

  // Called when a Country result is clicked in the global search. Opens the
  // Dependencies page with that country pre-selected on the "By Country" tab.
  const handleNavigateToCountry = (countryName: string) => {
    setPendingCountry(countryName);
    setCurrentView("dependencies");
    setGlobalSearchQuery("");
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView("dependencyDetail");
    setGlobalSearchQuery("");
  };

  const handleBackToDependencies = () => {
    setCurrentView("dependencies");
    setSelectedProductId(null);
  };

  const handleRestoreRisk = (id: number, reason: string) => {
    const riskToRestore = archivedRisks.find((r) => r.id === id);
    if (riskToRestore) {
      const restoredRisk = {
        id: riskToRestore.id,
        title: riskToRestore.title,
        subtitle: "Restored Risk",
        severity: riskToRestore.severity,
        category: riskToRestore.category,
        firstDetected: new Date().toISOString().replace('T', ' ').split('.')[0] + ' UTC',
        lastUpdated: new Date().toISOString().replace('T', ' ').split('.')[0] + ' UTC',
        goods: riskToRestore.impactedGoods,
        impactedGoods: riskToRestore.impactedGoods
      };
      setActiveRisks([...activeRisks, restoredRisk]);
      setArchivedRisks(archivedRisks.filter((r) => r.id !== id));
    }
  };

  const handleShowSaveModal = () => {
    const riskName = selectedRiskId && riskDetailData[selectedRiskId]
      ? riskDetailData[selectedRiskId].breadcrumb.replace(/\s+/g, '_')
      : 'Risk_Details';
    setFileName(`Risk_Intelligence_Report_${riskName}_${new Date().toISOString().split('T')[0]}`);
    setShowSaveModal(true);
  };

  const handleGenerateReport = () => {
    setShowSaveModal(false);
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPos = 15;

    // Brand colors
    const brandGold = [195, 145, 54];
    const criticalRed = [220, 53, 69];
    const darkGray = [53, 52, 52];
    const mediumGray = [111, 110, 111];
    const lightGray = [224, 224, 224];

    // ========== COVER HEADER - MOFT BRANDING ==========
    // Light background banner
    doc.setFillColor(248, 249, 250);
    doc.rect(0, 0, pageWidth, 50, 'F');

    // Gold decorative top border
    doc.setFillColor(brandGold[0], brandGold[1], brandGold[2]);
    doc.rect(0, 0, pageWidth, 2, 'F');

    // MOFT Platform Logo Text
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(brandGold[0], brandGold[1], brandGold[2]);
    doc.text('MOFT PLATFORM', pageWidth / 2, 20, { align: 'center' });

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(mediumGray[0], mediumGray[1], mediumGray[2]);
    doc.text('UNITED ARAB EMIRATES', pageWidth / 2, 27, { align: 'center' });

    // Decorative line under branding
    doc.setDrawColor(brandGold[0], brandGold[1], brandGold[2]);
    doc.setLineWidth(0.8);
    doc.line(70, 32, 140, 32);

    // Report Title
    yPos = 44;
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text('Risk Intelligence Report', pageWidth / 2, yPos, { align: 'center' });

    yPos = 58;

    // Page border
    doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
    doc.setLineWidth(0.5);
    doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

    // ========== HIGH ALERT BANNER - Subtle styling ==========
    yPos += 5;
    // Light pink/red background instead of solid red
    doc.setFillColor(250, 237, 237);
    doc.roundedRect(18, yPos, pageWidth - 36, 18, 3, 3, 'F');

    // Red border for emphasis
    doc.setDrawColor(criticalRed[0], criticalRed[1], criticalRed[2]);
    doc.setLineWidth(0.5);
    doc.roundedRect(18, yPos, pageWidth - 36, 18, 3, 3, 'S');

    // High badge on left
    doc.setFillColor(criticalRed[0], criticalRed[1], criticalRed[2]);
    doc.roundedRect(25, yPos + 5, 20, 8, 4, 4, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('HIGH', 35, yPos + 10.5, { align: 'center' });

    // Title text in dark color
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    const pdfTitle = selectedRiskId && riskDetailData[selectedRiskId] ? riskDetailData[selectedRiskId].breadcrumb : 'Risk Details';
    doc.text(pdfTitle, 52, yPos + 10.5);

    yPos += 26;

    // ========== TIMESTAMPS BOX ==========
    doc.setFillColor(245, 245, 245);
    doc.roundedRect(18, yPos, 84, 14, 2, 2, 'F');
    doc.roundedRect(108, yPos, 84, 14, 2, 2, 'F');

    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('First Detected:', 21, yPos + 5);
    doc.text('Last Updated:', 111, yPos + 5);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(mediumGray[0], mediumGray[1], mediumGray[2]);
    doc.setFontSize(8);
    doc.text('April 28, 2026 at 14:32 UTC', 21, yPos + 10);
    doc.text('May 11, 2026 at 09:15 UTC', 111, yPos + 10);

    yPos += 22;

    // ========== AI BRIEFING SECTION ==========
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('AI BRIEFING', 18, yPos);

    // Underline below the text
    yPos += 2;
    doc.setDrawColor(brandGold[0], brandGold[1], brandGold[2]);
    doc.setLineWidth(1);
    doc.line(18, yPos, 56, yPos);

    yPos += 8;

    // Situation Overview
    doc.setFillColor(140, 178, 196);
    doc.roundedRect(18, yPos, 5, 5, 1, 1, 'F');
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text('Situation Overview', 26, yPos + 4);

    yPos += 10;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const overviewLines = [
      'IRGC naval exercises have effectively closed the Strait of Hormuz to commercial traffic:',
      { text: '• 21 million barrels per day of crude oil transit affected', bold: true },
      '• Represents 30% of global seaborne oil trade',
      '• Naval activity intensified following regional tensions',
      { text: '• No clear timeline for resumption of normal operations', color: criticalRed }
    ];

    overviewLines.forEach(line => {
      if (typeof line === 'string') {
        doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
        doc.setFont('helvetica', 'normal');
        doc.text(line, 21, yPos);
      } else if (line.bold) {
        doc.setFont('helvetica', 'bold');
        doc.text(line.text, 21, yPos);
        doc.setFont('helvetica', 'normal');
      } else if (line.color) {
        doc.setTextColor(line.color[0], line.color[1], line.color[2]);
        doc.setFont('helvetica', 'bold');
        doc.text(line.text, 21, yPos);
        doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
        doc.setFont('helvetica', 'normal');
      }
      yPos += 5;
    });

    yPos += 5;

    // UAE Exposure
    doc.setFillColor(82, 196, 154);
    doc.roundedRect(18, yPos, 5, 5, 1, 1, 'F');
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('UAE Exposure', 26, yPos + 4);

    yPos += 10;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('• 23 critical commodities directly impacted', 21, yPos);
    yPos += 5;
    doc.text('• Petroleum products: 32% dependency with only 45 days strategic reserves', 21, yPos);
    yPos += 5;
    doc.text('• Fertilizer imports: 28% dependency, 60 days stock', 21, yPos);
    yPos += 5;
    doc.setFont('helvetica', 'bold');
    doc.text('• Total in-transit goods value: $2.8B USD', 21, yPos);
    doc.setFont('helvetica', 'normal');

    yPos += 10;

    // Operational Picture
    doc.setFillColor(215, 200, 141);
    doc.roundedRect(18, yPos, 5, 5, 1, 1, 'F');
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Operational Picture', 26, yPos + 4);

    yPos += 10;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('Alternative Routes Impact:', 21, yPos);
    yPos += 5;
    doc.setFont('helvetica', 'normal');
    doc.text('• Cape of Good Hope route adds 15-20 days transit time', 21, yPos);
    yPos += 5;
    doc.text('• Cost increase: 30-40%', 21, yPos);
    yPos += 5;
    doc.text('• Fujairah pipeline capacity at 85% utilization', 21, yPos);
    yPos += 5;
    doc.text('• Khor Fakkan port: maximum capacity with 4-day berthing delays', 21, yPos);

    // New page for Impact Summary
    doc.addPage();
    yPos = 22;

    // Page border on new page
    doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
    doc.setLineWidth(0.5);
    doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

    // Impact Summary
    doc.setFillColor(41, 174, 236);
    doc.roundedRect(18, yPos, 5, 5, 1, 1, 'F');
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text('Impact Summary', 26, yPos + 4);

    yPos += 10;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Short-term (0-30 days):', 21, yPos);
    yPos += 5;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('• Price volatility in petroleum and fertilizer markets', 21, yPos);

    yPos += 8;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Medium-term (30-90 days):', 21, yPos);
    yPos += 5;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('• Stock depletion requiring strategic reserve activation', 21, yPos);

    yPos += 8;
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('Long-term (90+ days):', 21, yPos);
    yPos += 5;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('• Supply chain restructuring and permanent route diversification', 21, yPos);

    // ========== IMPACT CHAIN TABLE ==========
    yPos += 18;
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text('Impact Chain', 18, yPos);

    // Underline below the text
    yPos += 2;
    doc.setDrawColor(brandGold[0], brandGold[1], brandGold[2]);
    doc.setLineWidth(1);
    doc.line(18, yPos, 56, yPos);

    yPos += 3;

    const currentImpactChain = selectedRiskId && riskDetailData[selectedRiskId] ? riskDetailData[selectedRiskId].impactChain : impactChainData;

    autoTable(doc, {
      startY: yPos,
      head: [['Product Name', 'HS Code', 'Impact Type', 'Dependency %', 'Stock Days', 'In Transit MT']],
      body: currentImpactChain.map(item => [
        item.product,
        item.hsCode,
        item.impactType,
        `${item.dependency}%`,
        `${item.stock}d`,
        item.inTransit
      ]),
      theme: 'striped',
      headStyles: {
        fillColor: [brandGold[0], brandGold[1], brandGold[2]],
        textColor: 255,
        fontStyle: 'bold',
        fontSize: 10,
        halign: 'left',
        cellPadding: { top: 4, bottom: 4, left: 4, right: 4 }
      },
      styles: {
        fontSize: 9,
        cellPadding: { top: 3, bottom: 3, left: 4, right: 4 },
        lineColor: [lightGray[0], lightGray[1], lightGray[2]],
        lineWidth: 0.1
      },
      alternateRowStyles: {
        fillColor: [250, 250, 250]
      },
      columnStyles: {
        0: { cellWidth: 42, fontStyle: 'bold' },
        1: { cellWidth: 20, halign: 'center' },
        2: { cellWidth: 26, halign: 'center' },
        3: { cellWidth: 26, halign: 'right' },
        4: { cellWidth: 24, halign: 'right' },
        5: { cellWidth: 28, halign: 'right' }
      },
      margin: { left: 18, right: 18 }
    });

    // ========== RECOMMENDED ACTIONS ==========
    yPos = (doc as any).lastAutoTable.finalY + 18;
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text('Top 3 Recommended Actions', 18, yPos);

    // Underline below the text
    yPos += 2;
    doc.setDrawColor(brandGold[0], brandGold[1], brandGold[2]);
    doc.setLineWidth(1);
    doc.line(18, yPos, 90, yPos);

    yPos += 10;

    const actions = [
      { text: 'Activate Fujairah pipeline bypass for petroleum distribution to maximize alternative transit capacity', priority: 'High', color: criticalRed },
      { text: 'Reroute India-origin food shipments via Khor Fakkan port to maintain critical food security supplies', priority: 'Moderate', color: [224, 106, 43] },
      { text: 'Release 15-day strategic rice reserve buffer to stabilize domestic market pricing', priority: 'Low', color: mediumGray }
    ];

    actions.forEach((action, idx) => {
      // Action box with subtle background
      doc.setFillColor(248, 249, 250);
      doc.roundedRect(18, yPos - 2, pageWidth - 36, 22, 2, 2, 'F');

      // Gradient number badge (simulated with circle)
      doc.setFillColor(140, 178, 196);
      doc.circle(25, yPos + 6, 5, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text((idx + 1).toString(), 25, yPos + 8, { align: 'center' });

      // Priority badge
      const badgeX = pageWidth - 48;
      doc.setFillColor(action.color[0] === criticalRed[0] ? 250 : action.color[0] === 224 ? 255 : 244,
                       action.color[0] === criticalRed[0] ? 237 : action.color[0] === 224 ? 243 : 244,
                       action.color[0] === criticalRed[0] ? 237 : action.color[0] === 224 ? 235 : 244);
      doc.roundedRect(badgeX, yPos + 2, 26, 7, 3, 3, 'F');
      doc.setTextColor(action.color[0], action.color[1], action.color[2]);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text(action.priority, badgeX + 13, yPos + 6.5, { align: 'center' });

      // Action text
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const splitText = doc.splitTextToSize(action.text, pageWidth - 90);
      doc.text(splitText, 35, yPos + 6);

      yPos += 26;
    });

    // ========== SOURCE EVIDENCE ==========
    doc.addPage();
    yPos = 22;

    // Page border on new page
    doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
    doc.setLineWidth(0.5);
    doc.rect(12, 12, pageWidth - 24, pageHeight - 24);

    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
    doc.text('Source Evidence', 18, yPos);

    // Underline below the text
    yPos += 2;
    doc.setDrawColor(brandGold[0], brandGold[1], brandGold[2]);
    doc.setLineWidth(1);
    doc.line(18, yPos, 64, yPos);

    yPos += 4;
    doc.setFillColor(140, 178, 196);
    doc.roundedRect(18, yPos, 20, 6, 2, 2, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('8 Sources', 28, yPos + 4.5, { align: 'center' });

    yPos += 12;

    const sources = [
      { title: 'IRGC announces closure of Strait of Hormuz', outlet: 'Reuters', date: '2026-02-28' },
      { title: 'Oil tankers redirected from Persian Gulf', outlet: 'Bloomberg', date: '2026-02-28' },
      { title: 'Regional tensions escalate in Middle East', outlet: 'Al Jazeera', date: '2026-02-27' },
      { title: 'Commodity markets react to shipping disruption', outlet: 'Financial Times', date: '2026-02-28' },
      { title: 'UAE activates alternative shipping routes', outlet: 'Gulf News', date: '2026-03-01' },
      { title: 'Global oil prices surge on supply concerns', outlet: 'CNBC', date: '2026-02-28' },
      { title: 'Iran naval exercises extend to week 2', outlet: 'BBC News', date: '2026-03-02' },
      { title: 'OPEC emergency meeting scheduled', outlet: 'Wall Street Journal', date: '2026-03-01' }
    ];

    sources.forEach((source, idx) => {
      // Source box
      doc.setFillColor(250, 250, 250);
      doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
      doc.setLineWidth(0.3);
      doc.roundedRect(18, yPos, pageWidth - 36, 16, 2, 2, 'FD');

      // Index number
      doc.setFillColor(140, 178, 196);
      doc.circle(24, yPos + 8, 3.5, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text((idx + 1).toString(), 24, yPos + 9.5, { align: 'center' });

      // Title
      doc.setTextColor(darkGray[0], darkGray[1], darkGray[2]);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      const titleText = doc.splitTextToSize(source.title, pageWidth - 60);
      doc.text(titleText, 30, yPos + 6);

      // Metadata
      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(mediumGray[0], mediumGray[1], mediumGray[2]);
      doc.text(`${source.outlet} • ${source.date}`, 30, yPos + 12);

      yPos += 18;

      // Ensure content doesn't overlap footer - leave 30px margin at bottom
      if (yPos > pageHeight - 30) {
        doc.addPage();
        doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
        doc.setLineWidth(0.5);
        doc.rect(12, 12, pageWidth - 24, pageHeight - 24);
        yPos = 22;
      }
    });

    // ========== FOOTER ON ALL PAGES ==========
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);

      // Footer divider line - positioned 20px from bottom
      doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
      doc.setLineWidth(0.3);
      doc.line(18, pageHeight - 18, pageWidth - 18, pageHeight - 18);

      // MOFT Platform branding in footer - left side
      doc.setFontSize(8);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(brandGold[0], brandGold[1], brandGold[2]);
      doc.text('MOFT PLATFORM', 18, pageHeight - 12);

      // Page number center
      doc.setTextColor(mediumGray[0], mediumGray[1], mediumGray[2]);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.text(`Page ${i} of ${totalPages}`, pageWidth / 2, pageHeight - 12, { align: 'center' });

      // Generated timestamp right-aligned
      doc.setFontSize(7);
      const timestamp = `Generated: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })} ${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
      doc.text(timestamp, pageWidth - 18, pageHeight - 12, { align: 'right' });
    }

    // Save the PDF
    doc.save(`${fileName}.pdf`);
  };

  const handleDismiss = () => {
    if (!dismissReason.trim()) {
      alert("Please provide a reason for dismissal.");
      return;
    }
    const reason = dismissReason.trim();
    alert(`Risk dismissed successfully.\nReason: ${reason}\nUser: Current User\nTimestamp: ${new Date().toISOString()}`);
    setShowDismissModal(false);
    setDismissReason("");
  };

  // Bundle every prop the LeftSidebar needs so we don't repeat the (long)
  // attribute list at each call site. The shape mirrors LeftSidebarProps.
  const sidebarProps = {
    currentView,
    useCase,
    onUseCaseChange: handleSwitchUseCase,
    onNavigateToGlobalMonitor: handleNavigateToGlobalMonitor,
    onNavigateToRiskIntelligence: handleNavigateToRiskIntelligence,
    onNavigateToDependencies: handleNavigateToDependencies,
    onNavigateToCriticalGoods: handleNavigateToCriticalGoods,
    onNavigateToTradeOverview: handleNavigateToTradeOverview,
    onNavigateToTradeHighlights: handleNavigateToTradeHighlights,
    isCollapsed,
    setIsCollapsed,
  };

  return (
    <div className="overflow-clip relative size-full" style={{ backgroundImage: "linear-gradient(103.863deg, rgba(140, 178, 196, 0.1) 0.62598%, rgba(215, 200, 141, 0.1) 58.187%, rgba(236, 207, 126, 0.1) 105.67%), linear-gradient(90deg, rgb(245, 245, 245) 0%, rgb(245, 245, 245) 100%)" }}>
      {/* Floating AI Assistant — mounted once at the root so it sits on top of
          every view. Self-contained; manages its own open/close state. */}
      <AIChat />
      {currentView === "globalMonitor" ? (
        <>
          {/* Full screen map */}
          <div className="absolute inset-0">
            <GlobalMonitor
              onNavigateToDetail={handleSelectRisk}
              isCollapsed={isCollapsed}
              onToggleCollapse={() => setIsCollapsed(!isCollapsed)}
              searchQuery={globalSearchQuery}
              onSearchChange={setGlobalSearchQuery}
            />
          </div>
          {/* Search-results overlay — appears above the map (z-20) while the
              user is typing in the header. The header itself sits at z-30, so
              the input stays interactive. */}
          {globalSearchQuery.trim() && (
            <div className="absolute inset-0 z-20 bg-gradient-to-br from-[rgba(140,178,196,0.1)] via-[rgba(215,200,141,0.1)] to-[rgba(236,207,126,0.1)] backdrop-blur-sm">
              <div className="absolute inset-0 bg-[rgba(245,245,245,0.95)]">
                <GlobalSearchResults
                  query={globalSearchQuery}
                  isCollapsed={isCollapsed}
                  onSelectRisk={handleSelectRisk}
                  onSelectProduct={handleSelectProduct}
                  onNavigateToCriticalGoods={handleNavigateToCriticalGoods}
                  onNavigateToCountry={handleNavigateToCountry}
                />
              </div>
            </div>
          )}
          {/* Sidebar on top of map */}
          <LeftSidebar {...sidebarProps} />
        </>
      ) : (
        <>
          <LeftSidebar {...sidebarProps} />
          {currentView === "list" ? (
            <div className="absolute end-[24px] top-[24px] bottom-[24px] transition-all duration-300" style={{ insetInlineStart: isCollapsed ? '136px' : '263px' }}>
              <RiskListScreen
                activeRisks={activeRisks}
                archivedRisks={archivedRisks}
                onSelectRisk={handleSelectRisk}
                onRestoreRisk={handleRestoreRisk}
              />
            </div>
          ) : currentView === "dependencies" ? (
            <div className="absolute end-[24px] top-[24px] bottom-[24px] flex flex-col transition-all duration-300" style={{ insetInlineStart: isCollapsed ? '136px' : '263px' }}>
              {/* Fixed Header */}
              <div className="flex items-start justify-between mb-[24px]">
                <div className="flex flex-col gap-[10px]">
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[18px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("page.dependencies.title")}
                  </p>
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434] tracking-[-0.42px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("page.dependencies.subtitle")}
                  </p>
                </div>

                <div className="flex gap-[8px] items-center">
                  {/* Language Switcher */}
                  <LanguageSwitcher />

                  {/* Notification Bell */}
                  <NotificationBell />

                  {/* Divider */}
                  <div className="flex h-[24.529px] items-center justify-center w-0">
                    <div className="rotate-90">
                      <div className="h-0 w-[24.529px]">
                        <div className="absolute inset-[-1px_0_0_0]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.5293 1">
                            <line stroke="#353434" x2="24.5293" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* User Profile */}
                  <img alt="" className="rounded-[12px] size-[40px] object-cover shrink-0" src={imgUserProfileImage} />
                </div>
              </div>

              {/* Dependencies Component */}
              <div className="flex-1 min-h-0 overflow-hidden">
                <Dependencies
                  onSelectProduct={handleSelectProduct}
                  initialCountry={pendingCountry}
                  // key remount on country change ensures the seeded state takes
                  // effect even if Dependencies was already mounted.
                  key={pendingCountry ?? "default"}
                />
              </div>
            </div>
          ) : currentView === "criticalGoods" ? (
            <div className="absolute end-[24px] top-[24px] bottom-[24px] flex flex-col transition-all duration-300" style={{ insetInlineStart: isCollapsed ? '136px' : '263px' }}>
              {/* Fixed Header */}
              <div className="flex items-start justify-between mb-[24px]">
                <div className="flex flex-col gap-[10px]">
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[18px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("page.criticalGoods.title")}
                  </p>
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434] tracking-[-0.42px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("page.criticalGoods.subtitle")}
                  </p>
                </div>

                <div className="flex gap-[8px] items-center">
                  {/* Language Switcher */}
                  <LanguageSwitcher />

                  {/* Notification Bell */}
                  <NotificationBell />

                  {/* Divider */}
                  <div className="flex h-[24.529px] items-center justify-center w-0">
                    <div className="rotate-90">
                      <div className="h-0 w-[24.529px]">
                        <div className="absolute inset-[-1px_0_0_0]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.5293 1">
                            <line stroke="#353434" x2="24.5293" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* User Profile */}
                  <img alt="" className="rounded-[12px] size-[40px] object-cover shrink-0" src={imgUserProfileImage} />
                </div>
              </div>

              {/* Critical Goods Component */}
              <div className="flex-1 min-h-0 overflow-hidden">
                <CriticalGoods onSelectCriticalGood={handleSelectCriticalGood} />
              </div>
            </div>
          ) : currentView === "criticalGoodsDetail" ? (
            // ── Critical Goods Detail page ───────────────────────────────
            // Reached by clicking a row on the Critical Goods list. The
            // outer chrome here mirrors the Risk-detail page: page-title +
            // breadcrumb on the start side, language/notif/profile on the
            // end side. The body lives in <CriticalGoodsDetail/>.
            (() => {
              const chapter = CRITICAL_GOODS.find((c) => c.id === selectedCriticalGoodId) ?? CRITICAL_GOODS[0];
              return (
                <div className="absolute end-[24px] top-[24px] bottom-[24px] flex flex-col transition-all duration-300" style={{ insetInlineStart: isCollapsed ? '136px' : '263px' }}>
                  {/* Fixed Header — page title + breadcrumb back link */}
                  <div className="flex items-start justify-between mb-[24px]">
                    <div className="flex flex-col gap-[10px]">
                      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[18px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t(chapter.categoryKey)}
                      </p>
                      <div className="flex gap-[8px] items-center text-[#353434]">
                        <button
                          onClick={handleBackToCriticalGoods}
                          className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] hover:underline"
                          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                        >
                          {t("cgDetail.breadcrumb")}
                        </button>
                        <span>/</span>
                        <span
                          className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#8f8f8f]"
                          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                        >
                          {t(chapter.chapterKey)} · {t(chapter.categoryKey)}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-[8px] items-center">
                      <LanguageSwitcher />
                      <NotificationBell />
                      <div className="flex h-[24.529px] items-center justify-center w-0">
                        <div className="rotate-90">
                          <div className="h-0 w-[24.529px]">
                            <div className="absolute inset-[-1px_0_0_0]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.5293 1">
                                <line stroke="#353434" x2="24.5293" y1="0.5" y2="0.5" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                      <img alt="" className="rounded-[12px] size-[40px] object-cover shrink-0" src={imgUserProfileImage} />
                    </div>
                  </div>

                  {/* Detail body */}
                  <div className="flex-1 min-h-0 overflow-hidden">
                    <CriticalGoodsDetail criticalGoodId={selectedCriticalGoodId ?? chapter.id} />
                  </div>
                </div>
              );
            })()
          ) : currentView === "dependencyDetail" ? (
            <div className="absolute end-[24px] top-[24px] bottom-[24px] transition-all duration-300" style={{ insetInlineStart: isCollapsed ? '136px' : '263px' }}>
              <DependencyDetail onBack={handleBackToDependencies} productId={selectedProductId || ""} />
            </div>
          ) : currentView === "tradeOverview" ? (
            // ── TradeKPI: Trade Overview page ────────────────────────────
            // Page chrome (title + subtitle + header controls) is rendered
            // here; the body lives in <TradeOverview/>, which owns the three
            // internal sub-tabs (Trade Stats / Trading Partners / Stats by
            // Commodity).
            <div className="absolute end-[24px] top-[24px] bottom-[24px] flex flex-col transition-all duration-300" style={{ insetInlineStart: isCollapsed ? '136px' : '263px' }}>
              <div className="flex items-start justify-between mb-[24px]">
                <div className="flex flex-col gap-[10px]">
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[18px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("tradeOverview.title")}
                  </p>
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434] tracking-[-0.42px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("tradeOverview.subtitle")}
                  </p>
                </div>
                <div className="flex gap-[8px] items-center">
                  <LanguageSwitcher />
                  <NotificationBell />
                  <div className="flex h-[24.529px] items-center justify-center w-0">
                    <div className="rotate-90">
                      <div className="h-0 w-[24.529px]">
                        <div className="absolute inset-[-1px_0_0_0]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.5293 1">
                            <line stroke="#353434" x2="24.5293" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <img alt="" className="rounded-[12px] size-[40px] object-cover shrink-0" src={imgUserProfileImage} />
                </div>
              </div>
              <div className="flex-1 min-h-0 overflow-hidden">
                <TradeOverview />
              </div>
            </div>
          ) : currentView === "tradeHighlights" ? (
            // ── TradeKPI: Trade Highlights placeholder ───────────────────
            <div className="absolute end-[24px] top-[24px] bottom-[24px] flex flex-col transition-all duration-300" style={{ insetInlineStart: isCollapsed ? '136px' : '263px' }}>
              <div className="flex items-start justify-between mb-[24px]">
                <div className="flex flex-col gap-[10px]">
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[18px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("tradeHighlights.title")}
                  </p>
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434] tracking-[-0.42px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("tradeHighlights.subtitle")}
                  </p>
                </div>
                <div className="flex gap-[8px] items-center">
                  <LanguageSwitcher />
                  <NotificationBell />
                  <div className="flex h-[24.529px] items-center justify-center w-0">
                    <div className="rotate-90">
                      <div className="h-0 w-[24.529px]">
                        <div className="absolute inset-[-1px_0_0_0]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.5293 1">
                            <line stroke="#353434" x2="24.5293" y1="0.5" y2="0.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <img alt="" className="rounded-[12px] size-[40px] object-cover shrink-0" src={imgUserProfileImage} />
                </div>
              </div>
              <div className="flex-1 min-h-0 overflow-hidden">
                <TradeHighlights />
              </div>
            </div>
          ) : (
        <div className="absolute end-[24px] top-[24px] bottom-[24px] flex flex-col transition-all duration-300" style={{ insetInlineStart: isCollapsed ? '136px' : '263px' }}>
        {/* Fixed Header */}
        <div className="flex items-start justify-between mb-[24px]">
          <div className="flex flex-col gap-[10px]">
            <div className="flex items-center gap-[16px]">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[18px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {tRiskTitle(selectedRiskId, selectedRiskId && riskDetailData[selectedRiskId] ? riskDetailData[selectedRiskId].title : t("riskDetail.riskDetailsFallback"))}
              </p>
              <button
                onClick={() => setShowDismissModal(true)}
                className="bg-white border border-[#cd4747] px-[12px] py-[6px] rounded-[12px] flex items-center gap-[6px] hover:bg-[#faeded] transition-colors"
              >
                <X size={16} className="text-[#cd4747]" />
                <span className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] text-[#cd4747]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                  {t("riskDetail.dismissRisk")}
                </span>
              </button>
            </div>
            <div className="flex gap-[8px] items-center text-[#353434]">
              <button
                onClick={handleBackToList}
                className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] hover:underline"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("nav.riskIntelligence")}
              </button>
              <span>/</span>
              <span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#8f8f8f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {tRiskBreadcrumb(selectedRiskId, selectedRiskId && riskDetailData[selectedRiskId] ? riskDetailData[selectedRiskId].breadcrumb : t("riskDetail.riskDetailsFallback"))}
              </span>
            </div>
          </div>

          <div className="flex gap-[8px] items-center">
            <button
              onClick={handleShowSaveModal}
              className="bg-[#8cb2c4] px-[20px] py-[10px] rounded-[12px] flex items-center gap-[8px] hover:bg-[#7aa1b3] shadow-[0px_2px_4px_rgba(0,0,0,0.1)] h-[40px]"
            >
              <FileText size={18} className="text-white" />
              <span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("riskDetail.generateReport")}
              </span>
            </button>

            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Notification Bell */}
            <NotificationBell />

            {/* Divider */}
            <div className="flex h-[24.529px] items-center justify-center w-0">
              <div className="rotate-90">
                <div className="h-0 w-[24.529px]">
                  <div className="absolute inset-[-1px_0_0_0]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.5293 1">
                      <line stroke="#353434" x2="24.5293" y1="0.5" y2="0.5" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* User Profile */}
            <img alt="" className="rounded-[12px] size-[40px] object-cover shrink-0" src={imgUserProfileImage} />
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          <div className="flex flex-col gap-[24px]">
            {/* Timestamps */}
            <div className="flex gap-[24px] items-center">
              <div className="flex items-center gap-[8px]">
                <Calendar size={16} className="text-[#6f6e6f]" />
                <span className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                  {t("riskDetail.firstDetected")}
                </span>
                <span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                  2026-02-28 14:23 UTC
                </span>
              </div>
              <div className="flex items-center gap-[8px]">
                <Calendar size={16} className="text-[#6f6e6f]" />
                <span className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                  {t("riskDetail.lastUpdated")}
                </span>
                <span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                  2026-03-02 09:15 UTC
                </span>
              </div>
            </div>

            {/* Severity-driven hero banner — bg tint, badge color, and badge
                text all derived from the selected risk's severity (mapped from
                the Global Monitor pin that the user clicked). */}
            {(() => {
              const { heroBg, solid, labelKey } = getDetailSeverityStyle(selectedRiskId);
              return (
                <div className="relative rounded-[20px]" style={{ backgroundColor: heroBg }}>
                  <div className="flex items-center justify-between p-[16px]">
                    <div className="flex flex-col gap-[8px]">
                      <p className="font-['Noto_Sans:Display_SemiBold',sans-serif] font-semibold leading-[32px] text-[#414042] text-[24px]" style={{ fontVariationSettings: "'CTGR' 100, 'wdth' 100" }}>
                        {tRiskBreadcrumb(selectedRiskId, selectedRiskId && riskDetailData[selectedRiskId] ? riskDetailData[selectedRiskId].breadcrumb : t("riskDetail.riskDetailsFallback"))}
                      </p>
                    </div>
                    <div className="flex gap-[8px] items-center px-[16px] py-[8px] rounded-[9999px]" style={{ backgroundColor: solid }}>
                      <AlertTriangle size={20} className="text-white" />
                      <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-white" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t(labelKey)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* AI Briefing Card with Internal Scroll */}
            <BriefingCard />

            {/* Impact Chain Table */}
            <ImpactChainTable selectedRiskId={selectedRiskId} />

            {/* Source Evidence Collapsible */}
            <SourceEvidenceCollapsible />
          </div>
        </div>
        </div>
          )}
        </>
      )}

      {/* Dismiss Modal */}
      {showDismissModal && (
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)] flex items-center justify-center z-50">
          <div className="bg-white rounded-[16px] p-[32px] w-[500px] shadow-[0px_8px_32px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-[24px]">
              <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[20px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("riskDetail.dismissRisk")}
              </p>
              <button onClick={() => setShowDismissModal(false)}>
                <X size={24} className="text-[#6f6e6f]" />
              </button>
            </div>

            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f] mb-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("dismissModal.info")}
            </p>

            <div className="mb-[8px]">
              <label className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434] mb-[8px] block" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("dismissModal.reasonLabel")} <span className="text-[#cd4747]">*</span>
              </label>
              <textarea
                value={dismissReason}
                onChange={(e) => setDismissReason(e.target.value)}
                placeholder={t("dismissModal.reasonPlaceholder")}
                className="w-full h-[120px] p-[12px] border border-[#e0e0e0] rounded-[8px] font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] resize-none focus:border-[#8cb2c4] focus:outline-none"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              />
            </div>
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#8f8f8f] mt-[8px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              <span className="text-[#cd4747]">{t("riskList.modal.required")}</span>{t("riskList.modal.requiredHint")}
            </p>

            <div className="flex gap-[12px] justify-end mt-[24px]">
              <button
                onClick={() => {
                  setShowDismissModal(false);
                  setDismissReason("");
                }}
                className="px-[20px] py-[10px] border border-[#e0e0e0] rounded-[12px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434] hover:bg-[#f5f5f5]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("common.cancel")}
              </button>
              <button
                onClick={handleDismiss}
                className="px-[20px] py-[10px] bg-[#cd4747] rounded-[12px] font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-white hover:bg-[#b83e3e] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("riskDetail.dismissRisk")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Save Report Modal */}
      {showSaveModal && (
        <div className="absolute inset-0 bg-[rgba(0,0,0,0.5)] flex items-center justify-center z-50">
          <div className="bg-white rounded-[16px] p-[32px] w-[500px] shadow-[0px_8px_32px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-[24px]">
              <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[20px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("saveModal.title")}
              </p>
              <button onClick={() => setShowSaveModal(false)}>
                <X size={24} className="text-[#6f6e6f]" />
              </button>
            </div>

            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f] mb-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("saveModal.info")}
            </p>

            <div className="mb-[8px]">
              <label className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434] mb-[8px] block" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("saveModal.fileName")}
              </label>
              <div className="flex items-center gap-[8px]">
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  className="flex-1 p-[12px] border border-[#e0e0e0] rounded-[8px] font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                />
                <span className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                  .pdf
                </span>
              </div>
            </div>
            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#8f8f8f] mt-[8px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              The report will include all risk intelligence data, impact analysis, and recommended actions.
            </p>

            <div className="flex gap-[12px] justify-end mt-[24px]">
              <button
                onClick={() => setShowSaveModal(false)}
                className="px-[20px] py-[10px] border border-[#e0e0e0] rounded-[12px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434] hover:bg-[#f5f5f5]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("common.cancel")}
              </button>
              <button
                onClick={handleGenerateReport}
                className="px-[20px] py-[10px] bg-[#8cb2c4] rounded-[12px] font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-white hover:bg-[#7aa1b3]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("riskDetail.generateReport")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
