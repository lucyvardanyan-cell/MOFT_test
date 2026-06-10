/**
 * ────────────────────────────────────────────────────────────────────────────
 *  UseCaseSwitcher — the dropdown at the top of the sidebar that lets the
 *  user flip the entire app between use-cases (Supply Chain ↔ TradeKPI).
 *
 *  Visually mirrors the original "Supply Chain" pill (gradient background +
 *  blue 0.5px border + chevron). Click opens a dropdown anchored beneath
 *  the pill listing each available use-case with a check mark on the
 *  currently-active one.
 *
 *  When the user picks a use-case the parent (App.tsx) flips both the
 *  `useCase` state AND the `currentView` to the new use-case's default
 *  landing page — so the user never lands on a stale view from the other
 *  use-case (e.g. switching to TradeKPI from Critical Goods routes to
 *  Trade Overview, not into a nonexistent TradeKPI version of Critical
 *  Goods).
 *
 *  Collapses gracefully into icon-only mode when the sidebar is collapsed.
 * ────────────────────────────────────────────────────────────────────────────
 */
import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { useT } from "../context/LanguageContext";
import type { TranslationKey } from "../data/translations";
// Brand-gradient SVGs supplied by the designer for the use-case switcher.
// Imported with `?raw` so the inline `<linearGradient>` defs survive — an
// `<img src=…>` would not preserve the gradient stops on the path strokes.
import supplyChainSvg from "../../assets/use-cases/supply-chain.svg?raw";
import tradeKpiSvg from "../../assets/use-cases/trade-kpi.svg?raw";

/** Logical identifier for an app use-case. Add new ones here as the platform grows. */
export type UseCase = "supplyChain" | "tradeKpi";

interface UseCaseOption {
  id: UseCase;
  labelKey: TranslationKey;
}

const OPTIONS: UseCaseOption[] = [
  { id: "supplyChain", labelKey: "useCase.supplyChain" },
  { id: "tradeKpi",    labelKey: "useCase.tradeKpi" },
];

/* ── Inline icons ─────────────────────────────────────────────────────── */

/**
 * Rewrites every `id="…"` / `url(#…)` reference inside an SVG markup string
 * so multiple inlined copies on the same page don't collide. SVG IDs are
 * document-global; without this, two instances of the Supply Chain icon
 * would both anchor their gradient lookups to whichever defs block parsed
 * first, which can produce subtle render bugs.
 */
function uniquifySvgIds(svg: string, suffix: string): string {
  return svg
    .replace(/id="([^"]+)"/g, (_, id) => `id="${id}__${suffix}"`)
    .replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${id}__${suffix})`);
}

/**
 * Per-use-case glyph for the trigger pill and dropdown rows. Uses the
 * designer-supplied gradient SVGs (`/src/assets/use-cases/*.svg`).
 *
 * The `instance` prop is appended to every internal SVG id so multiple
 * instances (e.g. trigger + dropdown row) on the same page stay independent.
 */
function UseCaseIcon({ useCase, size = 20, instance }: { useCase: UseCase; size?: number; instance: string }) {
  const raw = useCase === "tradeKpi" ? tradeKpiSvg : supplyChainSvg;
  const html = uniquifySvgIds(raw, `${useCase}_${instance}`);
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, display: "inline-flex", alignItems: "center", justifyContent: "center" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className="size-[16px] transition-transform"
      style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
      fill="none"
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      <path d="M4 6L8 10L12 6" stroke="#353434" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── Component ─────────────────────────────────────────────────────────── */

interface UseCaseSwitcherProps {
  /** Currently active use-case (drives the chip label + check mark). */
  value: UseCase;
  /** Called when the user picks a different use-case. */
  onChange: (next: UseCase) => void;
  /** When true, hides the label + chevron and collapses to a 40px square. */
  isCollapsed?: boolean;
}

export default function UseCaseSwitcher({ value, onChange, isCollapsed = false }: UseCaseSwitcherProps) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const active = OPTIONS.find((o) => o.id === value) ?? OPTIONS[0];

  // Close on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative shrink-0" style={{ width: isCollapsed ? "40px" : "100%" }}>
      {/* Trigger pill — same gradient + border as the original "Supply Chain" chip */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("useCase.menu.label")}
        className="h-[40px] relative rounded-[12px] w-full cursor-pointer transition-colors"
        style={{
          backgroundImage:
            "linear-gradient(109.616deg, rgba(140, 178, 196, 0.1) 3.1544%, rgba(215, 200, 141, 0.1) 42.162%, rgba(236, 207, 126, 0.1) 76.19%, rgba(255, 240, 200, 0.1) 91.631%)",
        }}
      >
        <div aria-hidden="true" className="absolute border-[#8cb2c4] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_3px_10px_0px_rgba(160,184,181,0.32)]" />
        <div className="flex flex-row items-center size-full">
          <div
            className="flex gap-[10px] items-center px-[12px] py-[8px] relative size-full"
            style={{ justifyContent: isCollapsed ? "center" : "flex-start" }}
          >
            <div className="flex items-center justify-center shrink-0 size-[20px]">
              <UseCaseIcon useCase={value} instance="trigger" />
            </div>
            {!isCollapsed && (
              <>
                <p
                  className="flex-1 font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#353434] text-[14px] text-start tracking-[-0.42px] whitespace-nowrap"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {t(active.labelKey)}
                </p>
                <Chevron open={open} />
              </>
            )}
          </div>
        </div>
      </button>

      {/* Dropdown menu */}
      {open && !isCollapsed && (
        <div
          role="listbox"
          aria-label={t("useCase.menu.label")}
          // Anchors below the trigger, fills the same width as the trigger,
          // and sits on top of the sidebar nav (z-50 wins over the sidebar's
          // own z-40 stack).
          className="absolute start-0 end-0 top-[48px] z-50 bg-white rounded-[14px] border border-[#e8eff3] shadow-[0px_12px_32px_rgba(53,52,52,0.16)] overflow-hidden py-[6px]"
        >
          {OPTIONS.map((opt) => {
            const isActive = opt.id === value;
            return (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  setOpen(false);
                  if (!isActive) onChange(opt.id);
                }}
                className={`w-full flex items-center gap-[10px] px-[14px] py-[10px] text-start transition-colors hover:bg-[#f4f7f9] ${isActive ? "text-[#353434]" : "text-[#6f6e6f]"}`}
              >
                <UseCaseIcon useCase={opt.id} size={18} instance={`row_${opt.id}`} />
                <span
                  className="flex-1 font-['Noto_Sans:Medium',sans-serif] font-medium text-[14px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  {t(opt.labelKey)}
                </span>
                {isActive && <Check size={16} className="text-[#7797a6] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
