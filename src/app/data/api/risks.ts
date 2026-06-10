/**
 * ────────────────────────────────────────────────────────────────────────────
 *  api/risks.ts — Risk data accessors
 *
 *  THIS FILE IS A BACKEND INTEGRATION SEAM.
 *
 *  Each function below currently returns mock data sourced from JSON files
 *  under `../mock/`. The function signatures already match what the real
 *  REST endpoints will return, so swapping in real fetches is a one-line
 *  change per accessor. See the per-function `@integration` block for the
 *  exact replacement snippet.
 *
 *  Companion docs:
 *    • handover/API_SPECIFICATION.yaml   (machine-readable contract)
 *    • handover/API_REFERENCE.md         (examples, error codes)
 *    • handover/INTEGRATION_GUIDE.md     (step-by-step swap)
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { ActiveRisk, ArchivedRisk, GlobalRisk } from "./types";
// Mock JSON imports — these become network requests after backend wiring.
import activeRisksJson from "../mock/active-risks.json";
import archivedRisksJson from "../mock/archived-risks.json";
import globalRisksJson from "../mock/global-risks.json";
// import { apiFetch } from "./client";  // Uncomment when wiring real fetches.

/**
 * Active risks shown in the Risk Intelligence "All" tab.
 *
 * @integration  Replace the body with:
 *   `return apiFetch<ActiveRisk[]>("/risks?status=active");`
 *   Mark the function `async` and update the two callers in App.tsx
 *   (`useState(mockRisks)` → `useState<ActiveRisk[]>([])` + `useEffect`).
 *
 * @endpoint GET /risks?status=active
 * @auth required (any role)
 */
export function getActiveRisks(): ActiveRisk[] {
  return activeRisksJson as ActiveRisk[];
}

/**
 * Archived (dismissed) risks shown in the Risk Intelligence "Archive" tab.
 *
 * @integration  Replace with `apiFetch<ArchivedRisk[]>("/risks?status=archived")`.
 *
 * @endpoint GET /risks?status=archived
 * @auth required (any role)
 */
export function getArchivedRisks(): ArchivedRisk[] {
  return archivedRisksJson as ArchivedRisk[];
}

/**
 * Risks shown as pins on the Global Monitor world map.
 *
 * NOTE: These are intentionally distinct from {@link getActiveRisks} —
 * the Global Monitor surface tracks 9 fixed maritime chokepoints, while
 * the Risk Intelligence list tracks active investigations. The backend
 * may unify these later; for now keep them as separate endpoints.
 *
 * @integration  Replace with `apiFetch<GlobalRisk[]>("/risks/global")`.
 *
 * @endpoint GET /risks/global
 * @auth required (any role)
 */
export function getGlobalRisks(): GlobalRisk[] {
  return globalRisksJson as GlobalRisk[];
}

/**
 * Restore an archived risk to the active list.
 *
 * @integration  Replace with:
 *   `return apiFetch<ActiveRisk>(\`/risks/\${id}/restore\`, { method: "POST", body: { reason } });`
 *
 * @endpoint POST /risks/{id}/restore
 * @auth required (analyst | officer | admin)
 * @body { reason: string }  — max 500 chars; required for audit log
 */
export async function restoreRisk(id: number, reason: string): Promise<{ id: number; reason: string }> {
  // Mock implementation — no-op. Real backend should also emit an audit log
  // entry and notify watchers via the notifications stream.
  return Promise.resolve({ id, reason });
}

/**
 * Dismiss an active risk to the archive.
 *
 * @integration  Replace with:
 *   `return apiFetch<ArchivedRisk>(\`/risks/\${id}/dismiss\`, { method: "POST", body: { reason } });`
 *
 * @endpoint POST /risks/{id}/dismiss
 * @auth required (officer | admin)
 * @body { reason: string }  — max 500 chars
 */
export async function dismissRisk(id: number, reason: string): Promise<{ id: number; reason: string }> {
  return Promise.resolve({ id, reason });
}
