import { api } from "@/lib/api";
import {
  oneOf,
  safe,
  EQUITY_DIMENSION_VALUES,
  EQUITY_METRIC_VALUES,
  GEO_VALUES,
} from "../report-fetch";
import { GroupIntro, RateLimitAlert } from "../report-shared";
import type {
  CohortRetention,
  EquityDimension,
  EquityMetric,
  EquityReport,
  GeographicGroupBy,
  GeographicReach,
} from "../report-types";
import { EquityPanel } from "../panels/equity-panel";
import { GeographicReachPanel } from "../panels/geographic-reach-panel";
import { CohortRetentionPanel } from "../panels/cohort-retention-panel";

/**
 * Population equity & reach reports. These panels are cumulative or carry their
 * own controls (equity dimension/metric, geographic city/ZIP toggle), so they
 * ignore the dashboard period — the shell hides the period selector here.
 */
export default async function EquityReachReportsPage({
  searchParams,
}: {
  searchParams: Promise<{
    equityDimension?: string;
    equityMetric?: string;
    geo?: string;
  }>;
}) {
  const sp = await searchParams;
  const equityDimension = oneOf<EquityDimension>(
    sp.equityDimension,
    EQUITY_DIMENSION_VALUES,
    "race",
  );
  const equityMetric = oneOf<EquityMetric>(
    sp.equityMetric,
    EQUITY_METRIC_VALUES,
    "screening-completion",
  );
  const geo = oneOf<GeographicGroupBy>(sp.geo, GEO_VALUES, "city");

  const [equity, geographic, cohort] = await Promise.all([
    safe(
      api.get<EquityReport>("/admin/reports/equity", {
        searchParams: { dimension: equityDimension, metric: equityMetric },
      }),
    ),
    safe(
      api.get<GeographicReach>("/admin/reports/geographic-reach", {
        searchParams: { groupBy: geo },
      }),
    ),
    safe(api.get<CohortRetention>("/admin/reports/cohort-retention")),
  ]);

  const rateLimited = [equity, geographic, cohort].some((r) => r.rateLimited);

  return (
    <div className="space-y-6">
      {rateLimited && <RateLimitAlert />}
      <GroupIntro>
        Who the program is reaching, and how equitably, across the full
        population.
      </GroupIntro>
      <div className="grid gap-6">
        <EquityPanel
          report={equity.data}
          dimension={equityDimension}
          metric={equityMetric}
        />
        <GeographicReachPanel report={geographic.data} groupBy={geo} />
        <CohortRetentionPanel report={cohort.data} />
      </div>
    </div>
  );
}
