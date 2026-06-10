/**
 * ────────────────────────────────────────────────────────────────────────────
 *  api/client.ts — shared HTTP plumbing
 *
 *  When the backend is wired up, every accessor in this directory funnels
 *  through `apiFetch()` so that auth tokens, timeouts, and error handling
 *  live in one place. While the app is still on mock data the helper is
 *  unused — accessors return synchronous mock data — but the import is in
 *  place so swapping a single accessor doesn't pull in surprise dependencies.
 *
 *  See handover/INTEGRATION_GUIDE.md for the step-by-step backend wiring.
 * ────────────────────────────────────────────────────────────────────────────
 */

import type { ApiError } from "./types";

/** Base URL, read at build time. Strip a trailing slash to keep joins clean. */
const BASE_URL: string = (import.meta.env.VITE_API_BASE_URL || "/api").replace(/\/$/, "");
/** Per-request timeout in ms. Default 10s. */
const TIMEOUT_MS: number = Number(import.meta.env.VITE_API_TIMEOUT_MS) || 10_000;

/** Standard headers attached to every JSON request. */
const JSON_HEADERS: HeadersInit = {
  Accept: "application/json",
  "Content-Type": "application/json",
};

/**
 * Reads the current auth bearer token. Replace this stub with whatever your
 * auth context exposes (e.g. `useAuth().token` or a `getTokenSilently()` call
 * on the MSAL / Auth0 client). Returning `null` skips the Authorization header.
 */
export function readAuthToken(): string | null {
  try {
    return window.sessionStorage.getItem("moft.authToken");
  } catch {
    return null;
  }
}

/**
 * Network error thrown by {@link apiFetch}. Inspect `.payload` for the
 * backend's typed ApiError envelope (if any) and `.status` for the HTTP code.
 */
export class ApiRequestError extends Error {
  status: number;
  payload?: ApiError;
  constructor(status: number, message: string, payload?: ApiError) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.payload = payload;
  }
}

/**
 * Thin wrapper around `fetch` that:
 *   • prepends {@link BASE_URL}
 *   • adds JSON + Authorization headers
 *   • enforces a request timeout
 *   • parses JSON and throws an {@link ApiRequestError} on non-2xx
 *
 * @example
 *   const risks = await apiFetch<Risk[]>("/risks");
 *   const created = await apiFetch<Risk>("/risks", { method: "POST", body: payload });
 */
export async function apiFetch<T>(
  path: string,
  options: { method?: "GET" | "POST" | "PATCH" | "DELETE"; body?: unknown; signal?: AbortSignal } = {},
): Promise<T> {
  const controller = new AbortController();
  // Chain caller's abort signal if provided.
  if (options.signal) options.signal.addEventListener("abort", () => controller.abort());
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const token = readAuthToken();
    const res = await fetch(`${BASE_URL}${path}`, {
      method: options.method ?? "GET",
      headers: {
        ...JSON_HEADERS,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
      credentials: "include",
    });

    if (!res.ok) {
      let payload: ApiError | undefined;
      try { payload = await res.json(); } catch { /* non-JSON error body */ }
      throw new ApiRequestError(res.status, payload?.message || res.statusText, payload);
    }

    // 204 No Content
    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
  } finally {
    clearTimeout(timeout);
  }
}
