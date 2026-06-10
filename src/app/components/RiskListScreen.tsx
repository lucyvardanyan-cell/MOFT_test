import { useState } from "react";
import { X } from "lucide-react";
import imgUserProfileImage from "../../imports/RiskIntelligenceDetailsV2/d60f323e448b8a6a85a40a1d45dbb3c1ddd962c0.png";
import Frame2 from "../../imports/Frame2147225150/Frame2147225150";
import NoResultFound from "../../imports/NoResultFound71/NoResultFound71";
import { useT } from "../context/LanguageContext";
import type { TranslationKey } from "../data/translations";

/**
 * Geographic scope tag — drives the Global / UAE toggle filter. Rows
 * without a scope fall through as "global" so legacy data still renders
 * under the default selection.
 */
type RiskScope = "global" | "uae";

interface Risk {
  id: number;
  title: string;
  titleKey?: TranslationKey;
  subtitle: string;
  subtitleKey?: TranslationKey;
  severity: "High" | "Moderate" | "Low";
  category: string;
  categoryKey?: TranslationKey;
  goods: number;
  scope?: RiskScope;
}

interface ArchivedRisk {
  id: number;
  title: string;
  titleKey?: TranslationKey;
  severity: "High" | "Moderate" | "Low";
  category: string;
  categoryKey?: TranslationKey;
  dismissedBy: string;
  dismissedOn: string;
  reason: string;
  scope?: RiskScope;
}

const SEVERITY_KEY: Record<Risk["severity"], TranslationKey> = {
  High: "risk.severity.high",
  Moderate: "risk.severity.moderate",
  Low: "risk.severity.low",
};

interface Props {
  activeRisks: Risk[];
  archivedRisks: ArchivedRisk[];
  onSelectRisk: (id: number) => void;
  onRestoreRisk: (id: number, reason: string) => void;
}

