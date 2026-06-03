import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { PanelSubheading, ReportPanel, ReportTable } from "../report-ui";
import { displayDays, pct, pctTextClass } from "../report-utils";
import type { ReferralFunnel } from "../report-types";

function typeLabel(type: string): string {
  return type === "medical" ? "Medical" : "Healthy living";
}

function reasonRate(total: number, completed: number): number {
  return total === 0 ? 0 : Math.round((completed / total) * 100);
}

export function ReferralFunnelPanel({
  funnel,
}: {
  funnel: ReferralFunnel | null;
}) {
  const csv: CsvData | null = funnel
    ? {
        filename: `referral-completion-${funnel.period}`,
        headers: [
          "Type",
          "Total",
          "Completed",
          "Completion %",
          "Avg days to completion",
          "Completed within 30 days",
        ],
        rows: funnel.byType.map((r) => [
          typeLabel(r.type),
          r.total,
          r.completed,
          pct(r.completionRate),
          r.avgDaysToCompletion,
          r.completedWithin30Days,
        ]),
      }
    : null;

  return (
    <ReportPanel
      title="Referral funnel"
      subtitle="Conversion of referrals raised in the selected period."
      action={<CsvDownloadButton data={csv} />}
    >
      {funnel ? (
        <>
          <ReportTable
            rows={funnel.byType}
            rowKey={(r) => r.type}
            columns={[
              { header: "Type", cell: (r) => typeLabel(r.type) },
              { header: "Total", align: "right", cell: (r) => r.total },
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
              {
                header: "≤ 30 days",
                align: "right",
                cell: (r) => r.completedWithin30Days,
              },
            ]}
          />

          {funnel.byReason.length > 0 && (
            <div className="space-y-2">
              <PanelSubheading>By reason (medical)</PanelSubheading>
              <ReportTable
                rows={funnel.byReason}
                rowKey={(r) => r.reasonId}
                columns={[
                  { header: "Reason", cell: (r) => r.reasonLabel },
                  { header: "Total", align: "right", cell: (r) => r.total },
                  {
                    header: "Completed",
                    align: "right",
                    cell: (r) => r.completed,
                  },
                  {
                    header: "Completion",
                    align: "right",
                    cell: (r) => `${reasonRate(r.total, r.completed)}%`,
                  },
                ]}
              />
            </div>
          )}
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load the referral funnel.
        </p>
      )}
    </ReportPanel>
  );
}
