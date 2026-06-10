/**
 * Globe icon — the exact 5-path mark used in the Figma design system.
 *
 * Originally inlined inside LanguageSwitcher; lifted here so the map's
 * "reset to world view" control can use the identical glyph (and any future
 * call sites get the same icon by import). Paths come from the same Figma
 * export as the header search bar — they live in `imports/Frame2147225150`.
 */
import svgPathsFrame2 from "../../../imports/Frame2147225150/svg-h687ssdz79";

interface GlobeIconProps {
  /** Outer wrapper size in px. Default 24 matches the language switcher. */
  size?: number;
  /** Fill color applied to every path. Default mirrors the brand grey-blue. */
  color?: string;
}

export default function GlobeIcon({ size = 24, color = "#7797A7" }: GlobeIconProps) {
  return (
    <div
      className="flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <div className="relative size-full">
        <div className="absolute inset-[4.17%_6.25%_6.25%_4.17%]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.5 21.5">
            <path d={svgPathsFrame2.p11b35380} fill={color} />
          </svg>
        </div>
        <div className="absolute inset-[8.33%_59.21%_10.37%_27.3%]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.2375 19.51">
            <path d={svgPathsFrame2.p3d6df280} fill={color} />
          </svg>
        </div>
        <div className="absolute inset-[7.5%_29.32%_9.63%_57.54%]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.1525 19.89">
            <path d={svgPathsFrame2.p91f6a00} fill={color} />
          </svg>
        </div>
        <div className="absolute inset-[57.13%_10.37%_29.37%_8.33%]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.51 3.24">
            <path d={svgPathsFrame2.p12354180} fill={color} />
          </svg>
        </div>
        <div className="absolute inset-[27.24%_9.59%_59.63%_7.54%]">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.89 3.1525">
            <path d={svgPathsFrame2.p1773be00} fill={color} />
          </svg>
        </div>
      </div>
    </div>
  );
}
