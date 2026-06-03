import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { ReportPanel, ReportTable, StatTile } from "../report-ui";
import type { FollowUpOperations } from "../report-types";

export function FollowUpOperationsPanel({
  report,
}: {
  report: FollowUpOperations | null;
}) {
  const csv: CsvData | null = report
    ? {
        filename: "follow-up-operations",
        headers: ["Staff", "Open", "Overdue", "Due next 7", "Oldest overdue (days)"],
        rows: report.byStaff.map((r) => [
          r.staffName,
          r.open,
          r.overdue,
          r.dueNext7,
          r.oldestOverdueDays,
        ]),
      }
    : null;

  return (
    <ReportPanel
      title="Follow-up operations"
      subtitle="Open follow-up workload by aging bucket and staff member."
      action={<CsvDownloadButton data={csv} />}
    >
      {report ? (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatTile
              label="Due next 7"
              value={report.aging.dueNext7}
              accentClass="text-sky-600"
            />
            <StatTile
              label="Overdue 0–7"
              value={report.aging.overdue0to7}
              accentClass="text-amber-600"
            />
            <StatTile
              label="Overdue 8–30"
              value={report.aging.overdue8to30}
              accentClass="text-orange-600"
            />
            <StatTile
              label="Overdue 30+"
              value={report.aging.overdue30Plus}
              accentClass="text-red-600"
            />
          </div>

          <ReportTable
            rows={report.byStaff}
            rowKey={(r) => r.staffMemberId}
            columns={[
              { header: "Staff", cell: (r) => r.staffName },
              { header: "Open", align: "right", cell: (r) => r.open },
              {
                header: "Overdue",
                align: "right",
                cell: (r) => (
                  <span className={r.overdue > 0 ? "text-red-600" : undefined}>
                    {r.overdue}
                  </span>
                ),
              },
              { header: "Due next 7", align: "right", cell: (r) => r.dueNext7 },
              {
                header: "Oldest overdue",
                align: "right",
                cell: (r) => r.oldestOverdueDays,
              },
            ]}
          />
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load follow-up operations.
        </p>
      )}
    </ReportPanel>
  );
}
