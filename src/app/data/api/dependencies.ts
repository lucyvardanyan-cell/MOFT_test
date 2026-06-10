/**
 * ────────────────────────────────────────────────────────────────────────────
 *  api/dependencies.ts — Commodity dependency accessors
 *
 *  Backend integration seam for the Dependencies page. See risks.ts for
 *  the same pattern explained at length.
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { Dependency } from "./types";
import dependenciesJson from "../mock/dependencies.json";
// import { apiFetch } from "./client";  // Uncomment when wiring real fetches.

/**
 * All tracked commodities (8 in the demo). Displayed on the Dependencies
 * "By Critical Goods" tab.
 *
 * @integration  Replace with `apiFetch<Dependency[]>("/dependencies")`.
 *
 * @endpoint GET /dependencies
 * @auth required (any role)
 */
export function getDependencies(): Dependency[] {
  return dependenciesJson as Dependency[];
}

/**
 * Filter dependencies by primary supplier country. Used by the Dependencies
 * "By Country" tab's empty-state country picker.
 *
 * @integration  Replace with `apiFetch<Dependency[]>(\`/dependencies?country=\${encodeURIComponent(country)}\`)`.
 *
 * @endpoint GET /dependencies?country={name}
 * @auth required (any role)
 */
export function getDependenciesByCountry(country: string): Dependency[] {
  return getDependencies().filter((d) => d.primarySupplier === country);
}
