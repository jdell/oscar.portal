import { api } from "@/lib/api";
import { oneOf, safe, PERIOD_VALUES } from "../report-fetch";
import { GroupIntro, RateLimitAlert } from "../report-shared";
import type {
  AgencyScorecard,
  DataCompleteness,
  FollowUpOperations,
  ReportPeriod,
  StaffProductivity,
} from "../report-types";
import { FollowUpOperationsPanel } from "../panels/follow-up-operations-panel";
import { AgencyScorecardPanel } from "../panels/agency-scorecard-panel";
import { StaffProductivityPanel } from "../panels/staff-productivity-panel";
import { DataCompletenessPanel } from "../panels/data-completeness-panel";

/**
 * Operations & data-quality reports. Agency scorecard and staff productivity
 * are period-driven; follow-up operations and data completeness are cumulative.
 * The shell shows the period selector on this route.
 */
export default async function OperationsReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  const sp = await searchParams;
  const period = oneOf<ReportPeriod>(sp.period, PERIOD_VALUES, "7d");

  const [operations, scorecard, productivity, completeness] = await Promise.all([
    safe(api.get<FollowUpOperations>("/admin/reports/follow-up-operations")),
    safe(
      api.get<AgencyScorecard>("/admin/reports/agency-scorecard", {
        searchParams: { period },
      }),
    ),
    safe(
      api.get<StaffProductivity>("/admin/reports/staff-productivity", {
        searchParams: { period },
      }),
    ),
    safe(api.get<DataCompleteness>("/admin/reports/data-completeness")),
  ]);

  const rateLimited = [
    operations,
    scorecard,
    productivity,
    completeness,
  ].some((r) => r.rateLimited);

  return (
    <div className="space-y-6">
      {rateLimited && <RateLimitAlert />}
      <GroupIntro>
        Day-to-day workload, agency performance, and data quality.
      </GroupIntro>
      <div className="grid gap-6">
        <FollowUpOperationsPanel report={operations.data} />
        <AgencyScorecardPanel report={scorecard.data} />
        <StaffProductivityPanel report={productivity.data} />
        <DataCompletenessPanel report={completeness.data} />
      </div>
    </div>
  );
}
