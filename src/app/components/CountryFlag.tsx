import { getCountry } from "../data/countries";

interface CountryFlagProps {
  /** Country name — case-insensitive, must exist in COUNTRIES. */
  country: string;
  /** Rendered size in px (the flag is square/circular). Defaults to 24. */
  size?: number;
  className?: string;
}

/**
 * Circular country flag from the MOFT Design System. The drop shadow and
 * circular crop are baked into the SVG, so this is just a sized <img>.
 * Falls back to a neutral grey disc for unknown countries.
 */
export default function CountryFlag({ country, size = 24, className = "" }: CountryFlagProps) {
  const data = getCountry(country);
  const style = { width: size, height: size };

  if (!data) {
    return (
      <div
        className={`shrink-0 rounded-full bg-[#e0e0e0] ${className}`}
        style={style}
        aria-label={`${country} (flag unavailable)`}
      />
    );
  }

  return (
    <img
      src={data.flag}
      alt={`${data.name} flag`}
      className={`shrink-0 object-contain ${className}`}
      style={style}
    />
  );
}
