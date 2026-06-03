// Pure helpers shared by the report panels. No JSX so both server panels and
// client controls can import from here.

/** Round a 0..1 rate to a whole percentage. */
export function pct(rate: number | null | undefined): number {
  if (rate == null || Number.isNaN(rate)) return 0;
  return Math.round(rate * 100);
}

/** Render an optional day count, falling back to an em dash. */
export function displayDays(value: number | null | undefined): string {
  return value == null ? "—" : String(value);
}

/** Short month/day label for a date-like ISO string. */
export function shortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** Month/year label used for cohort start dates. */
export function monthYear(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

/** Tailwind bar color keyed off a completion rate threshold. */
export function rateColorClass(rate: number): string {
  if (rate >= 0.9) return "bg-emerald-600";
  if (rate >= 0.7) return "bg-amber-500";
  return "bg-red-600";
}

/** Tailwind text color keyed off a whole-percent completion value. */
export function pctTextClass(percent: number): string {
  if (percent >= 80) return "text-emerald-600";
  if (percent >= 50) return "text-amber-600";
  return "text-red-600";
}
