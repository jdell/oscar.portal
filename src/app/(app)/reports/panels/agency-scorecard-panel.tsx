import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { ReportPanel, ReportTable } from "../report-ui";
import { pct, pctTextClass } from "../report-utils";
import type { AgencyScorecard } from "../report-types";

export function AgencyScorecardPanel({
  report,
}: {
  report: AgencyScorecard | null;
}) {
  const csv: CsvData | null = report
    ? {
        filename: `agency-scorecard-${report.period}`,
        headers: [
          "Agency",
          "Participants",
          "New",
          "At risk",
          "Referrals",
          "Open follow-ups",
          "Closure %",
        ],
        rows: report.rows.map((r) => [
          r.agencyName,
          r.participants,
          r.newInPeriod,
          r.atRisk,
          r.referrals,
          r.openFollowUps,
          pct(r.followUpClosureRate),
        ]),
      }
    : null;

  return (
    <ReportPanel
      title="Agency scorecard"
      subtitle="Per-agency activity for the selected period."
      action={<CsvDownloadButton data={csv} />}
    >
      {report ? (
        <ReportTable
          rows={report.rows}
          rowKey={(r) => r.agencyId}
          pageSize={12}
          columns={[
            { header: "Agency", cell: (r) => r.agencyName },
            { header: "Participants", align: "right", cell: (r) => r.participants },
            { header: "New", align: "right", cell: (r) => r.newInPeriod },
            { header: "At risk", align: "right", cell: (r) => r.atRisk },
            { header: "Referrals", align: "right", cell: (r) => r.referrals },
            { header: "Open", align: "right", cell: (r) => r.openFollowUps },
            {
              header: "Closure",
              align: "right",
              cell: (r) => {
                const p = pct(r.followUpClosureRate);
                return <span className={pctTextClass(p)}>{p}%</span>;
              },
            },
          ]}
        />
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load the agency scorecard.
        </p>
      )}
    </ReportPanel>
  );
}
