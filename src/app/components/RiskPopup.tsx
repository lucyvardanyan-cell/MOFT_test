import { useState } from "react";
import svgPaths from "../../imports/Content/svg-oa3ui51ljj";
import { imgGroup } from "../../imports/Content/svg-q60ok";
import { useT } from "../context/LanguageContext";
import type { TranslationKey } from "../data/translations";

interface Commodity {
  name: string;
  code: string;
}

interface NewsItem {
  source: string;
  timeAgo: string;
  /** Translation key for the relative-time label (`time.1h` etc). */
  timeAgoKey?: TranslationKey;
  headline: string;
  /** Translation key for the headline text (`news.r1.n1` etc). */
  headlineKey?: TranslationKey;
}

// English commodity name → translation key. Anything not listed here falls back
// to the raw English name so unknown commodities still render.
const COMMODITY_KEYS: Record<string, TranslationKey> = {
  "Petroleum Products": "impact.product.petroleum",
  "Fertilizers": "impact.product.fertilizers",
  "Rice": "product.rice",
  "Container Goods": "impact.product.containerGoods",
  "Crude Oil": "impact.product.crudeOil",
  "Electronics": "impact.product.electronics",
  "Textiles": "impact.product.textiles",
  "Container Freight": "impact.product.containerFreight",
  "Grain": "impact.product.grain",
  "Machinery": "impact.product.machinery",
  "Chemicals": "impact.product.chemicals",
  "Auto Parts": "impact.product.autoParts",
  "Automotive Parts": "impact.product.automotiveParts",
  "Semiconductors": "impact.product.semiconductors",
  "LNG": "impact.product.lng",
  "Palm Oil": "impact.product.palmOil",
  "Iron & Steel": "impact.product.ironSteel",
  "Steel": "impact.product.steel",
};

interface RiskData {
  title: string;
  /** Optional translation key for `title`. */
  titleKey?: TranslationKey;
  subtitle: string;
  /** Optional translation key for `subtitle`. */
  subtitleKey?: TranslationKey;
  severity: "High" | "Moderate" | "Low";
  code: string;
  description: string;
  /** Optional translation key for `description`. */
  descKey?: TranslationKey;
  commodities: Commodity[];
  news: NewsItem[];
}

const SEVERITY_KEY: Record<RiskData["severity"], TranslationKey> = {
  High: "risk.severity.high",
  Moderate: "risk.severity.moderate",
  Low: "risk.severity.low",
};

interface RiskPopupProps {
  onClose: () => void;
  onInvestigate: () => void;
  risk: RiskData;
}

