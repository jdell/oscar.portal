import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { BarList, ReportPanel, ReportTable } from "../report-ui";
import { pct, rateColorClass } from "../report-utils";
import {
  DATA_COMPLETENESS_FIELD_LABELS,
  type DataCompleteness,
} from "../report-types";

function fieldLabel(field: string): string {
  return DATA_COMPLETENESS_FIELD_LABELS[field] ?? field;
}

export function DataCompletenessPanel({
  report,
}: {
  report: DataCompleteness | null;
}) {
  const csv: CsvData | null = report
    ? {
        filename: "data-completeness",
        headers: ["Field", "Populated", "Total", "Populated %"],
        rows: report.fields.map((f) => [
          fieldLabel(f.field),
          f.populated,
          report.totalParticipants,
          pct(f.rate),
        ]),
      }
    : null;

  const bars = (report?.fields ?? []).map((f) => ({
    label: fieldLabel(f.field),
    value: pct(f.rate),
    display: `${pct(f.rate)}%`,
    colorClass: rateColorClass(f.rate),
  }));

  return (
    <ReportPanel
      title="Data completeness"
      subtitle={
        report
          ? `Across ${report.totalParticipants.toLocaleString()} participants.`
          : "Participant field population."
      }
      action={<CsvDownloadButton data={csv} />}
    >
      {report ? (
        <>
          {bars.length > 0 && (
            <div className="space-y-2">
              <BarList items={bars} />
            </div>
          )}

          <ReportTable
            rows={report.fields}
            rowKey={(f) => f.field}
            columns={[
              { header: "Field", cell: (f) => fieldLabel(f.field) },
              {
                header: "Populated",
                align: "right",
                cell: (f) => `${f.populated} / ${report.totalParticipants}`,
              },
              {
                header: "Completion",
                align: "right",
                cell: (f) => {
                  const p = pct(f.rate);
                  return (
                    <span className={f.rate < 0.7 ? "text-red-600" : undefined}>
                      {p}%
                    </span>
                  );
                },
              },
            ]}
          />
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load data completeness.
        </p>
      )}
    </ReportPanel>
  );
}
