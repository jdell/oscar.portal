import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { BarList, PanelSubheading, ReportPanel, ReportTable } from "../report-ui";
import type { StaffProductivity } from "../report-types";

export function StaffProductivityPanel({
  report,
}: {
  report: StaffProductivity | null;
}) {
  const csv: CsvData | null = report
    ? {
        filename: `staff-productivity-${report.period}`,
        headers: ["Staff", "Interactions", "Follow-ups completed"],
        rows: report.rows.map((r) => [
          r.staffName,
          r.interactions,
          r.followUpsCompleted,
        ]),
      }
    : null;

  const topInteractions = (report?.rows ?? [])
    .slice()
    .sort((a, b) => b.interactions - a.interactions)
    .slice(0, 10)
    .map((r) => ({ label: r.staffName, value: r.interactions }));

  return (
    <ReportPanel
      title="Staff productivity"
      subtitle="Interactions and follow-up closures per staff member."
      action={<CsvDownloadButton data={csv} />}
    >
      {report ? (
        <>
          {topInteractions.length > 0 && (
            <div className="space-y-2">
              <PanelSubheading>Top by interactions</PanelSubheading>
              <BarList items={topInteractions} />
            </div>
          )}

          <ReportTable
            rows={report.rows}
            rowKey={(r) => r.staffMemberId}
            pageSize={12}
            columns={[
              { header: "Staff", cell: (r) => r.staffName },
              {
                header: "Interactions",
                align: "right",
                cell: (r) => r.interactions,
              },
              {
                header: "Follow-ups completed",
                align: "right",
                cell: (r) => r.followUpsCompleted,
              },
            ]}
          />
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load staff productivity.
        </p>
      )}
    </ReportPanel>
  );
}
