// Country asset registry — flags + map outlines sourced from the MOFT Design System
// (Figma: MOFT-Design-System). Each country has a circular flag and a country
// map outline, both as optimized SVGs in src/assets/countries/.

import flagAustralia from "../../assets/countries/flags/australia.svg";
import flagBrazil from "../../assets/countries/flags/brazil.svg";
import flagCanada from "../../assets/countries/flags/canada.svg";
import flagIndia from "../../assets/countries/flags/india.svg";
import flagIndonesia from "../../assets/countries/flags/indonesia.svg";
import flagKenya from "../../assets/countries/flags/kenya.svg";
import flagMalaysia from "../../assets/countries/flags/malaysia.svg";
import flagNetherlands from "../../assets/countries/flags/netherlands.svg";
import flagNewZealand from "../../assets/countries/flags/new-zealand.svg";
import flagPakistan from "../../assets/countries/flags/pakistan.svg";
import flagRussia from "../../assets/countries/flags/russia.svg";
import flagSriLanka from "../../assets/countries/flags/sri-lanka.svg";
import flagThailand from "../../assets/countries/flags/thailand.svg";
import flagUsa from "../../assets/countries/flags/usa.svg";
import flagVietnam from "../../assets/countries/flags/vietnam.svg";

import mapAustralia from "../../assets/countries/maps/australia.svg?raw";
import mapBrazil from "../../assets/countries/maps/brazil.svg?raw";
import mapCanada from "../../assets/countries/maps/canada.svg?raw";
import mapIndia from "../../assets/countries/maps/india.svg?raw";
import mapIndonesia from "../../assets/countries/maps/indonesia.svg?raw";
import mapKenya from "../../assets/countries/maps/kenya.svg?raw";
import mapMalaysia from "../../assets/countries/maps/malaysia.svg?raw";
import mapNetherlands from "../../assets/countries/maps/netherlands.svg?raw";
import mapNewZealand from "../../assets/countries/maps/new-zealand.svg?raw";
import mapPakistan from "../../assets/countries/maps/pakistan.svg?raw";
import mapRussia from "../../assets/countries/maps/russia.svg?raw";
import mapSriLanka from "../../assets/countries/maps/sri-lanka.svg?raw";
import mapThailand from "../../assets/countries/maps/thailand.svg?raw";
import mapUsa from "../../assets/countries/maps/usa.svg?raw";
import mapVietnam from "../../assets/countries/maps/vietnam.svg?raw";

import type { TranslationKey } from "./translations";

export interface CountryAssets {
  /** Canonical English display name (also used as a lookup key elsewhere). */
  name: string;
  /** Translation-dictionary key — feed this into the `t()` translator for the localized name. */
  nameKey: TranslationKey;
  /** Circular flag — asset URL (drop shadow baked in). */
  flag: string;
  /**
   * Country map outline — raw SVG markup (imported with `?raw`), rendered
   * inline so the outline stroke can be toggled via CSS `currentColor`.
   * The country-specific aspect ratio and drop shadow are baked in.
   */
  map: string;
}

/**
 * Keyed by lowercased country name. Add a country here once its flag + map
 * SVGs exist in src/assets/countries/ and it becomes usable everywhere.
 */
export const COUNTRIES: Record<string, CountryAssets> = {
  australia: { name: "Australia", nameKey: "country.australia", flag: flagAustralia, map: mapAustralia },
  brazil: { name: "Brazil", nameKey: "country.brazil", flag: flagBrazil, map: mapBrazil },
  canada: { name: "Canada", nameKey: "country.canada", flag: flagCanada, map: mapCanada },
  india: { name: "India", nameKey: "country.india", flag: flagIndia, map: mapIndia },
  indonesia: { name: "Indonesia", nameKey: "country.indonesia", flag: flagIndonesia, map: mapIndonesia },
  kenya: { name: "Kenya", nameKey: "country.kenya", flag: flagKenya, map: mapKenya },
  malaysia: { name: "Malaysia", nameKey: "country.malaysia", flag: flagMalaysia, map: mapMalaysia },
  netherlands: { name: "Netherlands", nameKey: "country.netherlands", flag: flagNetherlands, map: mapNetherlands },
  "new zealand": { name: "New Zealand", nameKey: "country.newZealand", flag: flagNewZealand, map: mapNewZealand },
  pakistan: { name: "Pakistan", nameKey: "country.pakistan", flag: flagPakistan, map: mapPakistan },
  russia: { name: "Russia", nameKey: "country.russia", flag: flagRussia, map: mapRussia },
  "sri lanka": { name: "Sri Lanka", nameKey: "country.sriLanka", flag: flagSriLanka, map: mapSriLanka },
  thailand: { name: "Thailand", nameKey: "country.thailand", flag: flagThailand, map: mapThailand },
  usa: { name: "USA", nameKey: "country.usa", flag: flagUsa, map: mapUsa },
  vietnam: { name: "Vietnam", nameKey: "country.vietnam", flag: flagVietnam, map: mapVietnam },
};

/** Look up a country's assets by name (case-insensitive). Returns undefined if unknown. */
export function getCountry(name: string): CountryAssets | undefined {
  return COUNTRIES[name.trim().toLowerCase()];
}
