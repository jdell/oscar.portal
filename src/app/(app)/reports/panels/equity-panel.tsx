import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { SegmentedControl } from "../report-controls";
import { BarList, PanelSubheading, ReportPanel, ReportTable, StatTile } from "../report-ui";
import { pct } from "../report-utils";
import {
  EQUITY_DIMENSIONS,
  EQUITY_METRICS,
  type EquityDimension,
  type EquityMetric,
  type EquityReport,
} from "../report-types";

export function EquityPanel({
  report,
  dimension,
  metric,
}: {
  report: EquityReport | null;
  dimension: EquityDimension;
  metric: EquityMetric;
}) {
  const csv: CsvData | null = report
    ? {
        filename: `equity-${report.dimension}-${report.metric}`,
        headers: ["Group", "Participants", "Eligible", "Met outcome", "Rate %"],
        rows: report.groups.map((g) => [
          g.label,
          g.participants,
          g.denominator,
          g.numerator,
          pct(g.rate),
        ]),
      }
    : null;

  const rateBars = (report?.groups ?? []).map((g) => ({
    label: g.label,
    value: pct(g.rate),
    display: `${pct(g.rate)}%`,
  }));

  return (
    <ReportPanel
      title="Equity & disparity"
      subtitle="Outcome rates across demographic groups."
      action={<CsvDownloadButton data={csv} />}
    >
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
            Dimension
          </p>
          <SegmentedControl
            paramKey="equityDimension"
            value={dimension}
            options={EQUITY_DIMENSIONS}
            ariaLabel="Equity dimension"
          />
        </div>
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
            Metric
          </p>
          <SegmentedControl
            paramKey="equityMetric"
            value={metric}
            options={EQUITY_METRICS}
            ariaLabel="Equity metric"
          />
        </div>
      </div>

      {report ? (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatTile
              label="Parity index"
              value={report.parityIndex != null ? report.parityIndex.toFixed(2) : "—"}
              accentClass="text-violet-600"
            />
          </div>

          {rateBars.length > 0 && (
            <div className="space-y-2">
              <PanelSubheading>Rate by group</PanelSubheading>
              <BarList items={rateBars} />
            </div>
          )}

          <ReportTable
            rows={report.groups}
            rowKey={(g, i) => g.key ?? `none-${i}`}
            columns={[
              { header: "Group", cell: (g) => g.label },
              {
                header: "Participants",
                align: "right",
                cell: (g) => g.participants,
              },
              { header: "Eligible", align: "right", cell: (g) => g.denominator },
              {
                header: "Rate",
                align: "right",
                cell: (g) => `${pct(g.rate)}%`,
              },
            ]}
          />
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load the equity report.
        </p>
      )}
    </ReportPanel>
  );
}
