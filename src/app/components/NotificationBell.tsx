import { useState, useRef, useEffect } from "react";
import { AlertTriangle, TrendingUp, Package, FileText } from "lucide-react";
import svgPathsFrame2 from "../../imports/Frame2147225150/svg-h687ssdz79";
import { imgGroup1 as imgGroupFrame2 } from "../../imports/Frame2147225150/svg-7i27k";
import { useNotifications, type NotificationType } from "../context/NotificationsContext";
import { useT } from "../context/LanguageContext";

/* ----------------------------------------------------------------------------
 * NotificationBell — the header bell icon + its notifications dropdown.
 *
 * Reads/writes the shared NotificationsContext, so it behaves identically in
 * every header across the platform. Shows a red dot while there are unread
 * notifications; clicking the bell opens a panel listing them.
 * ------------------------------------------------------------------------- */

const TYPE_STYLES: Record<NotificationType, { bg: string; fg: string; Icon: typeof AlertTriangle }> = {
  high: { bg: "bg-[#faeded]", fg: "text-[#cd4747]", Icon: AlertTriangle },
  warning: { bg: "bg-[#fff3eb]", fg: "text-[#e06a2b]", Icon: TrendingUp },
  info: { bg: "bg-[#e8f0f3]", fg: "text-[#7797a6]", Icon: Package },
  report: { bg: "bg-[#e5f3eb]", fg: "text-[#083]", Icon: FileText },
};

const fvs = { fontVariationSettings: "'CTGR' 0, 'wdth' 100" };

export default function NotificationBell() {
  const t = useT();
  const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Close the panel on click / Escape outside the bell.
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
      {/* Bell button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={unreadCount ? t("notif.aria.unread", { n: unreadCount }) : t("notif.aria.label")}
        className="relative h-[40px] w-[40px] bg-gradient-to-b from-[rgba(255,255,255,0.52)] to-[rgba(255,255,255,0.28)] flex items-center justify-center rounded-[12px] shrink-0 hover:from-[rgba(255,255,255,0.72)] hover:to-[rgba(255,255,255,0.4)] transition-colors"
      >
        <div className="flex items-center justify-center size-[24px]">
          <div className="relative size-full">
            <div
              className="absolute inset-[4.92%_13.49%_4.96%_13.45%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3.227px_-1.18px] mask-size-[24px_24px]"
              style={{ maskImage: `url('${imgGroupFrame2}')` }}
            >
              <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.535 21.6308">
                <g>
                  <path d={svgPathsFrame2.p25c999c0} fill="#353434" />
                  <path d={svgPathsFrame2.p39b85b80} fill="#353434" />
                  <path d={svgPathsFrame2.p19da6c00} fill="#353434" />
                </g>
              </svg>
            </div>
          </div>
        </div>
        {/* Unread indicator — count badge. Sits inside the button, so clicking
            it opens the panel just like clicking the bell itself. */}
        {unreadCount > 0 && (
          <span
            className="absolute top-[2px] right-[2px] min-w-[16px] h-[16px] px-[3px] flex items-center justify-center rounded-full bg-[#cd4747] border-[1.5px] border-white text-white text-[10px] font-semibold leading-none"
            style={fvs}
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="absolute end-0 top-[48px] z-50 w-[380px] max-w-[calc(100vw-48px)] bg-white rounded-[16px] border border-[#e8eff3] shadow-[0px_12px_32px_rgba(53,52,52,0.16)] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between gap-[8px] px-[16px] py-[14px] border-b border-[#eef2f4]">
            <div className="flex items-center gap-[8px]">
              <p className="font-['Noto_Sans:Medium',sans-serif] font-medium text-[15px] text-[#353434]" style={fvs}>
                {t("notif.title")}
              </p>
              {unreadCount > 0 && (
                <span
                  className="bg-[#faeded] text-[#cd4747] text-[12px] font-medium rounded-full px-[8px] py-[1px]"
                  style={fvs}
                >
                  {t("notif.newCount", { n: unreadCount })}
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-[12px] font-medium text-[#7797a6] hover:text-[#627d89] transition-colors whitespace-nowrap"
                style={fvs}
              >
                {t("notif.markAllRead")}
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-[392px] overflow-y-auto">
            {notifications.map((n) => {
              const s = TYPE_STYLES[n.type];
              const Icon = s.Icon;
              return (
                <button
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  className={`w-full text-left flex gap-[12px] px-[16px] py-[12px] border-b border-[#f4f6f7] last:border-b-0 transition-colors hover:bg-[#f9fafa] ${
                    n.read ? "bg-white" : "bg-[#f4f7f9]"
                  }`}
                >
                  <div className={`shrink-0 size-[34px] rounded-[10px] flex items-center justify-center ${s.bg}`}>
                    <Icon size={17} className={s.fg} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-[8px]">
                      <p
                        className="flex-1 font-['Noto_Sans:Medium',sans-serif] font-medium text-[13px] text-[#353434] leading-[1.4]"
                        style={fvs}
                      >
                        {t(n.titleKey)}
                      </p>
                      {!n.read && <span className="shrink-0 mt-[5px] size-[7px] rounded-full bg-[#cd4747]" />}
                    </div>
                    <p
                      className="mt-[2px] font-['Noto_Sans:Regular',sans-serif] font-normal text-[12px] text-[#8f8f8f] leading-[1.5]"
                      style={fvs}
                    >
                      {t(n.descKey)}
                    </p>
                    <p
                      className="mt-[4px] font-['Noto_Sans:Regular',sans-serif] font-normal text-[11px] text-[#aeb4b8]"
                      style={fvs}
                    >
                      {t(n.timeKey)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
