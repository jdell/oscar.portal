import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { ReportPanel, ReportTable } from "../report-ui";
import { monthYear, pct } from "../report-utils";
import type { CohortRetention } from "../report-types";

export function CohortRetentionPanel({
  report,
}: {
  report: CohortRetention | null;
}) {
  const csv: CsvData | null = report
    ? {
        filename: "cohort-retention",
        headers: [
          "Agency",
          "Cohort",
          "Start",
          "Enrolled",
          "Sessions held",
          "Planned sessions",
          "Attendance %",
          "Completed",
          "Completion %",
        ],
        rows: report.cohorts.map((r) => [
          r.agencyName,
          r.pid,
          monthYear(r.startDate),
          r.enrolled,
          r.sessionsHeld,
          r.plannedSessions,
          pct(r.attendanceRate),
          r.completed,
          pct(r.completionRate),
        ]),
      }
    : null;

  return (
    <ReportPanel
      title="Cohort retention"
      subtitle="Attendance and completion for healthy-living cohorts."
      action={<CsvDownloadButton data={csv} />}
    >
      {report ? (
        <ReportTable
          rows={report.cohorts}
          rowKey={(r) => r.cohortId}
          columns={[
            { header: "Agency", cell: (r) => r.agencyName },
            { header: "Cohort", cell: (r) => `#${r.pid}` },
            { header: "Start", cell: (r) => monthYear(r.startDate) },
            { header: "Enrolled", align: "right", cell: (r) => r.enrolled },
            {
              header: "Sessions",
              align: "right",
              cell: (r) => `${r.sessionsHeld} / ${r.plannedSessions}`,
            },
            {
              header: "Attendance",
              align: "right",
              cell: (r) => `${pct(r.attendanceRate)}%`,
            },
            {
              header: "Completion",
              align: "right",
              cell: (r) => `${pct(r.completionRate)}%`,
            },
          ]}
        />
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load cohort retention.
        </p>
      )}
    </ReportPanel>
  );
}
