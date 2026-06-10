import { useState, useRef, useEffect } from "react";
import { Check } from "lucide-react";
import GlobeIcon from "./icons/GlobeIcon";
import { useLanguage, type Lang } from "../context/LanguageContext";
import { useT } from "../context/LanguageContext";

/* ----------------------------------------------------------------------------
 * LanguageSwitcher — the header globe icon + EN/AR dropdown menu.
 *
 * Reads/writes the shared LanguageContext, so toggling the language here
 * flips the whole platform (text + RTL layout + persisted choice).
 * ------------------------------------------------------------------------- */

const fvs = { fontVariationSettings: "'CTGR' 0, 'wdth' 100" };

interface LangOption {
  code: Lang;
  /** Native-language label (always shown in its own script). */
  native: string;
  /** Direction marker for the row (so AR row reads right-to-left even in EN UI). */
  dir: "ltr" | "rtl";
}

const OPTIONS: LangOption[] = [
  { code: "en", native: "English", dir: "ltr" },
  { code: "ar", native: "العربية", dir: "rtl" },
];

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const t = useT();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onMouseDown(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative shrink-0">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={t("notif.languageMenu")}
        className="h-[40px] w-[40px] bg-gradient-to-b from-[rgba(255,255,255,0.52)] to-[rgba(255,255,255,0.28)] flex items-center justify-center rounded-[12px] shrink-0 hover:from-[rgba(255,255,255,0.72)] hover:to-[rgba(255,255,255,0.4)] transition-colors"
      >
        <GlobeIcon />
      </button>

      {open && (
        // The dropdown anchors to the side that's "outside" the header (LTR: right edge / RTL: left edge),
        // so it always opens away from the screen center. `rtl:` variants handle the flip.
        <div
          dir="ltr"
          className="absolute end-0 top-[48px] z-50 w-[180px] bg-white rounded-[14px] border border-[#e8eff3] shadow-[0px_12px_32px_rgba(53,52,52,0.16)] overflow-hidden py-[6px]"
        >
          {OPTIONS.map((opt) => {
            const active = opt.code === lang;
            return (
              <button
                key={opt.code}
                onClick={() => {
                  setLang(opt.code);
                  setOpen(false);
                }}
                dir={opt.dir}
                className={`w-full flex items-center justify-between gap-[8px] px-[14px] py-[8px] text-[14px] transition-colors hover:bg-[#f4f7f9] ${
                  active ? "text-[#353434]" : "text-[#6f6e6f]"
                }`}
                style={fvs}
              >
                <span className="font-medium">{opt.native}</span>
                {active && <Check size={16} className="text-[#7797a6] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
