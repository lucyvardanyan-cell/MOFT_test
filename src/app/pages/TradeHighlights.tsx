/**
 * TradeHighlights — placeholder page for the second TradeKPI sidebar item.
 *
 * The Figma file does not yet contain a design for this view. We render a
 * branded "coming soon" panel so the navigation entry has a destination and
 * the user can see what to expect. Swap in the real layout when the design
 * lands; the file path will not change.
 */
import { Sparkles } from "lucide-react";
import { useT } from "../context/LanguageContext";

export default function TradeHighlights() {
  const t = useT();
  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      <div className="bg-[rgba(255,255,255,0.4)] rounded-[20px] p-[24px] flex-1 flex flex-col min-h-0 items-center justify-center">
        <div
          className="max-w-[520px] rounded-[20px] border border-[#e0e0e0] p-[40px] flex flex-col items-center gap-[16px] text-center"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgba(140,178,196,0.12) 0%, rgba(215,200,141,0.12) 50%, rgba(236,207,126,0.12) 100%)",
          }}
        >
          <div className="size-[56px] rounded-[16px] bg-white flex items-center justify-center shadow-[0px_8px_16px_rgba(195,145,54,0.18)]">
            <Sparkles size={28} className="text-[#c39136]" />
          </div>
          <h2
            className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[22px] text-[#353434]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeHighlights.comingSoon.title")}
          </h2>
          <p
            className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] leading-[1.6] text-[#6f6e6f] max-w-[420px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeHighlights.comingSoon.body")}
          </p>
        </div>
      </div>
    </div>
  );
}
