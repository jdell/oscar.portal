// Server-only fetch helpers shared by the three Reports group pages
// (outcomes, equity-reach, operations). Imported by server components only —
// it pulls in the server-only `api` module via ApiError.
import { ApiError } from "@/lib/api";
import type {
  EquityDimension,
  EquityMetric,
  GeographicGroupBy,
  ReportPeriod,
} from "./report-types";

export interface SafeResult<T> {
  data: T | null;
  rateLimited: boolean;
}

/**
 * Resolve a report request without letting a single failed endpoint take down
 * the whole page. A 429 is surfaced separately so the page can show a
 * rate-limit banner; any other error logs and falls back to null data.
 */
export async function safe<T>(promise: Promise<T>): Promise<SafeResult<T>> {
  try {
    return { data: await promise, rateLimited: false };
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 429) return { data: null, rateLimited: true };
      console.error("admin/reports failed", error.status);
    } else {
      console.error("admin/reports failed", error);
    }
    return { data: null, rateLimited: false };
  }
}

/** Coerce an untrusted search-param to one of the allowed values. */
export function oneOf<T extends string>(
  value: string | undefined,
  allowed: readonly T[],
  fallback: T,
): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

export const PERIOD_VALUES: ReportPeriod[] = ["7d", "30d", "90d", "365d"];
export const EQUITY_DIMENSION_VALUES: EquityDimension[] = [
  "race",
  "gender",
  "language",
  "family-income",
  "years-in-us",
  "education",
];
export const EQUITY_METRIC_VALUES: EquityMetric[] = [
  "screening-completion",
  "referral-completion",
  "followup-closure",
];
export const GEO_VALUES: GeographicGroupBy[] = ["city", "zip"];
