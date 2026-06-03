import { CsvDownloadButton, type CsvData } from "../csv-download-button";
import { SegmentedControl } from "../report-controls";
import { BarList, PanelSubheading, ReportPanel, ReportTable } from "../report-ui";
import { pct } from "../report-utils";
import {
  GEOGRAPHIC_GROUP_BY,
  type GeographicGroupBy,
  type GeographicReach,
} from "../report-types";

export function GeographicReachPanel({
  report,
  groupBy,
}: {
  report: GeographicReach | null;
  groupBy: GeographicGroupBy;
}) {
  const areaHeader = groupBy === "zip" ? "ZIP" : "City";

  const csv: CsvData | null = report
    ? {
        filename: `geographic-reach-${groupBy}`,
        headers: [areaHeader, "State", "Participants", "At risk", "At-risk %"],
        rows: report.rows.map((r) => [
          r.area,
          r.state,
          r.participants,
          r.atRisk,
          pct(r.atRiskRate),
        ]),
      }
    : null;

  const topAreas = (report?.rows ?? [])
    .slice(0, 10)
    .map((r) => ({ label: r.area, value: r.participants }));

  const subtitle =
    report && report.unspecified > 0
      ? `${report.unspecified.toLocaleString()} participants without a recorded ${groupBy}.`
      : "Participant reach by area.";

  return (
    <ReportPanel
      title="Geographic reach"
      subtitle={subtitle}
      action={<CsvDownloadButton data={csv} />}
    >
      <div className="space-y-1">
        <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
          Group by
        </p>
        <SegmentedControl
          paramKey="geo"
          value={groupBy}
          options={GEOGRAPHIC_GROUP_BY}
          ariaLabel="Geographic grouping"
        />
      </div>

      {report ? (
        <>
          {topAreas.length > 0 && (
            <div className="space-y-2">
              <PanelSubheading>Top by participants</PanelSubheading>
              <BarList items={topAreas} />
            </div>
          )}

          <ReportTable
            rows={report.rows}
            rowKey={(r, i) => `${r.area}-${r.state}-${i}`}
            columns={[
              { header: areaHeader, cell: (r) => r.area },
              { header: "State", cell: (r) => r.state },
              {
                header: "Participants",
                align: "right",
                cell: (r) => r.participants,
              },
              { header: "At risk", align: "right", cell: (r) => r.atRisk },
              {
                header: "At-risk",
                align: "right",
                cell: (r) => `${pct(r.atRiskRate)}%`,
              },
            ]}
          />
        </>
      ) : (
        <p className="text-sm text-muted-foreground">
          Couldn&apos;t load geographic reach.
        </p>
      )}
    </ReportPanel>
  );
}
