"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { SegmentedControl } from "./report-controls";
import { REPORT_PERIODS, type ReportPeriod } from "./report-types";
import { ReportsRefreshButton } from "./reports-refresh";

const PERIOD_VALUES = REPORT_PERIODS.map((p) => p.value) as ReportPeriod[];

/**
 * Header actions for the reports shell: the global period selector plus the
 * manual refresh button. The period selector is hidden on the Equity & Reach
 * group, which is cumulative and ignores the dashboard period.
 */
export function ReportsToolbar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const showPeriod = !pathname.startsWith("/reports/equity-reach");
  const raw = searchParams.get("period") ?? "7d";
  const period = PERIOD_VALUES.includes(raw as ReportPeriod)
    ? (raw as ReportPeriod)
    : "7d";

  return (
    <div className="flex flex-wrap items-center gap-2">
      {showPeriod && (
        <SegmentedControl
          paramKey="period"
          value={period}
          options={REPORT_PERIODS}
          ariaLabel="Reporting period"
        />
      )}
      <ReportsRefreshButton />
    </div>
  );
}
