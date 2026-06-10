/**
 * ────────────────────────────────────────────────────────────────────────────
 *  ChartDownloadButton — Download icon + confirmation modal for chart cards.
 *
 *  Drop this component in place of the plain <Download /> icon button on
 *  any chart card. It owns:
 *
 *    • The icon button itself (with hover effect + RTL-safe positioning).
 *    • A confirmation modal that lets the user:
 *        - tweak the suggested filename,
 *        - pick PDF / CSV / PNG output,
 *        - cancel or confirm.
 *    • The download dispatch — captures the chart SVG, builds the file,
 *      then saves it (File System Access API where supported, otherwise
 *      an anchor download).
 *    • A success/error toast via sonner.
 *
 *  Callers pass:
 *    - chart metadata (title, subtitle, inner gold label),
 *    - the `<svg>` ref (so we can rasterise on demand),
 *    - the underlying data + column definitions for the data table.
 *
 *  Companion file: lib/chartDownload.ts (pure utility — no React).
 * ────────────────────────────────────────────────────────────────────────────
 */
import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { Download, X, FileText, FileSpreadsheet, Image as ImageIcon, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

import { useT } from "../context/LanguageContext";
import {
  buildChartPdf,
  buildChartCsv,
  chartSvgToPngDataUrl,
  saveBlob,
  slugify,
  type ChartColumn,
  type DownloadFormat,
} from "../lib/chartDownload";

interface ChartDownloadButtonProps<TRow> {
  /** Chart title — drives the modal heading, PDF title, and default filename. */
  title: string;
  /** Chart subtitle — embedded in the PDF header. */
  subtitle?: string;
  /** Inner gold label on the card (e.g. "Exports"). Embedded in the PDF. */
  innerLabel?: string;
  /**
   * Live chart container ref. We query a descendant `<svg>` at click time
   * so the rasterised image always reflects the latest chart state.
   *
   * Why a container ref instead of an svg ref? Recharts replaces its
   * `<svg>` on resize, so a direct ref would go stale after a layout
   * change. Walking from a stable ancestor avoids that whole class of
   * bugs.
   */
  chartContainerRef: React.RefObject<HTMLElement>;
  /** Underlying data rows for the PDF/CSV data table. */
  rows: TRow[];
  /** Column definitions for the data table. */
  columns: ChartColumn<TRow>[];
  /** Extra className on the icon button — used for size tweaks. */
  className?: string;
}

export function ChartDownloadButton<TRow>({
  title,
  subtitle,
  innerLabel,
  chartContainerRef,
  rows,
  columns,
  className,
}: ChartDownloadButtonProps<TRow>) {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          "size-[28px] rounded-[8px] flex items-center justify-center text-[#6f6e6f] " +
          "transition duration-200 ease-out " +
          "hover:bg-[rgba(156,140,100,0.10)] hover:text-[#9c8c64] hover:scale-[1.08] " +
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9c8c64] focus-visible:ring-offset-1 " +
          "active:scale-[0.96] shrink-0 " +
          (className ?? "")
        }
        aria-label={t("tradeKpi.action.downloadChart")}
      >
        <Download size={14} />
      </button>
      {open && (
        <ChartDownloadModal
          title={title}
          subtitle={subtitle}
          innerLabel={innerLabel}
          chartContainerRef={chartContainerRef}
          rows={rows}
          columns={columns}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

/* ── Modal ─────────────────────────────────────────────────────────────── */

interface ChartDownloadModalProps<TRow> extends Omit<ChartDownloadButtonProps<TRow>, "className"> {
  onClose: () => void;
}

function ChartDownloadModal<TRow>({
  title,
  subtitle,
  innerLabel,
  chartContainerRef,
  rows,
  columns,
  onClose,
}: ChartDownloadModalProps<TRow>) {
  const t = useT();
  // Default the filename to a slug of the chart title — gives users a sane
  // starting point but stays fully editable.
  const defaultName = useMemo(() => slugify(title), [title]);
  const [filename, setFilename] = useState(defaultName);
  const [format, setFormat] = useState<DownloadFormat>("pdf");
  const [busy, setBusy] = useState(false);
  /** Inline feedback shown inside the modal — success closes the modal
   *  after a short delay, error keeps the modal open so the user can
   *  retry. */
  const [feedback, setFeedback] = useState<
    | { kind: "success"; message: string }
    | { kind: "error"; message: string }
    | null
  >(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Escape-to-close + focus trap kickoff.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) onClose();
    };
    document.addEventListener("keydown", onKey);
    // Move focus into the dialog so screen readers + keyboard users land in
    // the right place.
    dialogRef.current?.querySelector<HTMLInputElement>("input[name='filename']")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  const handleDownload = useCallback(async () => {
    setBusy(true);
    setFeedback(null);
    try {
      const chartSvg =
        chartContainerRef.current?.querySelector<SVGSVGElement>("svg") ?? null;
      // Compose the export based on the chosen format.
      let blob: Blob;
      if (format === "pdf") {
        blob = await buildChartPdf({
          title,
          subtitle,
          innerLabel,
          chartSvg,
          rows,
          columns,
          brand: {
            platformName: t("tradeKpi.download.brand.platform"),
            sectionName: t("tradeKpi.download.brand.section"),
            footerLine: t("tradeKpi.download.brand.footer", {
              date: new Date().toLocaleDateString(undefined, {
                day: "numeric",
                month: "short",
                year: "numeric",
              }),
            }),
          },
        });
      } else if (format === "csv") {
        blob = buildChartCsv({ title, chartSvg, rows, columns });
      } else {
        // PNG — just the chart image.
        if (!chartSvg) throw new Error("Chart SVG not found");
        const dataUrl = await chartSvgToPngDataUrl(chartSvg, 3);
        const res = await fetch(dataUrl);
        blob = await res.blob();
      }
      const result = await saveBlob(blob, filename || defaultName, format);
      if (result.saved) {
        setFeedback({
          kind: "success",
          message: t("tradeKpi.download.toast.success", { name: result.filename }),
        });
        // Close the modal after a short pause so the success banner is
        // visible long enough for the user to read it.
        window.setTimeout(() => onClose(), 1400);
      }
      // If !saved → user cancelled the OS picker. Keep the modal open so
      // they can retry without losing their filename / format choice.
    } catch (err) {
      console.error("[ChartDownloadModal] download failed", err);
      setFeedback({ kind: "error", message: t("tradeKpi.download.toast.error") });
    } finally {
      setBusy(false);
    }
  }, [chartContainerRef, columns, defaultName, filename, format, innerLabel, onClose, rows, subtitle, t, title]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chart-download-title"
      className="fixed inset-0 z-[55] flex items-center justify-center p-[16px]"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[rgba(20,20,20,0.45)] backdrop-blur-[2px] animate-in fade-in duration-200"
        onClick={busy ? undefined : onClose}
        aria-hidden="true"
      />
      {/* Dialog card */}
      <div
        ref={dialogRef}
        className="relative bg-white rounded-[16px] shadow-[0_20px_60px_-12px_rgba(0,0,0,0.25)] w-full max-w-[460px] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Header */}
        <div className="px-[20px] pt-[18px] pb-[12px] flex items-start gap-[12px] border-b border-[#f0f0f0]">
          <span
            aria-hidden="true"
            className="size-[36px] rounded-[10px] flex items-center justify-center shrink-0"
            style={{ backgroundColor: "rgba(156,140,100,0.12)", color: "#9c8c64" }}
          >
            <Download size={18} />
          </span>
          <div className="flex flex-col gap-[2px] flex-1 min-w-0">
            <p
              id="chart-download-title"
              className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[15px] text-[#353434]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("tradeKpi.download.modal.title")}
            </p>
            <p
              className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#6f6e6f] leading-[1.4]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("tradeKpi.download.modal.body", { name: title })}
            </p>
          </div>
          <button
            type="button"
            onClick={busy ? undefined : onClose}
            className="size-[28px] rounded-[8px] flex items-center justify-center text-[#6f6e6f] hover:bg-[#f4f4f4] hover:text-[#353434] transition-colors shrink-0"
            aria-label={t("tradeKpi.download.modal.close")}
            disabled={busy}
          >
            <X size={16} />
          </button>
        </div>

        {/* Body — format selector + filename */}
        <div className="px-[20px] py-[16px] flex flex-col gap-[16px]">
          <div className="flex flex-col gap-[8px]">
            <p
              className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] text-[#353434]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("tradeKpi.download.modal.format")}
            </p>
            <div className="grid grid-cols-3 gap-[8px]">
              <FormatChip
                active={format === "pdf"}
                onClick={() => setFormat("pdf")}
                icon={<FileText size={16} />}
                label={t("tradeKpi.download.format.pdf")}
                sub={t("tradeKpi.download.format.pdf.sub")}
                disabled={busy}
              />
              <FormatChip
                active={format === "csv"}
                onClick={() => setFormat("csv")}
                icon={<FileSpreadsheet size={16} />}
                label={t("tradeKpi.download.format.csv")}
                sub={t("tradeKpi.download.format.csv.sub")}
                disabled={busy}
              />
              <FormatChip
                active={format === "png"}
                onClick={() => setFormat("png")}
                icon={<ImageIcon size={16} />}
                label={t("tradeKpi.download.format.png")}
                sub={t("tradeKpi.download.format.png.sub")}
                disabled={busy}
              />
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="chart-download-filename"
              className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] text-[#353434]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("tradeKpi.download.modal.filename")}
            </label>
            <div className="flex items-stretch rounded-[8px] border border-[#e0e0e0] focus-within:border-[#9c8c64] transition-colors overflow-hidden">
              <input
                id="chart-download-filename"
                name="filename"
                type="text"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                disabled={busy}
                className="flex-1 px-[10px] py-[8px] text-[13px] text-[#353434] outline-none bg-transparent font-['Noto_Sans:Regular',sans-serif]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              />
              <span
                className="px-[10px] py-[8px] text-[12px] text-[#6f6e6f] bg-[#f7f7f7] border-s border-[#e0e0e0] flex items-center"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                .{format}
              </span>
            </div>
            <p
              className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[11px] text-[#8f8f8f]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("tradeKpi.download.modal.location")}
            </p>
          </div>
        </div>

        {/* Inline feedback banner — success or error. */}
        {feedback && (
          <div
            className={
              "mx-[20px] mb-[12px] -mt-[4px] px-[12px] py-[8px] rounded-[8px] flex items-center gap-[8px] text-[12px] font-['Noto_Sans:Medium',sans-serif] font-medium " +
              (feedback.kind === "success"
                ? "bg-[#e8f5ec] text-[#1f7a3d]"
                : "bg-[#fdecec] text-[#b3272b]")
            }
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            role="status"
            aria-live="polite"
          >
            {feedback.kind === "success" ? (
              <CheckCircle2 size={16} aria-hidden="true" />
            ) : (
              <AlertCircle size={16} aria-hidden="true" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        {/* Footer — cancel + download */}
        <div className="px-[20px] py-[14px] border-t border-[#f0f0f0] bg-[#fafafa] flex items-center justify-end gap-[8px]">
          <button
            type="button"
            onClick={busy ? undefined : onClose}
            disabled={busy}
            className="px-[14px] py-[8px] rounded-[8px] text-[13px] text-[#353434] bg-white border border-[#e0e0e0] hover:bg-[#f4f4f4] transition-colors disabled:opacity-50 font-['Noto_Sans:Medium',sans-serif] font-medium"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("tradeKpi.download.modal.cancel")}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={busy || !filename.trim()}
            className="inline-flex items-center gap-[6px] px-[14px] py-[8px] rounded-[8px] text-[13px] text-white bg-[#9c8c64] hover:bg-[#88795a] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-['Noto_Sans:Medium',sans-serif] font-medium"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {busy ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
            {busy
              ? t("tradeKpi.download.modal.preparing")
              : t("tradeKpi.download.modal.download")}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Format chip (PDF / CSV / PNG selector) ────────────────────────────── */

function FormatChip({
  active,
  onClick,
  icon,
  label,
  sub,
  disabled,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  sub: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={
        "flex flex-col items-start gap-[4px] p-[10px] rounded-[10px] border text-start transition-all duration-200 ease-out " +
        (active
          ? "border-[#9c8c64] bg-[rgba(156,140,100,0.06)] shadow-[0_2px_6px_rgba(156,140,100,0.12)]"
          : "border-[#e0e0e0] bg-white hover:border-[#c0b594] hover:bg-[#fafafa]") +
        " disabled:opacity-50 disabled:cursor-not-allowed"
      }
      aria-pressed={active}
    >
      <span
        className="size-[26px] rounded-[6px] flex items-center justify-center"
        style={{
          backgroundColor: active ? "rgba(156,140,100,0.12)" : "#f4f4f4",
          color: active ? "#9c8c64" : "#6f6e6f",
        }}
      >
        {icon}
      </span>
      <span
        className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[12px] text-[#353434]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        {label}
      </span>
      <span
        className="font-['Noto_Sans:Regular',sans-serif] font-normal text-[10px] text-[#8f8f8f] leading-[1.3]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        {sub}
      </span>
    </button>
  );
}
