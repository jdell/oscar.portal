import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { ReportPanel, ReportTable, StatTile } from "../report-ui";
import { displayDays, pct } from "../report-utils";
import type { FollowUpClosure } from "../report-types";

function reasonLabel(label: string | null): string {
  return label ?? "Unspecified";
}

export function FollowUpClosurePanel({
  report,
}: {
  report: FollowUpClosure | null;
}) {
  const csv: CsvData | null = report
    ? {
        filename: `follow-up-closure-${report.period}`,
        headers: ["Reason", "Total", "Completed", "Overdue"],
        rows: report.byReason.map((r) => [
          reasonLabel(r.reasonLabel),
          r.total,
          r.completed,
          r.overdue,
        ]),
      }
    : null;

  return (
    <ReportPanel
      title="Follow-up closure"
      subtitle="Completion of follow-ups opened in the selected period."
      action={<CsvDownloadButton data={csv} />}
    >
      {report ? (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <StatTile label="Total" value={report.total} accentClass="text-foreground" />
            <StatTile
              label="Completed"
              value={report.completed}
              accentClass="text-emerald-600"
            />
            <StatTile
              label="Overdue"
              value={report.overdue}
              accentClass="text-red-600"
            />
            <StatTile
              label="Closure rate"
              value={`${pct(report.closureRate)}%`}
              accentClass="text-sky-600"
            />
            <StatTile
              label="Avg days to close"
              value={displayDays(report.avgDaysToCompletion)}
              accentClass="text-violet-600"
            />
          </div>

          <ReportTable
            rows={report.byReason}
            rowKey={(r, i) => r.reasonId ?? `none-${i}`}
            columns={[
              { header: "Reason", cell: (r) => reasonLabel(r.reasonLabel) },
              { header: "Total", align: "right", cell: (r) => r.total },
              { header: "Completed", align: "right", cell: (r) => r.completed },
              {
                header: "Overdue",
                align: "right",
                cell: (r) => (
                  <span className={r.overdue > 0 ? "text-red-600" : undefined}>
                    {r.overdue}
                  </span>
                ),
              },
            ]}
          />
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load follow-up closure.
        </p>
      )}
    </ReportPanel>
  );
}
