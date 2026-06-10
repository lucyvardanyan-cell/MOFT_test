/**
 * ────────────────────────────────────────────────────────────────────────────
 *  API contract types
 *
 *  Every entity the backend will serve has a TypeScript interface here.
 *  These types are the single source of truth shared between:
 *    • the mock JSON files under /src/app/data/mock/*.json
 *    • the API accessor functions under /src/app/data/api/*.ts
 *    • the OpenAPI 3.0 spec at /handover/API_SPECIFICATION.yaml
 *
 *  When the backend changes a response shape, update three things at once:
 *    1. The interface below
 *    2. The matching JSON mock file
 *    3. The OpenAPI schema entry
 *
 *  Field constraints (max length, enum values, etc.) are documented inline
 *  with `@maxLength`, `@enum`, `@pattern`, `@nullable` JSDoc tags so the
 *  same comments can be parsed by tooling later.
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { TranslationKey } from "../translations";

/* ── Shared scalar types ──────────────────────────────────────────────── */

/** Risk severity, in increasing order of impact. */
export type RiskSeverity = "Low" | "Moderate" | "High" | "Critical";

/**
 * Geographic scope of a risk event.
 *
 * - `"uae"`     — the risk has direct, primary impact on UAE trade flows
 *                 (e.g. Strait of Hormuz, Red Sea routes, key UAE imports).
 * - `"global"`  — broad, non-UAE-specific event (e.g. Shanghai congestion,
 *                 Ukraine grain export rules).
 *
 * Drives the Global / UAE toggle on the Risk Intelligence list view.
 * The toggle defaults to "Global" which shows ALL risks (the union); the
 * "UAE" position shows only `scope === "uae"` rows.
 */
export type RiskScope = "global" | "uae";

/** Inventory health flag for a single commodity. */
export type InventoryStatus = "good" | "warning" | "critical";

/** ISO 8601 timestamp string with explicit UTC suffix.
 *  Format: `YYYY-MM-DD HH:MM UTC` (NOTE: space, not `T` — display-ready). */
export type UtcDisplayTime = string;

/** Longitude / latitude tuple, in degrees. WGS84 datum. */
export type LonLat = [longitude: number, latitude: number];

/* ── Risks (Global Monitor map + Risk Intelligence list) ──────────────── */

/**
 * A risk event displayed on the Global Monitor map (one marker per record).
 * @see /src/app/data/mock/global-risks.json
 * @see /src/app/components/GlobalMonitor.tsx (the consuming view)
 */
export interface GlobalRisk {
  /** Stable risk identifier. Used as the route parameter for the detail page.
   *  @minimum 1 @maximum 9999 */
  id: number;
  /** Display title, English fallback.
   *  @maxLength 80 — anything longer is truncated in the map popup. */
  title: string;
  /** Optional secondary line under the title.
   *  @maxLength 120 */
  subtitle: string;
  /** Drives the marker color (red/orange/gold/red) and detail-page hero tint. */
  severity: RiskSeverity;
  /** [longitude, latitude]. Markers outside the visible viewport are clipped. */
  coordinates: LonLat;
}

/**
 * An active (non-archived) risk in the Risk Intelligence list view.
 * @see /src/app/data/mock/active-risks.json
 * @see /src/app/components/RiskListScreen.tsx
 */
export interface ActiveRisk {
  /** Stable risk identifier; disjoint from {@link ArchivedRisk.id}. */
  id: number;
  /** English title (fallback if {@link titleKey} is missing).
   *  @maxLength 80 */
  title: string;
  /** Optional translation-dictionary key for {@link title}. */
  titleKey?: TranslationKey;
  /** English subtitle (fallback if {@link subtitleKey} is missing).
   *  @maxLength 120 */
  subtitle: string;
  /** Optional translation-dictionary key for {@link subtitle}. */
  subtitleKey?: TranslationKey;
  /** Display category label, English fallback.
   *  @maxLength 30 */
  category: string;
  /** Optional translation-dictionary key for {@link category}. */
  categoryKey?: TranslationKey;
  severity: RiskSeverity;
  firstDetected: UtcDisplayTime;
  lastUpdated: UtcDisplayTime;
  /** Number of affected goods. Shown verbatim in the list view.
   *  @minimum 0 */
  goods: number;
  /** Mirror of {@link goods} used by some screens. Backend can collapse to one. */
  impactedGoods: number;
  /** Geographic scope — drives the Global / UAE toggle filter on the Risk
   *  Intelligence list view. Optional for backwards compatibility; rows
   *  without a scope are treated as "global" by the filter. */
  scope?: RiskScope;
}

/**
 * A risk that has been dismissed and moved to the archive.
 * @see /src/app/data/mock/archived-risks.json
 * @see /src/app/components/RiskListScreen.tsx ("Archive" tab)
 */
export interface ArchivedRisk {
  id: number;
  /** @maxLength 80 */
  title: string;
  titleKey?: TranslationKey;
  /** @maxLength 30 */
  category: string;
  categoryKey?: TranslationKey;
  severity: RiskSeverity;
  /** Display name of the user who dismissed the risk.
   *  @maxLength 50 */
  dismissedBy: string;
  dismissedOn: UtcDisplayTime;
  /** Free-text reason captured when dismissing.
   *  @maxLength 500 */
  reason: string;
  /** @minimum 0 */
  impactedGoods: number;
  /** Geographic scope — drives the Global / UAE toggle filter on the Risk
   *  Intelligence Archive view. See {@link ActiveRisk.scope}. */
  scope?: RiskScope;
}

/* ── Dependencies (commodity import dependency view) ──────────────────── */

/**
 * A single commodity tracked on the Dependencies "By Critical Goods" tab.
 * @see /src/app/data/mock/dependencies.json
 * @see /src/app/components/Dependencies.tsx
 */
