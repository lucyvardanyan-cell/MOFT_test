import { useState } from "react";
import svgPaths from "./svg-h687ssdz79";
import NotificationBell from "../../app/components/NotificationBell";
import LanguageSwitcher from "../../app/components/LanguageSwitcher";

interface InputRowProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  placeholder?: string;
}

function InputRow({ searchQuery: externalSearchQuery, onSearchChange, placeholder = "Search" }: InputRowProps) {
  const [internalSearchQuery, setInternalSearchQuery] = useState<string>("");
  const [searchFocused, setSearchFocused] = useState<boolean>(false);
  
  // Use external state if provided, otherwise use internal state
  const searchQuery = externalSearchQuery !== undefined ? externalSearchQuery : internalSearchQuery;
  const handleChange = (value: string) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setInternalSearchQuery(value);
    }
  };

  return (
    <div className={`relative rounded-[12px] border shrink-0 w-full h-[40px] transition-all duration-200 ${
      searchFocused 
        ? 'bg-white border-[#8cb2c4] shadow-[0_0_0_3px_rgba(140,178,196,0.1)]' 
        : searchQuery 
          ? 'bg-white border-[#c5d8e1]'
          : 'bg-[rgba(251,252,255,0.5)] border-[#c5d8e1] hover:bg-white hover:border-[#aec9d6]'
    }`} data-name="input-row">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[12px] py-[9px] relative size-full">
          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[16px]" data-name="Icon_Wrapper">
            <div className="flex-[1_0_0] h-full min-w-px overflow-clip relative" data-name="Icon_Base">
              <div className="absolute inset-[5.29%_5.07%_5.25%_5.08%]" data-name="Group">
                <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.375 14.3133">
                  <g id="Group">
                    <path d={svgPaths.p410ccc0} fill={searchFocused || searchQuery ? "#627d89" : "#919396"} id="Vector" className="transition-colors duration-200" />
                    <path d={svgPaths.p2cdb2100} fill={searchFocused || searchQuery ? "#627d89" : "#919396"} id="Vector_2" className="transition-colors duration-200" />
                  </g>
                </svg>
              </div>
            </div>
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleChange(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            placeholder={placeholder}
            className="flex-1 bg-transparent border-none outline-none font-['Noto_Sans:Regular',sans-serif] font-normal leading-[22px] text-[14px] text-[#353434] placeholder:text-[#8f8f8f]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          />
        </div>
      </div>
    </div>
  );
}

interface Frame2Props {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
}

export default function Frame2({ searchQuery, onSearchChange, searchPlaceholder }: Frame2Props = {}) {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative size-full">
      {/* Widened from the original 219px so the global-search placeholder
          ("Search risks, products, countries..." / its longer AR translation)
          isn't clipped. */}
      <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[320px]" data-name="Input Field">
        <InputRow searchQuery={searchQuery} onSearchChange={onSearchChange} placeholder={searchPlaceholder} />
      </div>
      <LanguageSwitcher />
      <NotificationBell />
      <div className="flex h-[24.529px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[24.529px]" data-name="Divider">
            <div className="absolute inset-[-1px_0_0_0]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.5293 1">
                <line id="Divider" stroke="var(--stroke-0, #353434)" x2="24.5293" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}