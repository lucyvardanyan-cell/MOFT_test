import { getCountry } from "../data/countries";

interface CountryMapProps {
  /** Country name — case-insensitive, must exist in COUNTRIES. */
  country: string;
  /**
   * When true, the country outline is drawn with the platform's light
   * blue → gold gradient (used to highlight the recommended supplier).
   * When false, the map shows as a clean white silhouette with only its
   * soft drop shadow — no outline.
   */
  bordered?: boolean;
  className?: string;
}

/**
 * Platform highlight gradient — the same light blue → tan → gold ramp used by
 * the supplier-card dividers and the recommended card border.
 */
function borderGradientDef(id: string): string {
  return (
    `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">` +
    `<stop offset="0" stop-color="#8cb2c4"/>` +
    `<stop offset="0.5" stop-color="#d7c88d"/>` +
    `<stop offset="1" stop-color="#eccf7e"/>` +
    `</linearGradient></defs>`
  );
}

/**
 * Country map outline from the MOFT Design System.
 *
 * The SVG is rendered inline (imported as raw markup) so its outline stroke —
 * authored as `currentColor` — can be toggled per-instance: the same country
 * map can appear highlighted in one card and plain in another. The SVG carries
 * its own viewBox aspect ratio and drop shadow, so it scales to the parent box
 * via `preserveAspectRatio` without distortion.
 */
export default function CountryMap({ country, bordered = false, className = "" }: CountryMapProps) {
  const data = getCountry(country);
  if (!data) return null;

  let svg = data.map;
  if (bordered) {
    // Point the outline stroke at the platform gradient and inject its def.
    const gradientId = `moft-map-border-${country.trim().toLowerCase().replace(/\s+/g, "-")}`;
    svg = svg
      .replaceAll('stroke="currentColor"', `stroke="url(#${gradientId})"`)
      .replace(/<svg\b[^>]*>/, (tag) => tag + borderGradientDef(gradientId));
  }

  return (
    <div
      role="img"
      aria-label={`${data.name} map outline`}
      className={`size-full [&>svg]:block [&>svg]:size-full ${className}`}
      // Plain maps keep `currentColor` strokes — transparent hides them entirely.
      style={{ color: "transparent" }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
