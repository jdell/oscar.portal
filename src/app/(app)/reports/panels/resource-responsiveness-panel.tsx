import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { BarList, PanelSubheading, ReportPanel, ReportTable } from "../report-ui";
import { displayDays, pct, pctTextClass } from "../report-utils";
import type { ResourceResponsiveness } from "../report-types";

export function ResourceResponsivenessPanel({
  report,
}: {
  report: ResourceResponsiveness | null;
}) {
  const csv: CsvData | null = report
    ? {
        filename: `resource-responsiveness-${report.period}`,
        headers: ["Resource", "Referrals", "Completed", "Completion %", "Avg days"],
        rows: report.rows.map((r) => [
          r.resourceName,
          r.referrals,
          r.completed,
          pct(r.completionRate),
          r.avgDaysToCompletion,
        ]),
      }
    : null;

  const topReferrals = (report?.rows ?? [])
    .slice(0, 10)
    .map((r) => ({ label: r.resourceName, value: r.referrals }));

  return (
    <ReportPanel
      title="Resource responsiveness"
      subtitle="Referral volume and completion for medical referral targets."
      action={<CsvDownloadButton data={csv} />}
    >
      {report ? (
        <>
          {topReferrals.length > 0 && (
            <div className="space-y-2">
              <PanelSubheading>Top by referrals</PanelSubheading>
              <BarList items={topReferrals} />
            </div>
          )}

          <ReportTable
            rows={report.rows}
            rowKey={(r) => r.resourceId}
            columns={[
              { header: "Resource", cell: (r) => r.resourceName },
              { header: "Referrals", align: "right", cell: (r) => r.referrals },
              { header: "Completed", align: "right", cell: (r) => r.completed },
              {
                header: "Completion",
                align: "right",
                cell: (r) => {
                  const p = pct(r.completionRate);
                  return <span className={pctTextClass(p)}>{p}%</span>;
                },
              },
              {
                header: "Avg days",
                align: "right",
                cell: (r) => displayDays(r.avgDaysToCompletion),
              },
            ]}
          />
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load resource responsiveness.
        </p>
      )}
    </ReportPanel>
  );
}