export default function RiskPopup({ onClose, onInvestigate, risk }: RiskPopupProps) {
  const t = useT();
  const [isExpanded, setIsExpanded] = useState(false);

  const titleText = risk.titleKey ? t(risk.titleKey) : risk.title;
  const subtitleText = risk.subtitleKey ? t(risk.subtitleKey) : risk.subtitle;
  const descriptionText = risk.descKey ? t(risk.descKey) : risk.description;

  const severityColors = {
    High: { bg: '#cd4747', lightBg: '#faeded' },
    Moderate: { bg: '#e06a2b', lightBg: '#fff3eb' },
    Low: { bg: '#a96c25', lightBg: '#fff8e8' }
  };

  return (
    <div className="bg-white flex flex-col h-full rounded-[32px] shadow-[0px_3.897px_1.559px_rgba(140,178,196,0.06),0px_9.365px_3.746px_rgba(140,178,196,0.08),0px_17.634px_7.054px_rgba(140,178,196,0.1),0px_31.456px_12.583px_rgba(140,178,196,0.13),0px_58.836px_23.534px_rgba(140,178,196,0.15),0px_140.831px_56.332px_rgba(140,178,196,0.21)]">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto p-[32px] pb-0">
        {/* Title with Badge and Close */}
        <div className="flex items-center justify-between mb-[16px]">
          <div className="flex gap-[8px] items-center px-[12px] py-[4px] rounded-[9999px]" style={{ backgroundColor: severityColors[risk.severity].bg }}>
            <div className="relative w-[16px] h-[16px] shrink-0">
              <div className="absolute inset-[7.67%_5.16%_7.67%_5.18%]" style={{ maskImage: `url('${imgGroup}')`, maskSize: '24px 24px', maskPosition: '-1.244px -1.84px' }}>
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.3445 13.5466">
                  <g>
                    <path d={svgPaths.p3eed2800} fill="white" />
                    <path d={svgPaths.p21fe2b40} fill="white" />
                    <path d={svgPaths.p18fb9c00} fill="white" />
                  </g>
                </svg>
              </div>
            </div>
            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[14px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t(SEVERITY_KEY[risk.severity])}
            </p>
          </div>
          <button onClick={onClose} className="w-[24px] h-[24px] flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5.27051 18.7295L18.7295 5.27051M5.27051 5.27051L18.7295 18.7295" stroke="#70717F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex flex-col gap-[8px] mb-[16px]">
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[32px] text-[#414042] text-[18px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {titleText} — {subtitleText}
          </p>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[#6f6e6f] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {risk.code}
          </p>
        </div>

        {/* Description with Read More/Less */}
        <div className="mb-[16px]">
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[#6f6e6f] text-[14px] leading-[1.5]"
            style={{
              fontVariationSettings: "'CTGR' 0, 'wdth' 100",
              ...(!isExpanded ? {
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              } : {})
            }}
          >
            {descriptionText}
          </p>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[#8cb2c4] font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] mt-[4px] hover:underline"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {isExpanded ? t("riskPopup.readLess") : t("riskPopup.readMore")}
          </button>
        </div>

        {/* Affected Commodities */}
        <div className="flex flex-col gap-[16px] mb-[24px]">
          <div className="flex items-center justify-between">
            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("riskPopup.affectedCommodities")}
            </p>
            <div className="flex gap-[4px] items-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <g>
                  <path d="M14.3333 5.99996L8 2.66663L1.66667 5.99996L8 9.33329L14.3333 5.99996Z" stroke="#CD4747" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M8 14.4067V9.33337" stroke="#CD4747" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M1.66667 10.6666V5.99996L8 9.33329L14.3333 5.99996V10.6666" stroke="#CD4747" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M6.10667 3.82666L12.3333 7.05999" stroke="#CD4747" strokeLinecap="round" strokeLinejoin="round"/>
                </g>
              </svg>
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: severityColors[risk.severity].bg }}>
                {t("riskPopup.goodsAffected", { n: risk.commodities.length })}
              </p>
            </div>
          </div>

          {/* Commodity Chips */}
          <div className="flex flex-wrap gap-[8px] w-full">
            {risk.commodities.map((commodity, index) => {
              const tName = COMMODITY_KEYS[commodity.name] ? t(COMMODITY_KEYS[commodity.name]) : commodity.name;
              return (
                <div key={index} className="flex gap-[8px] items-center px-[16px] py-[8px] rounded-[12px] border border-[#cfcfcf]">
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[#414042] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {tName}
                  </p>
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100", color: severityColors[risk.severity].bg }}>
                    {commodity.code}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Divider */}
        <div className="h-[0.5px] mb-[24px]">
          <svg className="w-full h-[0.5px]" viewBox="0 0 385 1" fill="none" preserveAspectRatio="none">
            <line x1="0" y1="0.25" x2="385" y2="0.25" stroke="url(#paint0_linear)" strokeWidth="0.5"/>
            <defs>
              <linearGradient id="paint0_linear" x1="0" y1="0" x2="385" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8CB2C4"/>
                <stop offset="0.478091" stopColor="#D7C88D"/>
                <stop offset="0.855769" stopColor="#ECCF7E"/>
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Latest News */}
        <div className="flex flex-col gap-[16px] mb-[32px]">
          <div className="flex items-center justify-between">
            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("riskPopup.latestNews")}
            </p>
            <div className="flex gap-[4px] items-center">
              <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#bd8913] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("riskPopup.viewAll")}
              </p>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M5.94 12.2799L10.2867 7.93325L5.94 3.58659" stroke="#BD8913" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10"/>
              </svg>
            </div>
          </div>

          {/* News Items - No Logos */}
          <div className="flex flex-col gap-[12px]">
            {risk.news.map((newsItem, index) => (
              <div key={index} className="flex gap-[12px] items-start px-[16px] py-[12px] rounded-[20px] border border-[#cfcfcf]">
                <div className="flex-1 flex flex-col gap-[8px]">
                  <div className="flex items-center justify-between">
                    <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#353434] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {newsItem.source}
                    </p>
                    <div className="flex gap-[4px] items-center">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8.00001 14.6667C4.31801 14.6667 1.33334 11.682 1.33334 8.00004C1.33334 4.31804 4.31801 1.33337 8.00001 1.33337C11.682 1.33337 14.6667 4.31804 14.6667 8.00004C14.6667 11.682 11.682 14.6667 8.00001 14.6667Z" stroke="#6F6E6F" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10.4733 10.12L8.40667 8.88667C8.04667 8.67334 7.75333 8.16 7.75333 7.74V5.00667" stroke="#6F6E6F" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#6f6e6f] text-[12px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {newsItem.timeAgoKey ? t(newsItem.timeAgoKey) : newsItem.timeAgo}
                      </p>
                    </div>
                  </div>
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#353434] text-[13px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {newsItem.headlineKey ? t(newsItem.headlineKey) : newsItem.headline}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Buttons at Bottom */}
      <div className="flex gap-[12px] p-[32px] border-t border-transparent">
        <button
          onClick={onInvestigate}
          className="bg-[#cba344] hover:bg-[#b8923d] transition-colors flex items-center justify-between px-[24px] py-[10px] rounded-[12px] flex-1"
        >
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-white whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("riskPopup.investigate")}
          </p>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M14.43 5.92993L20.5 11.9999L14.43 18.0699" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M3.5 12H20.33" stroke="white" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button
          onClick={onClose}
          className="border border-[#cba344] hover:bg-[rgba(203,163,68,0.1)] transition-colors flex items-center px-[20px] py-[10px] rounded-[12px]"
        >
          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[#414042] text-[14px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("riskPopup.viewGoods")}
          </p>
        </button>
      </div>
    </div>
  );
}
