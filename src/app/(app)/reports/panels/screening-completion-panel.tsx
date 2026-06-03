import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { BarList, PanelSubheading, ReportPanel, ReportTable } from "../report-ui";
import { pct, pctTextClass } from "../report-utils";
import { CANCER_TYPE_LABELS, type ScreeningCompletion } from "../report-types";

function typeLabel(cancerTypeId: number): string {
  return CANCER_TYPE_LABELS[cancerTypeId] ?? String(cancerTypeId);
}

export function ScreeningCompletionPanel({
  report,
}: {
  report: ScreeningCompletion | null;
}) {
  const csv: CsvData | null = report
    ? {
        filename: `screening-completion-${report.period}`,
        headers: ["Type", "Total", "Completed", "Completion %"],
        rows: report.byType.map((r) => [
          typeLabel(r.cancerTypeId),
          r.total,
          r.completed,
          pct(r.completionRate),
        ]),
      }
    : null;

  const completionBars = (report?.byType ?? []).map((t) => ({
    label: typeLabel(t.cancerTypeId),
    value: pct(t.completionRate),
    display: `${pct(t.completionRate)}%`,
    colorClass: "bg-emerald-600",
  }));

  return (
    <ReportPanel
      title="Cancer-screening completion"
      subtitle="Completion of recommended screenings by cancer type."
      action={<CsvDownloadButton data={csv} />}
    >
      {report ? (
        <>
          {completionBars.length > 0 && (
            <div className="space-y-2">
              <PanelSubheading>Completion rate</PanelSubheading>
              <BarList items={completionBars} />
            </div>
          )}

          <ReportTable
            rows={report.byType}
            rowKey={(r) => r.cancerTypeId}
            columns={[
              { header: "Type", cell: (r) => typeLabel(r.cancerTypeId) },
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
            ]}
          />
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load screening completion.
        </p>
      )}
    </ReportPanel>
  );
}