export default function RiskListScreen({ activeRisks, archivedRisks, onSelectRisk, onRestoreRisk }: Props) {
  const t = useT();
  const titleOf = (r: { title: string; titleKey?: TranslationKey }) => r.titleKey ? t(r.titleKey) : r.title;
  const subtitleOf = (r: { subtitle: string; subtitleKey?: TranslationKey }) => r.subtitleKey ? t(r.subtitleKey) : r.subtitle;
  const categoryOf = (r: { category: string; categoryKey?: TranslationKey }) => r.categoryKey ? t(r.categoryKey) : r.category;
  const severityOf = (s: Risk["severity"]) => t(SEVERITY_KEY[s]);
  const [activeTab, setActiveTab] = useState("all");
  /** Scope toggle — defaults to "global" per spec. Filters both active
   *  and archived lists; "global" shows ALL risks (the union), "uae"
   *  filters down to rows tagged scope === "uae". */
  const [scope, setScope] = useState<RiskScope>("global");
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [restoreRiskId, setRestoreRiskId] = useState<number | null>(null);
  const [restoreReason, setRestoreReason] = useState("");
  const [searchQuery, setSearchQuery] = useState<string>("");

  /** Single source of truth for the scope predicate so the active and
   *  archived lists share the same filter logic. */
  const matchesScope = (r: { scope?: RiskScope }) =>
    scope === "global" ? true : (r.scope ?? "global") === "uae";

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case "High":
        return { bg: "#faeded", text: "#cd4747" };
      case "Moderate":
        return { bg: "#fff3eb", text: "#e06a2b" };
      case "Low":
        return { bg: "#f7e9d2", text: "#a96c25" };
      default:
        return { bg: "#f0f0f0", text: "#6f6e6f" };
    }
  };

  const filterRisks = () => {
    // 1) Severity tab filter (unchanged).
    let filtered = activeTab === "all" ? activeRisks : activeRisks.filter(r => r.severity.toLowerCase() === activeTab);
    // 2) Scope toggle filter (new). Runs in addition to the tab filter.
    filtered = filtered.filter(matchesScope);

    // Apply search filter — match against both English and translated text
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(risk =>
        risk.title.toLowerCase().includes(query) ||
        titleOf(risk).toLowerCase().includes(query) ||
        risk.subtitle.toLowerCase().includes(query) ||
        subtitleOf(risk).toLowerCase().includes(query) ||
        risk.category.toLowerCase().includes(query) ||
        categoryOf(risk).toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const filteredRisks = filterRisks();
  /** Archived rows share the scope filter so the count + cards stay in
   *  sync with the toggle position. */
  const filteredArchivedRisks = archivedRisks.filter(matchesScope);

  const handleRestore = () => {
    if (!restoreReason.trim()) {
      return;
    }
    if (restoreRiskId) {
      onRestoreRisk(restoreRiskId, restoreReason.trim());
    }
    setShowRestoreModal(false);
    setRestoreRiskId(null);
    setRestoreReason("");
  };

  const tabs: { id: string; labelKey: TranslationKey }[] = [
    { id: "all",      labelKey: "risk.tab.all" },
    { id: "high",     labelKey: "risk.severity.high" },
    { id: "moderate", labelKey: "risk.severity.moderate" },
    { id: "low",      labelKey: "risk.severity.low" },
    { id: "archive",  labelKey: "risk.tab.archive" },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-[24px] gap-[12px]">
        <div className="flex flex-col gap-[10px]">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[normal] text-black text-[18px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("page.riskIntelligence.title")}
          </p>
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#353434] tracking-[-0.42px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {activeTab === "archive"
              ? t("page.riskIntelligence.archived", { n: filteredArchivedRisks.length })
              : t("page.riskIntelligence.eventsShown", { n: filteredRisks.length })}
          </p>
        </div>

        <div className="flex items-center gap-[8px]">
          <Frame2
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder={t("risk.search")}
          />
          <img alt="" className="rounded-[12px] size-[40px] object-cover shrink-0" src={imgUserProfileImage} />
        </div>
      </div>

      {/* Content Container */}
      <div className="bg-[rgba(255,255,255,0.4)] rounded-[20px] p-[24px] flex-1 flex flex-col min-h-0">
        {/* Section Header with Tabs */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-[16px] gap-[12px]">
          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[18px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
            {t("risk.events")}
          </p>

          {/* Filters cluster — Global/UAE scope toggle, then severity tabs.

              The scope toggle is a proper two-label switch:

                Global  [●——]  UAE     ← Global active (default)
                Global  [——●]  UAE     ← UAE active

              Visually distinct from the severity tabs (which are pills
              in a bordered container) so the two filter clusters don't
              read as one undifferentiated 7-button row. */}
          <div className="flex flex-wrap items-center gap-[32px]">
            {/* Scope toggle — two-label switch.

                The whole control is a single radiogroup with three click
                targets: the left label, the switch knob, and the right
                label. Either label sets its scope directly; the switch
                flips to the other side. Keyboard-accessible via the
                track's `tabIndex` and arrow keys would be a future
                enhancement (the existing tab/click flow already covers
                the primary path). */}
            <div
              role="radiogroup"
              aria-label={t("risk.scope.label")}
              className="inline-flex items-center gap-[10px]"
            >
              {/* Left label — Global */}
              <button
                type="button"
                role="radio"
                aria-checked={scope === "global"}
                onClick={() => setScope("global")}
                className={
                  "text-[15px] tracking-[-0.4px] whitespace-nowrap transition-colors duration-150 " +
                  (scope === "global"
                    ? "text-[#353434] font-['Noto_Sans:Medium',sans-serif] font-medium"
                    : "text-[#8f8f8f] hover:text-[#353434] font-['Noto_Sans:Regular',sans-serif] font-normal")
                }
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("risk.scope.global" as TranslationKey)}
              </button>

              {/* Switch — track + knob.
                  Track stays in the system green (matches the YoY growth
                  accent used elsewhere) regardless of which side is
                  selected; only the knob position differs. The label
                  font weight + colour carries the active/inactive
                  signal. */}
              <button
                type="button"
                role="switch"
                aria-checked={scope === "uae"}
                aria-label={t("risk.scope.label")}
                onClick={() => setScope(scope === "global" ? "uae" : "global")}
                className={
                  "relative w-[44px] h-[24px] rounded-full bg-[#1ea672] hover:bg-[#168a5f] transition-colors duration-200 ease-out " +
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1ea672] focus-visible:ring-offset-2"
                }
              >
                {/* Knob — slides from start to end as scope flips.
                    Uses logical `start`/`translate-x` so it mirrors
                    correctly under RTL without extra plumbing. */}
                <span
                  aria-hidden="true"
                  className={
                    "absolute top-[2px] start-[2px] w-[20px] h-[20px] rounded-full bg-white " +
                    "shadow-[0_1px_2px_rgba(0,0,0,0.20)] transition-transform duration-200 ease-out " +
                    (scope === "uae" ? "translate-x-[20px] rtl:-translate-x-[20px]" : "translate-x-0")
                  }
                />
              </button>

              {/* Right label — UAE */}
              <button
                type="button"
                role="radio"
                aria-checked={scope === "uae"}
                onClick={() => setScope("uae")}
                className={
                  "text-[15px] tracking-[-0.4px] whitespace-nowrap transition-colors duration-150 " +
                  (scope === "uae"
                    ? "text-[#353434] font-['Noto_Sans:Medium',sans-serif] font-medium"
                    : "text-[#8f8f8f] hover:text-[#353434] font-['Noto_Sans:Regular',sans-serif] font-normal")
                }
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("risk.scope.uae" as TranslationKey)}
              </button>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-[4px] p-[4px] rounded-[16px] border border-[#cfcfcf]">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-[20px] sm:px-[32px] py-[6px] rounded-[14px] transition-colors ${
                    activeTab === tab.id
                      ? "bg-[#8cb2c4] text-white"
                      : "text-[#353434] hover:bg-[rgba(140,178,196,0.1)]"
                  }`}
                >
                  <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] tracking-[-0.48px] whitespace-nowrap" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                    {t(tab.labelKey)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto min-h-0">
          {activeTab === "archive" ? (
            /* Archive View — uses the scope-filtered list so the toggle
                 also affects which dismissed rows are visible. */
            <div className="flex flex-col gap-[16px]">
              {filteredArchivedRisks.map((risk) => {
                const styles = getSeverityStyles(risk.severity);
                return (
                  <div key={risk.id} className="bg-white rounded-[16px] p-[20px] border-b border-[#d9d9d9]">
                    <div className="flex flex-col lg:flex-row items-start lg:justify-between mb-[16px] gap-[12px]">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-[12px] flex-1 w-full">
                        <div className="flex-1 min-w-0">
                          <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[18px] text-[#353434] mb-[4px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {titleOf(risk)}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-[16px] lg:gap-[32px]">
                          <div className="flex flex-col gap-[8px]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {t("risk.col.severity")}
                            </p>
                            <div
                              className="px-[12px] py-[4px] rounded-[9999px] inline-flex"
                              style={{ backgroundColor: styles.bg }}
                            >
                              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px]" style={{ color: styles.text, fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                                {severityOf(risk.severity)}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-col gap-[8px]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {t("risk.col.category")}
                            </p>
                            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {categoryOf(risk)}
                            </p>
                          </div>

                          <div className="flex flex-col gap-[8px]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {t("riskList.col.dismissedBy")}
                            </p>
                            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {risk.dismissedBy}
                            </p>
                          </div>

                          <div className="flex flex-col gap-[8px]">
                            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {t("riskList.col.dismissedOn")}
                            </p>
                            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {risk.dismissedOn}
                            </p>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setRestoreRiskId(risk.id);
                          setShowRestoreModal(true);
                        }}
                        className="relative px-[32px] py-[12px] rounded-[12px] text-[#414042] font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] hover:bg-[#fafafa] lg:ms-[16px] transition-colors whitespace-nowrap"
                        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      >
                        <span className="relative">{t("riskList.restore")}</span>
                        <div aria-hidden="true" className="absolute border border-[#cba344] border-solid inset-0 pointer-events-none rounded-[12px]" />
                      </button>
                    </div>

                    <div className="pt-[12px] border-t border-[#e0e0e0]">
                      <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[13px] text-[#353434] mb-[4px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {t("riskList.dismissalReason")}
                      </p>
                      <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                        {risk.reason}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Active Risks Grid View */
            filteredRisks.length === 0 ? (
              // No Results Empty State
              <div className="flex flex-col items-center justify-center h-full py-[80px]">
                <div className="flex flex-col items-center gap-[16px] max-w-[300px]">
                  <div className="size-[80px]">
                    <NoResultFound />
                  </div>
                  <div className="text-center">
                    <h3 className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[20px] text-[#353434] mb-[8px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {t("common.noResults.title")}
                    </h3>
                    <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#8f8f8f]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                      {t("common.noResults.bodyFilter")}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-[24px]">
              {filteredRisks.map((risk) => {
                const styles = getSeverityStyles(risk.severity);
                return (
                  <div
                    key={risk.id}
                    onClick={() => onSelectRisk(risk.id)}
                    className="bg-white rounded-[16px] p-[16px] cursor-pointer transition-shadow"
                    style={{
                      boxShadow: 'none',
                      transition: 'box-shadow 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(140, 178, 196, 0.25)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <div className="flex flex-col lg:flex-row gap-[16px] lg:gap-[20px] items-start lg:items-center">
                      {/* Left side - Title and subtitle */}
                      <div className="flex-1 lg:pe-[16px] lg:border-e border-[#d9d9d9] min-w-0 w-full lg:w-auto">
                        <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[18px] text-[#353434] mb-[8px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                          {titleOf(risk)}
                        </p>
                        <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[16px] text-[#465962]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                          {subtitleOf(risk)}
                        </p>
                      </div>

                      {/* Right side - Metadata */}
                      <div className="flex flex-wrap gap-[16px] lg:gap-[32px] items-center">
                        <div className="flex flex-col gap-[8px]">
                          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {t("risk.col.goods")}
                          </p>
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {risk.goods}
                          </p>
                        </div>

                        <div className="flex flex-col gap-[8px]">
                          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {t("risk.col.category")}
                          </p>
                          <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[16px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {categoryOf(risk)}
                          </p>
                        </div>

                        <div className="flex flex-col gap-[8px] w-[90px]">
                          <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#364153]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                            {t("risk.col.severity")}
                          </p>
                          <div
                            className="px-[12px] py-[4px] rounded-[9999px] flex items-center justify-center"
                            style={{ backgroundColor: styles.bg }}
                          >
                            <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] whitespace-nowrap" style={{ color: styles.text, fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                              {severityOf(risk.severity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            )
          )}
        </div>
      </div>

      {/* Restore Modal */}
      {showRestoreModal && (
        <div className="fixed inset-0 bg-[rgba(0,0,0,0.5)] flex items-center justify-center z-50 p-[20px]">
          <div className="bg-white rounded-[16px] p-[32px] w-full max-w-[500px] shadow-[0px_8px_32px_rgba(0,0,0,0.2)]">
            <div className="flex items-center justify-between mb-[24px]">
              <p className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[20px] text-black" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("riskList.modal.title")}
              </p>
              <button onClick={() => {
                setShowRestoreModal(false);
                setRestoreRiskId(null);
                setRestoreReason("");
              }}>
                <X size={24} className="text-[#6f6e6f]" />
              </button>
            </div>

            <p className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[14px] text-[#6f6e6f] mb-[16px]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
              {t("riskList.modal.info")}
            </p>

            <div className="mb-[8px]">
              <label className="font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-[#353434] mb-[8px] block" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}>
                {t("riskList.modal.reasonLabel")} <span className="text-[#cd4747]">*</span>
              </label>
              <textarea
                value={restoreReason}
                onChange={(e) => setRestoreReason(e.target.value)}
                placeholder={t("riskList.modal.reasonPlaceholder")}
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
                  setShowRestoreModal(false);
                  setRestoreRiskId(null);
                  setRestoreReason("");
                }}
                className="px-[20px] py-[10px] border border-[#e0e0e0] rounded-[8px] font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px] text-[#353434] hover:bg-[#f5f5f5]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("common.cancel")}
              </button>
              <button
                onClick={handleRestore}
                className="px-[20px] py-[10px] bg-[#8cb2c4] rounded-[8px] font-['Noto_Sans:SemiBold',sans-serif] font-semibold text-[14px] text-white hover:bg-[#7aa1b3]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                {t("riskList.modal.title")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}