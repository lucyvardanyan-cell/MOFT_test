import { useState } from "react";
import svgPaths from "../../imports/MainContentContainer/svg-6bxmevgv7l";
import NoResultFound from "../../imports/NoResultFound71/NoResultFound71";
import { CRITICAL_GOODS } from "../data/criticalGoodsData";
import { useT } from "../context/LanguageContext";

/* ----------------------------------------------------------------------------
 * Critical Goods — HS-chapter overview page.
 *
 * Mirrors the structure of the Import Dependencies page (title + search +
 * list/grid toggle + table) for platform consistency, with the columns and
 * content from the "Critical Goods V2" Figma design.
 * ------------------------------------------------------------------------- */

/** HS-chapter chip — light blue pill used in both the table and the cards. */
function ChapterChip({ chapter }: { chapter: string }) {
  return (
    <span
      className="inline-flex items-center bg-[#d8e6ed] rounded-[8px] px-[12px] py-[6px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#7797a6] whitespace-nowrap"
      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
    >
      {chapter}
    </span>
  );
}

interface CriticalGoodsProps {
  /** Called when the user clicks a chapter row or card. Routes to the
   *  per-chapter detail page in the parent App.tsx. */
  onSelectCriticalGood: (id: number) => void;
}

export default function CriticalGoods({ onSelectCriticalGood }: CriticalGoodsProps) {
  const t = useT();
  const [activeView, setActiveView] = useState<"list" | "grid">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const filteredData = searchQuery
    ? CRITICAL_GOODS.filter((item) => {
        const query = searchQuery.toLowerCase();
        return (
          t(item.chapterKey).toLowerCase().includes(query) ||
          t(item.categoryKey).toLowerCase().includes(query) ||
          t(item.commoditiesKey).toLowerCase().includes(query)
        );
      })
    : CRITICAL_GOODS;

  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      {/* Background Container with Padding */}
      <div className="bg-[rgba(255,255,255,0.4)] rounded-[20px] p-[24px] flex-1 flex flex-col min-h-0">
        {/* Controls Section */}
        <div className="flex-shrink-0 mb-[16px]">
          <div className="flex items-center justify-between gap-[16px] flex-wrap">
            {/* Title on the left */}
            <p
              className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[18px] text-black whitespace-nowrap"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("criticalGoods.cardTitle")}
            </p>

            {/* Controls on the right */}
            <div className="flex flex-wrap gap-[16px] items-center">
              {/* Search Input */}
              <div className="flex-shrink-0 w-[260px] lg:w-[380px] h-[44px] group">
                <div
                  className={`relative rounded-[16px] border h-full transition-all duration-200 ${
                    searchFocused
                      ? "bg-white border-[#8cb2c4] shadow-[0_0_0_3px_rgba(140,178,196,0.1)]"
                      : searchQuery
                        ? "bg-white border-[#c5d8e1]"
                        : "bg-[#f9fafa] border-[#c5d8e1] hover:bg-white hover:border-[#aec9d6]"
                  }`}
                >
                  <div className="flex items-center gap-[12px] px-[12px] h-full">
                    <div className="flex-shrink-0 size-[16px]">
                      <svg className="block size-full" fill="none" viewBox="0 0 14.375 14.3133">
                        <path d={svgPaths.p410ccc0} fill={searchFocused || searchQuery ? "#627d89" : "#919396"} className="transition-colors duration-200" />
                        <path d={svgPaths.p2cdb2100} fill={searchFocused || searchQuery ? "#627d89" : "#919396"} className="transition-colors duration-200" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setSearchFocused(true)}
                      onBlur={() => setSearchFocused(false)}
                      placeholder={t("criticalGoods.search")}
                      className="flex-1 min-w-0 bg-transparent border-none outline-none font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-[14px] text-[#353434] placeholder:text-[#8f8f8f]"
                      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                    />
                  </div>
                </div>
              </div>

              {/* View Toggle */}
              <div className="bg-[rgba(251,252,255,0.5)] flex gap-[8px] h-[44px] items-center p-[8px] rounded-[16px] border border-[#e8f0f3]">
                <button
                  onClick={() => setActiveView("list")}
                  className={`p-[6px] rounded-[8px] transition-colors ${activeView === "list" ? "bg-[#627d89]" : "bg-[#f3f7f9]"}`}
                  aria-label={t("common.viewList")}
                >
                  <svg className="size-[16px]" fill="none" viewBox="0 0 12.9984 12.3317">
                    <path d={svgPaths.p13c52a80} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.p121d4000} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.p5279e00} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.p199d2f90} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.p30220600} fill={activeView === "list" ? "white" : "#627D89"} />
                    <path d={svgPaths.pc913100} fill={activeView === "list" ? "white" : "#627D89"} />
                  </svg>
                </button>
                <button
                  onClick={() => setActiveView("grid")}
                  className={`p-[6px] rounded-[8px] transition-colors ${activeView === "grid" ? "bg-[#627d89]" : "bg-[#f3f7f9]"}`}
                  aria-label={t("common.viewGrid")}
                >
                  <svg className="size-[16px]" fill="none" viewBox="0 0 14.3333 14.3333">
                    <path d={svgPaths.p5c50900} fill={activeView === "grid" ? "white" : "#627D89"} />
                    <path d={svgPaths.p36861670} fill={activeView === "grid" ? "white" : "#627D89"} />
                    <path d={svgPaths.p32627c80} fill={activeView === "grid" ? "white" : "#627D89"} />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 flex flex-col min-h-0">
          {filteredData.length === 0 ? (
            // No Results Empty State
            <div className="bg-white rounded-[16px] border border-[#e0e0e0] flex flex-col items-center justify-center h-full py-[80px]">
              <div className="flex flex-col items-center gap-[16px] max-w-[300px]">
                <div className="size-[80px]">
                  <NoResultFound />
                </div>
                <div className="text-center">
                  <h3 className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[20px] text-[#353434] mb-[8px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("common.noResults.title")}
                  </h3>
                  <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#8f8f8f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t("common.noResults.body")}
                  </p>
                </div>
              </div>
            </div>
          ) : activeView === "grid" ? (
            // Grid / Card View
            <div className="flex-1 overflow-auto pb-[8px]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-[16px]">
                {filteredData.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => onSelectCriticalGood(item.id)}
                    aria-label={t(item.categoryKey)}
                    className="bg-white rounded-[16px] border border-[#e0e0e0] p-[16px] flex flex-col gap-[12px] text-start cursor-pointer hover:border-[#8cb2c4] hover:shadow-[0px_4px_12px_rgba(140,178,196,0.15)] transition-all"
                  >
                    <div className="flex flex-col gap-[8px] items-start">
                      <p
                        className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[15px] text-[#353434] leading-[1.4]"
                        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      >
                        {t(item.categoryKey)}
                      </p>
                      <ChapterChip chapter={t(item.chapterKey)} />
                    </div>
                    <div className="h-px w-full bg-[#ececec]" />
                    <div className="flex flex-col gap-[4px]">
                      <p
                        className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#8f8f8f]"
                        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      >
                        {t("criticalGoods.mentoredLabel")}
                      </p>
                      <p
                        className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434]"
                        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      >
                        {t(item.commoditiesKey)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            // List / Table View
            <div className="bg-white rounded-[16px] border border-[#e0e0e0] overflow-hidden flex-1 flex flex-col">
              <div className="flex-1 overflow-auto">
                <table className="w-full min-w-[720px]">
                  <thead>
                    <tr className="bg-[#efefef]">
                      <th className="px-[16px] py-[16px] text-start border-b border-[#aec9d6] w-[220px]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#364153] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("criticalGoods.col.chapter")}</p>
                      </th>
                      <th className="px-[16px] py-[16px] text-start border-b border-[#aec9d6] w-[35%]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#353434] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("criticalGoods.col.category")}</p>
                      </th>
                      <th className="px-[16px] py-[16px] text-start border-b border-[#aec9d6]">
                        <p className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[20px] text-[#353434] text-[14px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>{t("criticalGoods.col.mentored")}</p>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.map((item, index) => (
                      <tr
                        key={item.id}
                        onClick={() => onSelectCriticalGood(item.id)}
                        className={`${index % 2 === 1 ? "bg-[#f9f9f9]" : "bg-white"} hover:bg-[#f4f7f9] transition-colors cursor-pointer`}
                      >
                        <td className="px-[16px] py-[20px] border-b border-[#aec9d6] align-middle">
                          <ChapterChip chapter={t(item.chapterKey)} />
                        </td>
                        <td className="px-[16px] py-[20px] border-b border-[#aec9d6] align-middle">
                          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] text-[#353434] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {t(item.categoryKey)}
                          </p>
                        </td>
                        <td className="px-[16px] py-[20px] border-b border-[#aec9d6] align-middle">
                          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[24px] text-[#353434] text-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {t(item.commoditiesKey)}
                          </p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