export interface Dependency {
  id: number;
  /** Common product name, English fallback.
   *  @maxLength 30 */
  product: string;
  /** Category slug used to look up an icon. See `categoryIcons` map
   *  in DependencyCard.tsx for the closed enum.
   *  @enum Beverages | Cleaning__Disinfection | Condiments | Dairy___Eggs |
   *        Edible_Oils | Fruits | Grain | Industrial_Chemicals | Lab |
   *        Legumes | Live_Animals | Measurement_Instruments | Meat |
   *        Medical | Medical_Devices | Medical_Supplies | Prepared_Food |
   *        SWEETENERS | Sea_Food | Spices | Vegetables | Water___Infrastruction */
  category: string;
  /** Harmonized System code, 4 or 6 digits. Stored as string to preserve
   *  leading zeros (e.g. "0207" for poultry).
   *  @pattern ^[0-9]{4,6}$ */
  hsCode: string;
  /** English country name; matches {@link COUNTRIES} keys in countries.ts.
   *  @maxLength 30 */
  primarySupplier: string;
  /** Percentage of total imports from the primary supplier.
   *  @minimum 0 @maximum 100 */
  dependency: number;
  /** Free-text comma-separated list, formatted as "Country (NN%), ...".
   *  Parsed and re-translated client-side via the `tAltSuppliers` helper
   *  in Dependencies.tsx. Backend may switch to a structured array later.
   *  @maxLength 200 */
  alternateSuppliers: string;
  /** UAE consumption headline figure, pre-formatted with K/M suffix.
   *  Example: "27.5K", "1.2M".
   *  @maxLength 10 */
  uaeConsumption: string;
  /** Unit for {@link uaeConsumption}. Currently always "MT".
   *  @maxLength 6 */
  uaeConsumptionUnit: string;
  /** Days of inventory cover.
   *  @minimum 0 @maximum 999 */
  inventory: number;
  inventoryStatus: InventoryStatus;
  /** Comma-separated importer brand names. Each part may be looked up in
   *  the `IMPORTER_KEYS` map for translation.
   *  @maxLength 120 */
  topImporters: string;
  /** International reference price in USD/MT.
   *  @minimum 0 */
  intlPrice: number;
  /** Month-over-month price change %. Negative = price fell.
   *  @minimum -100 @maximum 100 */
  priceChange: number;
  /** Manufacturing capacity placeholder. "—" when not applicable.
   *  @maxLength 10 */
  mfgCapacity: string;
  risk: RiskSeverity;
}

/* ── Critical Goods (HS chapter chips) ────────────────────────────────── */

/**
 * One HS chapter row on the Critical Goods page. Uses translation keys
 * exclusively (no English fallbacks) because every label has both EN/AR.
 * @see /src/app/data/criticalGoodsData.ts (current source)
 * @see /src/app/components/CriticalGoods.tsx
 */
export interface CriticalGood {
  id: number;
  /** Translation key for the chapter chip label (e.g. "CH 01 - 05"). */
  chapterKey: TranslationKey;
  /** Translation key for the category name. */
  categoryKey: TranslationKey;
  /** Translation key for the comma-separated commodities list. */
  commoditiesKey: TranslationKey;
}

/* ── Notifications (header bell) ──────────────────────────────────────── */

/** Notification severity tier — drives the icon dot color in the panel. */
export type NotificationType = "high" | "warning" | "info" | "report";

/**
 * A single notification record displayed in the header bell panel.
 * @see /src/app/context/NotificationsContext.tsx
 */
export interface AppNotification {
  id: number;
  type: NotificationType;
  /** Translation key for the notification title. */
  titleKey: TranslationKey;
  /** Translation key for the description body.
   *  @maxLength 200 (when rendered) */
  descKey: TranslationKey;
  /** Translation key for the relative-time label (e.g. "12m ago"). */
  timeKey: TranslationKey;
  read: boolean;
}

/* ── User / Auth ──────────────────────────────────────────────────────── */

/** Roles the backend may grant on a session. See AUTHENTICATION.md
 *  for the RBAC matrix. */
export type UserRole = "viewer" | "analyst" | "officer" | "admin";

/**
 * Authenticated user profile, returned by GET /auth/me.
 */
export interface UserProfile {
  /** Stable user identifier (UUID). */
  id: string;
  /** Display name shown in the header (initials avatar tooltip).
   *  @maxLength 60 */
  displayName: string;
  /** Verified email address.
   *  @pattern ^[^@\s]+@[^@\s]+\.[^@\s]+$ */
  email: string;
  /** Optional profile photo URL. Falls back to a generated initials avatar.
   *  @nullable */
  avatarUrl: string | null;
  /** All roles the user holds. Backed by RBAC tables on the backend. */
  roles: UserRole[];
  /** Optional org/department string.
   *  @maxLength 60 */
  department: string | null;
}

/**
 * Standard error envelope returned by every endpoint on a 4xx / 5xx.
 */
export interface ApiError {
  /** Stable error code, e.g. "AUTH_EXPIRED", "VALIDATION_FAILED". */
  code: string;
  /** Human-readable message — safe to display.
   *  @maxLength 300 */
  message: string;
  /** Optional field-level details, used for form validation feedback. */
  fields?: Record<string, string>;
  /** Server-side correlation id; include in bug reports. */
  traceId?: string;
}

/**
 * Paginated list envelope. Used by any endpoint that returns a long list
 * (currently nothing — every list is < 50 items — but reserved for future
 * commodity / news scaling).
 */
export interface Paginated<T> {
  items: T[];
  total: number;
  /** 1-indexed page number. */
  page: number;
  /** Page size, capped at 100 by the backend. */
  pageSize: number;
}
